<p align="center">
  <a href="https://tapetide.com/backtest"><img src="https://assets.tapetide.com/logo-filled-tight.svg" alt="Tapetide" width="80" /></a>
</p>

<h1 align="center">Indian Stock Market Strategy Backtesting MCP</h1>

<p align="center"><strong>Backtest NIFTY, BANKNIFTY and SENSEX options, futures and NSE stocks from your AI assistant.</strong></p>

<p align="center">
  <a href="https://www.npmjs.com/package/@tapetide/indian-stock-market-backtesting-mcp"><img src="https://img.shields.io/npm/v/@tapetide/indian-stock-market-backtesting-mcp?label=npm" alt="npm version" /></a>
  <a href="https://pypi.org/project/indian-stock-market-backtesting-mcp/"><img src="https://img.shields.io/pypi/v/indian-stock-market-backtesting-mcp?label=pypi" alt="PyPI version" /></a>
  <a href="https://github.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/actions/workflows/ci.yml"><img src="https://github.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://github.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-green.svg" alt="MIT license" /></a>
  <a href="https://www.tensorblock.co/mcp/servers/github-tapetide-hq-indian-stock-market-strategy-backtesting-mcp-f8801d48"><img src="https://mcp-index.tensorblock.co/v1/servers/github-tapetide-hq-indian-stock-market-strategy-backtesting-mcp-f8801d48/badge.svg" alt="Indexed on TensorBlock MCP Index" /></a>
</p>

<p align="center">
  <a href="https://tapetide.com/backtest">Website</a> •
  <a href="#quick-start">Quick start</a> •
  <a href="#example">Example</a> •
  <a href="#what-you-can-test">What you can test</a> •
  <a href="#tools">37 tools</a> •
  <a href="#faq">FAQ</a>
</p>

---

An **Indian stock market backtesting MCP server**. Describe a trading strategy in plain English to Claude, Cursor, VS Code, Codex, Gemini CLI or any other MCP client, and test it on past **NSE and BSE** prices. You get profit or loss after fees, drawdown, win rate and every trade.

Test **NIFTY, BANKNIFTY, FINNIFTY, MIDCPNIFTY, SENSEX and BANKEX options**, stock options, futures and NSE stocks, on daily or 1-minute bars. No code needed.

## Quick start

**1. Get a token.** Create a token at [tapetide.com/settings/tokens](https://tapetide.com/settings/tokens). Running the tools needs a [paid Tapetide plan](https://tapetide.com/pricing). To try backtesting free first, use [tapetide.com/backtest](https://tapetide.com/backtest) in your browser.

**2. Add the server to your app.** You need Node.js 18 or later, or Python 3.10 or later with [uv](https://docs.astral.sh/uv/).

**Claude Code**

```bash
claude mcp add indian-stock-market-backtesting -e TAPETIDE_TOKEN=your_token_here -- npx -y @tapetide/indian-stock-market-backtesting-mcp
```

**Claude Desktop, Cursor, Windsurf, Cline, Kiro and most other apps**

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

<details>
<summary><strong>Python (uvx)</strong></summary>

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

</details>

<details>
<summary><strong>VS Code</strong></summary>

Add this to `.vscode/mcp.json`:

```json
{
  "servers": {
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

</details>

<details>
<summary><strong>Codex</strong></summary>

Add this to `~/.codex/config.toml`:

```toml
[mcp_servers.indian-stock-market-backtesting]
command = "npx"
args = ["-y", "@tapetide/indian-stock-market-backtesting-mcp"]
env = { TAPETIDE_TOKEN = "your_token_here" }
```

</details>

<details>
<summary><strong>Gemini CLI</strong></summary>

```bash
gemini extensions install https://github.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp
```

</details>

<details>
<summary><strong>Claude Code plugin</strong></summary>

Set `TAPETIDE_TOKEN` in your shell, then run these inside Claude Code:

```
/plugin marketplace add Tapetide-hq/indian-stock-market-strategy-backtesting-mcp
/plugin install indian-stock-market-backtesting@tapetide-backtesting
```

</details>

**3. Ask for a backtest.** Try: *"Backtest a NIFTY short straddle at 9:20 with a 25% stop loss, exit at 15:15, over October 2026."*

Using Claude or ChatGPT on the web? Follow the [setup steps on tapetide.com](https://tapetide.com/backtest#mcp) instead. There is nothing to install.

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

## What you can test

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

## Tools

A usual test goes `validate` → `run` → `status` → `result`. Your assistant picks the tools for you.

### Plan and check a test

| Tool | What it does |
|---|---|
| `backtest.list_strategies` | Named strategies with their parameters, limits and defaults |
| `backtest.validate` | Check a request before running it. Does not use a run |
| `backtest.data_coverage` | The dates you can test for an index, stock option or share |
| `backtest.data_underlyings` | Every underlying with option data |
| `backtest.data_chain` | The option chain for one past session: close, volume, open interest and IV by strike |
| `backtest.list_docs` | Find the guide sections for a strategy described in words |
| `backtest.get_doc` | Read one guide in full |

### Run

| Tool | What it does |
|---|---|
| `backtest.run` | Start a backtest on options, futures or stocks, on daily or 1-minute bars |
| `backtest.run_variants` | Test one idea with up to 6 variants, such as a 20/30/40% stop loss |
| `backtest.status` | See if a run is queued, running or finished |
| `backtest.active_backtests` | Count your running and queued backtests |
| `backtest.cancel` | Stop a run that has not finished |
| `backtest.delete` | Delete a run and its report |
| `backtest.plan` | Your limits and how much you have used |

### Read the results

| Tool | What it does |
|---|---|
| `backtest.result` | The report: profit or loss, drawdown, win rate, capital and costs |
| `backtest.explain_trades` | Every fill, fee and expiry settlement, with the reason for each exit |
| `backtest.series` | One series for a chart, such as day-by-day P&L |
| `backtest.compare_runs` | Runs side by side and merged as one portfolio, with correlation |
| `backtest.inspect_coverage` | What the run could not use, such as stale prices or rejected orders |
| `backtest.analysis_summary` | Statistics on the market conditions a run recorded |
| `backtest.analysis_rows` | The recorded rows behind those statistics |
| `backtest.download_url` | A 30-minute link to trades or daily series as CSV or JSON |

### Save your work

| Tool | What it does |
|---|---|
| `backtest.save_strategy` | Save a strategy to run again |
| `backtest.list_saved_strategies` | List saved strategies |
| `backtest.get_saved_strategy` | Open one saved strategy |
| `backtest.update_saved_strategy` | Replace a saved strategy |
| `backtest.delete_saved_strategy` | Delete a saved strategy |
| `backtest.save_report` | Keep a fixed copy of a report |
| `backtest.list_saved_reports` | List saved reports |
| `backtest.get_saved_report` | Open one saved report |
| `backtest.annotate_saved_report` | Replace a report's notes and tags |
| `backtest.delete_saved_report` | Delete a saved report |
| `backtest.save_portfolio` | Merge runs and save them as a portfolio |
| `backtest.list_saved_portfolios` | List saved portfolios |
| `backtest.get_saved_portfolio` | Open one saved portfolio |
| `backtest.annotate_saved_portfolio` | Replace a portfolio's notes and tags |
| `backtest.delete_saved_portfolio` | Delete a saved portfolio |

## Settings

| Variable | Required | What it is |
|---|---|---|
| `TAPETIDE_TOKEN` | To run tools | Your token from [tapetide.com/settings/tokens](https://tapetide.com/settings/tokens) |

Without a token the server still starts and lists its tools.

## Privacy and security

- Backtests run on Tapetide's servers, where the market data is. Your requests and your token go there over HTTPS. Nothing is sent anywhere else. See the [privacy policy](https://tapetide.com/privacy).
- The packages have no runtime dependencies.
- The tools can only change your own Tapetide backtests and saved work. They cannot place trades, connect to a broker or move money.
- Found a security problem? See [SECURITY.md](https://github.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/blob/main/SECURITY.md).

## FAQ

**Is it free?**
The code is open source under the MIT license. Running the tools needs a paid Tapetide plan. You can run a few backtests a day free in the browser at [tapetide.com/backtest](https://tapetide.com/backtest).

**Can I backtest BANKNIFTY weekly options?**
Yes, for the dates when the exchange listed weekly expiries. Monthly expiries are covered too.

**Does it include brokerage and taxes?**
Yes. The report shows profit or loss before and after fees. See [costs](#what-you-can-test).

**How long does a backtest take?**
Most finish within a few minutes. Long 1-minute tests take longer.

**Can it trade for me?**
No. It only tests strategies on past prices.

**Where can I get live prices, financials and screeners?**
Use the [Indian Stock Market Data MCP](https://github.com/Tapetide-hq/nse-bse-indian-stock-market-data-mcp).

## Development

```bash
npm ci && npm test
pip install ./python pytest && pytest python/tests
```

Bug reports and pull requests are welcome. For help with your account, write to support@tapetide.com.

## Disclaimer

Backtests are simulations on past prices. Past results do not predict future results. This is not investment advice. Not affiliated with NSE, BSE or SEBI.

## License

[MIT](LICENSE)
