# Installation guide for AI agents

1. Ask the user for a Tapetide token from https://tapetide.com/settings/tokens. It works on the free plan too.
2. Add this to the MCP client's config. It needs Node.js 18 or later:

```json
{
  "mcpServers": {
    "indian-stock-market-backtesting": {
      "command": "npx",
      "args": [
        "-y",
        "@tapetide/indian-stock-market-backtesting-mcp"
      ],
      "env": {
        "TAPETIDE_TOKEN": "your_token_here"
      }
    }
  }
}
```

   With Python 3.10 or later and uv, use `"command": "uvx"` and `"args": ["indian-stock-market-backtesting-mcp"]` instead.
3. Restart the client and call `backtest.plan`. It answers when the token works, and does not start a backtest.

| Message | Fix |
|---|---|
| `TAPETIDE_TOKEN is not set` | Add the token to `env` |
| `Tapetide did not accept this TAPETIDE_TOKEN` | Create a new token |
| `daily backtest run limit` or `monthly backtest run limit` | No more backtests for now; the answer says when they start again |
