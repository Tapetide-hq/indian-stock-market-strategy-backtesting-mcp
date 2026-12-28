# Installation guide for AI agents

1. Ask the user for a Tapetide token from https://tapetide.com/settings/tokens. The free plan includes 3 backtests a day and 10 a month: https://tapetide.com/pricing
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
3. Restart the client and call `backtest.plan`. It returns the account's limits, and does not use a backtest.

| Message | Fix |
|---|---|
| `TAPETIDE_TOKEN is not set` | Add the token to `env` |
| `Tapetide did not accept this TAPETIDE_TOKEN` | Create a new token |
| `daily backtest run limit` or `monthly backtest run limit` | The plan's backtests are used up; the answer says when they start again |
