<div align="center">
  <a href="https://tapetide.com/backtest"><img src="https://assets.tapetide.com/logo-filled-tight.svg" alt="Tapetide" height="72"></a>
  <h1>Indian Stock Market Strategy Backtesting MCP</h1>
  <p><strong>Describe a trading strategy in plain English. See how it would have done on past NSE and BSE prices.</strong><br>
    Options, futures and stocks, from Claude, ChatGPT, Cursor, VS Code, Codex and Gemini CLI.</p>
  <p>
    <a href="https://claude.ai/directory/connectors/tapetide-backtesting"><img src="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/button-claude.svg" alt="Add to Claude" height="44"></a>
    <a href="https://tapetide.com/backtest"><img src="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/button-try.svg" alt="Try it in your browser" height="44"></a>
  </p>
  <p>
    <a href="https://www.npmjs.com/package/@tapetide/indian-stock-market-backtesting-mcp"><img src="https://img.shields.io/npm/v/@tapetide/indian-stock-market-backtesting-mcp?label=npm&color=0a8466" alt="npm version"></a>
    <a href="https://pypi.org/project/indian-stock-market-backtesting-mcp/"><img src="https://img.shields.io/pypi/v/indian-stock-market-backtesting-mcp?label=pypi&color=0a8466" alt="PyPI version"></a>
    <a href="https://github.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/actions/workflows/ci.yml"><img src="https://github.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
    <a href="https://registry.modelcontextprotocol.io/v0/servers?search=com.tapetide/indian-stock-market-backtesting-mcp"><img src="https://img.shields.io/badge/MCP_Registry-listed-0a8466" alt="Listed in the official MCP Registry"></a>
    <a href="https://github.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-0a8466" alt="MIT license"></a>
    <a href="https://glama.ai/mcp/servers/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp"><img src="https://glama.ai/mcp/servers/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/badges/score.svg" alt="Glama score"></a>
  </p>
  <p>
    <a href="https://tapetide.com/backtest">Website</a> ·
    <a href="#quick-start">Quick start</a> ·
    <a href="#what-you-can-test">What you can test</a> ·
    <a href="#tools">37 tools</a> ·
    <a href="https://tapetide.com/mcp/guides/backtest-options-strategy-claude">Guide</a> ·
    <a href="https://www.youtube.com/watch?v=8trtlHNEhEg">Video</a> ·
    <a href="https://tapetide.com/pricing">Pricing</a> ·
    <a href="https://github.com/Tapetide-hq/nse-bse-indian-stock-market-data-mcp">Market data MCP</a>
  </p>
</div>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/hero-dark.svg">
    <img src="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/hero-light.svg" alt="An AI assistant backtests a Bank Nifty option strategy and shows the report: a profit of ₹67,090 after fees over 2022, 161 trades and the equity curve" width="100%">
  </picture>
</p>

This is an open-source **MCP server for backtesting Indian stock market strategies**. Ask your AI assistant to test **NIFTY, BANKNIFTY, FINNIFTY, MIDCPNIFTY, SENSEX or BANKEX options**, stock options, futures or NSE stocks. It gives you profit or loss after fees, the worst fall, the win rate and every trade. You do not write any code.

## How it works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/steps-dark.svg">
    <img src="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/steps-light.svg" alt="Describe the strategy, check it, test it on past prices, read the report" width="100%">
  </picture>
</p>

## See the whole result

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/year-dark.svg">
    <img src="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/year-light.svg" alt="Profit or loss by month in 2022: 9 of 12 months made money, and the full year made ₹67,090" width="100%">
  </picture>
</p>

The example buys the Bank Nifty option near ₹100 that rises 50% first, with a 50% stop loss. In 2022 it made ₹67,090 after fees on one lot. The worst fall on the way was ₹19,615.

<table>
  <tr>
    <td width="50%" valign="top">
      <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/fees-dark.svg">
    <img src="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/fees-light.svg" alt="₹75,944 profit before fees, ₹8,854 of fees, ₹67,090 profit after fees" width="100%">
  </picture>
      <br><strong>Fees are taken off for you</strong>
      <br>Brokerage, STT, exchange charges, SEBI fee, stamp duty and GST on NSE trades. The profit you see is what was left.
    </td>
    <td width="50%" valign="top">
      <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/stops-dark.svg">
    <img src="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/stops-light.svg" alt="The same strategy with five stop losses, 30% to 70%, and the profit after fees of each" width="100%">
  </picture>
      <br><strong>Compare versions of one idea</strong>
      <br>All five stop losses made money here. Try your own stops, times or strikes, and read the results side by side.
    </td>
  </tr>
</table>

Every number above comes from real runs of this server: one lot, January to December 2022, no slippage. It is one example, simulated on past prices. Past results do not predict future results. [Open the full report](https://tapetide.com/backtest).

## What you can test

<table>
  <tr>
    <td width="33%" valign="top">
      <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/strikes-dark.webp">
    <img src="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/strikes-light.webp" alt="Choosing the at-the-money strike of an option chain" width="100%">
  </picture>
      <br><strong>Pick your strikes</strong>
      <br>At the money, by percent from spot, by premium or by delta.
    </td>
    <td width="33%" valign="top">
      <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/reentry-dark.webp">
    <img src="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/reentry-light.webp" alt="A 25% stop loss is hit and the option is sold again" width="100%">
  </picture>
      <br><strong>Add stops and re-entry</strong>
      <br>Stop loss, target, trailing stop, time exit, and when to get back in.
    </td>
    <td width="33%" valign="top">
      <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/signals-dark.webp">
    <img src="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/signals-light.webp" alt="Buying when two moving averages cross" width="100%">
  </picture>
      <br><strong>Enter on a signal</strong>
      <br>EMA, RSI, Supertrend, MACD, Bollinger Bands, opening range, India VIX and more.
    </td>
  </tr>
</table>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/coverage-dark.svg">
    <img src="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/coverage-light.svg" alt="How far back each market can be tested, with daily and 1-minute prices" width="100%">
  </picture>
</p>

<details>
<summary><strong>Start dates as a table</strong></summary>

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

</details>

**What it cannot do**

- Test crypto, forex, commodities or markets outside India.
- Pick stocks by a ranking, such as the top ten by momentum. Name the stocks or an index.
- Run your own code, or place real orders.
- Charge full taxes on SENSEX and BANKEX trades. They use a flat fee per lot for now.

## Quick start

**1. Get a token.** Create one at [tapetide.com/settings/tokens](https://tapetide.com/settings/tokens). The free Tapetide plan includes 3 backtests a day and 10 a month. [Pro and Pro+](https://tapetide.com/pricing) include more. Backtests you run at [tapetide.com/backtest](https://tapetide.com/backtest) are in the same count.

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

**3. Ask for a backtest.** Copy one from [the examples](#prompts-to-try).

### Claude and ChatGPT on the web

Nothing to install. Add it [from Claude's directory](https://claude.ai/directory/connectors/tapetide-backtesting), or follow the [ChatGPT steps](https://tapetide.com/mcp/backtesting).

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/apps-dark.webp">
    <img src="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/apps-light.webp" alt="Backtest results inside Claude and ChatGPT" width="100%">
  </picture>
</p>

## Watch it work

<p align="center">
  <a href="https://www.youtube.com/watch?v=8trtlHNEhEg"><img src="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/video-idea.webp" alt="Video: got a trading idea? Check it before you put money in" width="720"></a>
  <br><strong>Got a trading idea? Check it before you put money in</strong>
</p>

## Prompts to try

**Intraday option buying**

```text
Backtest this on BANKNIFTY: at 9:20 am, pick the call and the put trading closest to ₹100. Buy whichever one rises 50% first, with a 50% stop loss, and exit at 3:15 pm. One trade a day. Weekly expiry, 1 lot, from January 2022 to December 2022.
```

**Iron condor**

```text
Backtest a NIFTY iron condor on the October 2026 monthly expiry: sell a call and a put 2% out of the money, buy wings 4% out of the money, enter 21 to 30 calendar days before expiry and hold to expiry. 1 lot.
```

**Strangle by delta, with a VIX filter**

```text
Backtest this on NIFTY weekly options: at 9:30 am sell a 20-delta call and a 20-delta put, with a 30% trailing stop on each leg, only on days when India VIX closed below 16 the previous day. Exit at 3:10 pm. 1 lot, July to October 2026.
```

**Futures and stocks**

```text
Backtest this: buy RELIANCE shares when the 20-day EMA crosses above the 50-day EMA and sell on the reverse cross. Delivery, all capital, last two years.
```

**Then dig deeper**

```text
Compare a 30%, 40% and 60% stop on the same period in one table. Which five days made the most, and what happened in each trade?
```

## Two servers, one workflow

<p align="center">
  <a href="https://github.com/Tapetide-hq/nse-bse-indian-stock-market-data-mcp"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/pair-dark.svg">
    <img src="https://raw.githubusercontent.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/main/docs/images/pair-light.svg" alt="The Indian Stock Market Data MCP finds the idea. This backtesting MCP tests it." width="100%">
  </picture></a>
</p>

| | [Indian Stock Market Data MCP](https://github.com/Tapetide-hq/nse-bse-indian-stock-market-data-mcp) | Strategy Backtesting MCP (this repo) |
|---|---|---|
| Use it to | Research stocks, sectors, funds and filings | Test a trading strategy on past prices |
| Tools | 65 | 37 |
| Example | "Which large companies have ROCE over 30% and little debt?" | "Buy the Bank Nifty option near ₹100 that rises 50% first. Test 2022." |
| Plan | Free for your first 7 days, then paid | Free: 3 backtests a day, 10 a month. More on Pro and Pro+ |
| Install | `npx -y tapetide-mcp` | `npx -y @tapetide/indian-stock-market-backtesting-mcp` |
| Learn more | [tapetide.com/mcp](https://tapetide.com/mcp) | [tapetide.com/backtest](https://tapetide.com/backtest) |

One Tapetide account and one token work for both.

## Tools

A usual test goes `validate` → `run` → `status` → `result`. Your assistant picks the tools for you.

<details>
<summary><strong>See all 37 tools</strong></summary>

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

</details>

## Privacy and security

- **Where it runs.** Backtests run on Tapetide's servers, where the market data is. Your requests and your token go there over HTTPS, and nowhere else. See the [privacy policy](https://tapetide.com/privacy).
- **What it can change.** Only your own Tapetide backtests and saved work. It cannot place trades, connect to a broker or move money.
- **No runtime dependencies** in either package.
- **Token.** Set `TAPETIDE_TOKEN` in your app's settings. Without it the server still starts and lists its tools.
- **Found a security problem?** See [SECURITY.md](https://github.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/blob/main/SECURITY.md).

## FAQ

**Is it free?** The code is open source under the MIT license. The free Tapetide plan includes 3 backtests a day and 10 a month, in your AI app and in the browser together. From 1 January 2027 it tests the last 2 years. [Pro and Pro+](https://tapetide.com/pricing) include more.

**Can I backtest BANKNIFTY weekly options?** Yes, for the dates when the exchange listed weekly expiries. Monthly expiries are covered too.

**How long does a backtest take?** Most finish within a few minutes. One 1-minute options test covers up to about 20 months, so a longer period takes more than one run.

**Can it trade for me?** No. It only tests strategies on past prices.

**Why not just ask the chatbot?** Without price data and a way to calculate, a chatbot can only guess at results. Here the figures are calculated from past prices. [Read more](https://tapetide.com/mcp/guides/backtest-options-strategy-claude).

## Learn more

- [Backtest an options strategy with Claude](https://tapetide.com/mcp/guides/backtest-options-strategy-claude)
- [Backtest Indian stocks with AI and Python](https://tapetide.com/mcp/guides/backtest-indian-stocks-ai)
- [Option chain analysis with AI](https://tapetide.com/mcp/guides/option-chain-analysis-ai)
- [What is India VIX?](https://tapetide.com/learn/what-is-india-vix)
- [Setup guides for every app](https://tapetide.com/mcp)
- [Tapetide on YouTube](https://www.youtube.com/@tapetide)

## Try it on Glama

On the [Glama listing](https://glama.ai/mcp/servers/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp) you can browse the tools, see the quality score and test the server online before you install it.

## Development

```bash
npm ci && npm test
pip install ./python pytest && pytest python/tests
```

Bug reports and pull requests are welcome. For help with your account, write to support@tapetide.com.

## Disclaimer

Backtests are simulations on past prices. Past results do not predict future results. This is not investment advice. Not affiliated with NSE, BSE or SEBI.

[MIT license](https://github.com/Tapetide-hq/indian-stock-market-strategy-backtesting-mcp/blob/main/LICENSE) · Made by [Tapetide](https://tapetide.com)
