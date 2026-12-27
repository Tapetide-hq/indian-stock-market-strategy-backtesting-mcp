#!/usr/bin/env node
import { BacktestServer, serve, TOKEN_HELP, VERSION } from "./index.js";

if (process.argv.includes("--version") || process.argv.includes("-V")) {
  console.log(VERSION);
} else {
  const token = process.env.TAPETIDE_TOKEN;
  if (!token?.trim()) process.stderr.write(`TAPETIDE_TOKEN is not set: tools can be listed but not run. ${TOKEN_HELP}\n`);
  serve(new BacktestServer({ token, url: process.env.TAPETIDE_BACKTEST_URL }));
}
