from __future__ import annotations

import json
import subprocess
import sys
import threading
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

import pytest

from indian_stock_market_backtesting_mcp.server import BacktestServer

INIT = {"protocolVersion": "2025-06-18", "clientInfo": {"name": "Claude Desktop\r\nX: 1", "version": "1.2"}}


def rpc(method, params=None, msg_id=1):
    return json.dumps({"jsonrpc": "2.0", "id": msg_id, "method": method, "params": params or {}})


@pytest.fixture
def api():
    class Handler(BaseHTTPRequestHandler):
        seen: list = []
        status, headers_out, text, delay = 200, {}, None, 0.0

        def log_message(self, *_):
            pass

        def do_POST(self):
            body = json.loads(self.rfile.read(int(self.headers["Content-Length"])))
            Handler.seen.append((self.path, self.headers, body))
            time.sleep(Handler.delay)
            text = Handler.text
            if text is None:
                text = json.dumps({"jsonrpc": "2.0", "id": body["id"], "result": {"protocolVersion": "2025-06-18"}}, indent=2)
            self.send_response(Handler.status)
            for key, value in Handler.headers_out.items():
                self.send_header(key, value)
            self.send_header("Content-Length", str(len(text)))
            self.end_headers()
            self.wfile.write(text.encode())

    http = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
    threading.Thread(target=http.serve_forever, daemon=True).start()
    Handler.url = f"http://127.0.0.1:{http.server_port}"
    yield Handler
    http.shutdown()


def ask(server, *args):
    return json.loads(server.handle(rpc(*args)))


def test_sends_token_client_and_protocol_version(api):
    server = BacktestServer(" tok\n", f"{api.url}/")
    ask(server, "initialize", INIT)
    reply = server.handle(rpc("tools/call", {"name": "backtest.plan"}, "abc"))
    assert "\n" not in reply and json.loads(reply)["id"] == "abc"
    path, headers, body = api.seen[1]
    assert path == "/mcp" and body["params"]["name"] == "backtest.plan"
    assert headers["Authorization"] == "Bearer tok"
    assert headers["MCP-Protocol-Version"] == "2025-06-18"
    assert headers["User-Agent"].endswith("(Claude-Desktop--X--1/1.2)")


def test_without_a_token(api):
    server = BacktestServer("", api.url)
    assert ask(server, "initialize", INIT)["result"]["protocolVersion"] == "2025-06-18"
    assert len(ask(server, "tools/list")["result"]["tools"]) == 37
    call = ask(server, "tools/call", {"name": "backtest.plan"})["result"]
    assert call["isError"] and "TAPETIDE_TOKEN is not set" in call["content"][0]["text"]
    assert ask(server, "nope")["error"]["code"] == -32601
    assert api.seen == []


def test_rejected_token(api):
    api.status, api.text = 401, '{"error":"unauthorized"}'
    server = BacktestServer("tok", api.url)
    assert "did not accept" in ask(server, "initialize", INIT)["result"]["instructions"]
    assert len(ask(server, "tools/list")["result"]["tools"]) == 37


def test_errors_are_readable(api):
    server = BacktestServer("tok", api.url)
    api.status, api.text = 429, '{"error":{"code":-32000,"message":"Wait a minute"}}'
    limited = ask(server, "ping", None, 7)
    assert (limited["id"], limited["error"]["message"]) == (7, "Wait a minute")
    api.status, api.text = 502, "<html>"
    assert "HTTP 502" in ask(server, "ping")["error"]["message"]
    api.delay = 0.3
    assert "did not answer in time" in ask(BacktestServer("tok", api.url, timeout=0.05), "ping")["error"]["message"]
    assert "Could not reach" in ask(BacktestServer("tok", "http://127.0.0.1:1"), "ping")["error"]["message"]


def test_token_never_follows_a_redirect(api):
    api.status, api.headers_out, api.text = 307, {"Location": "/elsewhere"}, ""
    assert "error" in ask(BacktestServer("tok", api.url), "ping")
    assert len(api.seen) == 1


def test_notifications_and_bad_input():
    server = BacktestServer("tok")
    assert server.handle('{"jsonrpc":"2.0","method":"notifications/initialized"}') is None
    assert json.loads(server.handle("{oops"))["error"]["code"] == -32700
    assert json.loads(server.handle("[]"))["error"]["code"] == -32600


def test_command_over_stdio():
    out = subprocess.run(
        [sys.executable, "-m", "indian_stock_market_backtesting_mcp"],
        input=f"{rpc('initialize', INIT)}\n\n{rpc('tools/list', {}, 2)}\n".encode(),
        capture_output=True, check=True, env={}, timeout=20,
    ).stdout
    assert [json.loads(line)["id"] for line in out.splitlines()] == [1, 2]
