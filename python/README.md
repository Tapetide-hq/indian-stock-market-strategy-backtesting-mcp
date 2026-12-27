# Indian Stock Market Strategy Backtesting MCP

<!-- mcp-name: com.tapetide/indian-stock-market-backtesting-mcp -->

An **Indian stock market backtesting MCP server**. Describe a trading strategy in plain English to Claude, Cursor, VS Code, Codex, Gemini CLI or any other MCP client, and test it on past **NSE and BSE** prices. You get profit or loss after fees, drawdown, win rate and every trade.

Test **NIFTY, BANKNIFTY, FINNIFTY, MIDCPNIFTY, SENSEX and BANKEX options**, stock options, futures and NSE stocks, on daily or 1-minute bars. No code needed.

[Website](https://tapetide.com/backtest) · [GitHub](https://github.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp) · [Market data MCP](https://github.com/Tapetide-hq/nse-bse-indian-stock-market-data-mcp) · [npm](https://www.npmjs.com/package/@tapetide/indian-stock-market-backtesting-mcp)

![An AI assistant backtests a NIFTY 9:20 straddle and shows the report: a loss of ₹8,606 after fees over one year, 492 trades and the equity curve](https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/hero-light.svg)

## How it works

![Describe the strategy, check it, test it on past prices, read the report](https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/steps-light.svg)

## Quick start

Create a token at [tapetide.com/settings/tokens](https://tapetide.com/settings/tokens). Running the tools needs a [paid Tapetide plan](https://tapetide.com/pricing). To try backtesting free first, use [tapetide.com/backtest](https://tapetide.com/backtest) in your browser.

Add this to your MCP client's config:

```json
{
  "mcpServers": {
    "indian-stock-market-backtesting": {
      "command": "uvx",
      "args": [
        "indian-stock-market-backtesting-mcp"
      ],
      "env": {
        "TAPETIDE_TOKEN": "your_token_here"
      }
    }
  }
}
```

Or in Claude Code:

```bash
claude mcp add indian-stock-market-backtesting -e TAPETIDE_TOKEN=your_token_here -- uvx indian-stock-market-backtesting-mcp
```

## Example

> Backtest this on NIFTY: sell the at-the-money straddle at 9:20 am, 25% stop loss on each leg, exit at 3:15 pm. Weekly expiry, 1 lot, from November 2025 to October 2026.

| Result | |
|---|---|
| Net profit or loss | **−₹8,606** |
| Before fees | +₹23,399 |
| Fees | −₹32,005 |
| Trades | 492 |
| Win rate | 35.77% |
| Biggest drop from a high | −₹67,806 |
| Best month | October 2026, +₹45,080 |

One good month hid a losing year, and fees turned a profit into a loss. That is what a backtest is for. See the [full report](https://tapetide.com/backtest). This is a simulation on past prices.

### More to try

- "Backtest a NIFTY iron condor on the October 2026 monthly expiry: sell 2% out of the money, buy wings 4% out, enter 21 to 30 days before expiry and hold to expiry."
- "Sell a 20-delta NIFTY strangle at 9:30 with a 30% trailing stop on each leg, only when India VIX closed below 16 the day before. July to October 2026."
- "On NIFTY futures, buy when a 5-minute candle closes above VWAP after 9:30, 40-point stop, exit at 3:15. June to October 2026."
- "Buy RELIANCE when the 20-day EMA crosses above the 50-day, sell on the reverse cross. Last two years."
- "Test that straddle with a 20%, 30% and 40% stop loss and compare them."

![Profit or loss by month](https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/year-light.svg)

![23,399 rupees profit before fees, 8,606 rupees loss after fees](https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/fees-light.svg)

![The same straddle with six stop losses. Only the 30% stop made money](https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/stops-light.svg)

## What you can test

![How far back each market can be tested](https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/coverage-light.svg)

| Market | Daily prices from | 1-minute prices from |
|---|---|---|
| NIFTY options | 2019 | January 2021 |
| BANKNIFTY options | 2019 | August 2021 |
| FINNIFTY options | 2021 | June 2026 |
| MIDCPNIFTY options | 2022 | June 2026 |
| SENSEX and BANKEX options | 2024 | June 2026 |
| Stock options | 2019, varies by stock | mid-2026 |
| Index and stock futures | 2019 | May 2026 |
| NSE stocks (cash) | 2005, varies by stock | 2018, varies by stock |

- **Strikes:** at the money, by percent from spot, by premium or by delta.
- **Exits:** stop loss, target, trailing stop, time exit and re-entry.
- **Signals:** EMA, RSI, Supertrend, MACD, Bollinger Bands, opening range, pivots, India VIX, open interest, and VWAP for futures.
- **Costs:** brokerage, STT, exchange charges, SEBI fee, stamp duty and GST on NSE trades. SENSEX and BANKEX use a flat fee per lot. Slippage is optional.

**What it cannot do:** test crypto, forex, commodities or markets outside India, pick stocks by a ranking, run your own code, or place real orders.

## Watch it work

[![Video: got a trading idea? Check it before you put money in](https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/video-idea.webp)](https://www.youtube.com/watch?v=8trtlHNEhEg)

## Find ideas to test

[![The data MCP finds the idea. This backtesting MCP tests it](https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/pair-light.svg)](https://github.com/Tapetide-hq/nse-bse-indian-stock-market-data-mcp)

The [Indian Stock Market Data MCP](https://github.com/Tapetide-hq/nse-bse-indian-stock-market-data-mcp) has prices, financials, a screener and more. Install it with `uvx tapetide-mcp`. The same token works for both.

## Tools

All 37 tools are listed [on GitHub](https://github.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp#tools).

## Privacy and security

- Backtests run on Tapetide's servers, where the market data is. Your requests and your token go there over HTTPS. Nothing is sent anywhere else. See the [privacy policy](https://tapetide.com/privacy).
- The packages have no runtime dependencies.
- The tools can only change your own Tapetide backtests and saved work. They cannot place trades, connect to a broker or move money.
- Found a security problem? See [SECURITY.md](https://github.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/blob/main/SECURITY.md).

## Disclaimer

Backtests are simulations on past prices. Past results do not predict future results. This is not investment advice. Not affiliated with NSE, BSE or SEBI.
