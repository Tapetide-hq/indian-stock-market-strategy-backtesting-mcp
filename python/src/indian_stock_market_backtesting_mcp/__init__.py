"""Indian Stock Market Strategy Backtesting MCP server."""

from importlib.metadata import PackageNotFoundError, version

try:
    __version__ = version("indian-stock-market-backtesting-mcp")
except PackageNotFoundError:  # running from a source checkout
    __version__ = "0.0.0"
