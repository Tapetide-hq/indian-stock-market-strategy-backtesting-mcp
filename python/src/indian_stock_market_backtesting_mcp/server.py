"""Indian Stock Market Strategy Backtesting MCP server (stdio).

Speaks MCP over stdin/stdout, one JSON message per line. Backtests run on
Tapetide's servers at backtest-mcp.tapetide.com, signed in with your
TAPETIDE_TOKEN. Without a working token the server still starts and lists its
tools, so a client or a directory can look before anyone signs up.
"""

from __future__ import annotations

import json
import re
import urllib.error
import urllib.request
from importlib.resources import files
from typing import Any

from . import __version__

NAME = "indian-stock-market-backtesting-mcp"
TOKEN_HELP = (
    "Create a token at https://tapetide.com/settings/tokens and set it as TAPETIDE_TOKEN. "
    "The free plan includes 3 backtests a day and 10 a month: https://tapetide.com/pricing"
)
DEFAULT_URL = "https://backtest-mcp.tapetide.com"
PROTOCOL_VERSIONS = ("2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05")


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    """The token must never follow a redirect to another host."""

    def redirect_request(self, *_: Any) -> None:
        return None


_opener = urllib.request.build_opener(_NoRedirect)


def _header_safe(value: object) -> str:
    """Client names go into a header, so only token characters are kept."""
    return re.sub(r"[^A-Za-z0-9._-]", "-", str(value))[:64]


def _success(msg_id: Any, result: dict) -> str:
    return json.dumps({"jsonrpc": "2.0", "id": msg_id, "result": result})


def _failure(msg_id: Any, code: int, message: str) -> str:
    return json.dumps({"jsonrpc": "2.0", "id": msg_id, "error": {"code": code, "message": message}})


class BacktestServer:
    def __init__(self, token: str = "", url: str | None = None, timeout: float = 90.0):
        self._token = token.strip()
        self._endpoint = f"{(url or DEFAULT_URL).rstrip('/')}/mcp"
        self._timeout = timeout
        self._client = ""
        self._protocol_version = ""

    def handle(self, line: str) -> str | None:
        """Answer one line of input. None means there is nothing to send back."""
        try:
            msg = json.loads(line)
        except ValueError:
            return _failure(None, -32700, "Invalid JSON")
        if not isinstance(msg, dict) or not isinstance(msg.get("method"), str):
            return _failure(None, -32600, "Not a JSON-RPC 2.0 request")
        if "id" not in msg:
            return None  # a notification gets no reply
        if msg["method"] == "initialize":
            self._remember_client(msg)
        if not self._token:
            return self._signed_out(msg, f"TAPETIDE_TOKEN is not set. {TOKEN_HELP}")
        try:
            return self._send(msg)
        except OSError as err:  # URLError and timeouts are both OSError
            if isinstance(err, TimeoutError) or isinstance(getattr(err, "reason", None), TimeoutError):
                text = (
                    "Tapetide did not answer in time. If you were starting a backtest, "
                    "look for it before starting it again."
                )
            else:
                text = "Could not reach Tapetide. Check your internet connection and try again."
            return _failure(msg["id"], -32000, text)

    def _send(self, msg: dict) -> str:
        request = urllib.request.Request(
            self._endpoint, data=json.dumps(msg).encode(), headers=self._headers(), method="POST"
        )
        try:
            with _opener.open(request, timeout=self._timeout) as res:
                status, body = res.status, res.read()
        except urllib.error.HTTPError as err:
            status, body = err.code, err.read()
        if status == 401:
            return self._signed_out(msg, f"Tapetide did not accept this TAPETIDE_TOKEN. {TOKEN_HELP}")

        try:
            reply = json.loads(body)
        except ValueError:
            reply = None
        reply = reply if isinstance(reply, dict) else {}
        error = reply.get("error")
        message = error.get("message") if isinstance(error, dict) else None
        if status == 429:
            return _failure(msg["id"], -32000, message or "Too many requests. Wait a minute, then try again.")
        if "result" not in reply and not message:
            return _failure(
                msg["id"], -32000, f"Tapetide returned an unexpected answer (HTTP {status}). Try again in a moment."
            )
        if msg["method"] == "initialize":
            self._protocol_version = (reply.get("result") or {}).get("protocolVersion", "")
        # Re-serialised so the reply is always one line, and always carries this request's id.
        return json.dumps({**reply, "id": msg["id"]})

    def _headers(self) -> dict[str, str]:
        agent = f"{NAME}-python/{__version__}"
        headers = {
            "Content-Type": "application/json",
            "Accept": "application/json, text/event-stream",
            "Authorization": f"Bearer {self._token}",
            "User-Agent": f"{agent} ({self._client})" if self._client else agent,
        }
        if self._protocol_version:
            headers["MCP-Protocol-Version"] = self._protocol_version
        return headers

    def _remember_client(self, msg: dict) -> None:
        self._protocol_version = ""
        info = (msg.get("params") or {}).get("clientInfo") or {}
        if info.get("name"):
            self._client = "/".join(_header_safe(info[key]) for key in ("name", "version") if info.get(key))

    def _signed_out(self, msg: dict, reason: str) -> str:
        """What works without a valid token: the handshake and the tool list."""
        method, msg_id = msg["method"], msg["id"]
        if method == "initialize":
            asked = (msg.get("params") or {}).get("protocolVersion")
            return _success(msg_id, {
                "protocolVersion": asked if asked in PROTOCOL_VERSIONS else PROTOCOL_VERSIONS[0],
                "capabilities": {"tools": {}},
                "serverInfo": {"name": NAME, "version": __version__},
                "instructions": f"Tools can be listed but not run yet. {reason}",
            })
        if method == "ping":
            return _success(msg_id, {})
        if method == "tools/list":
            return _success(msg_id, json.loads(files(__package__).joinpath("catalog.json").read_text("utf-8")))
        if method == "tools/call":
            # A tool result, not a protocol error, so the assistant passes the message on.
            return _success(msg_id, {"content": [{"type": "text", "text": reason}], "isError": True})
        return _failure(msg_id, -32601, f"Method not found: {method}")
