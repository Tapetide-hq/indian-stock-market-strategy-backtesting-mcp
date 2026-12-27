"""Entry point: `uvx indian-stock-market-backtesting-mcp`."""

import os
import sys

from . import __version__
from .server import TOKEN_HELP, BacktestServer


def main() -> None:
    if sys.argv[1:2] in (["--version"], ["-V"]):
        print(__version__)
        return
    token = os.environ.get("TAPETIDE_TOKEN", "").strip()
    if not token:
        print(f"TAPETIDE_TOKEN is not set: tools can be listed but not run. {TOKEN_HELP}", file=sys.stderr)
    server = BacktestServer(token, os.environ.get("TAPETIDE_BACKTEST_URL"))
    try:
        for raw in sys.stdin.buffer:
            line = raw.decode("utf-8", "replace").strip()
            if line and (reply := server.handle(line)) is not None:
                sys.stdout.buffer.write(reply.encode() + b"\n")
                sys.stdout.buffer.flush()
    except (KeyboardInterrupt, BrokenPipeError):
        pass


if __name__ == "__main__":
    main()
