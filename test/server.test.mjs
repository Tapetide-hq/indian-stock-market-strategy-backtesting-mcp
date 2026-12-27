import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { createServer } from "node:http";
import { after, before, beforeEach, test } from "node:test";
import { BacktestServer } from "../dist/index.js";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const rpc = (method, params, id = 1) => JSON.stringify({ jsonrpc: "2.0", id, method, params });
const INIT = { protocolVersion: "2025-06-18", clientInfo: { name: "Claude Desktop\r\nX: 1", version: "1.2" } };

let http, url, seen, answer;
before(async () => {
  http = createServer((req, res) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      seen.push({ path: req.url, headers: req.headers, body: JSON.parse(body) });
      const { status = 200, headers = {}, text } = answer(JSON.parse(body));
      if (text === undefined) return; // hang
      res.writeHead(status, headers).end(text);
    });
  });
  await new Promise((done) => http.listen(0, "127.0.0.1", done));
  url = `http://127.0.0.1:${http.address().port}`;
});
after(() => {
  http.closeAllConnections();
  http.close();
});
beforeEach(() => {
  seen = [];
  answer = (msg) => ({ text: JSON.stringify({ jsonrpc: "2.0", id: msg.id, result: { protocolVersion: "2025-06-18" } }, null, 2) });
});

const signedIn = (more) => new BacktestServer({ token: " tok\n", url: `${url}/`, ...more });
const ask = async (server, ...args) => JSON.parse(await server.handle(rpc(...args)));

test("sends the token, the client name and the agreed protocol version", async () => {
  const server = signedIn();
  await ask(server, "initialize", INIT);
  const reply = await server.handle(rpc("tools/call", { name: "backtest.plan" }, "abc"));
  assert.equal(reply.includes("\n"), false);
  assert.equal(JSON.parse(reply).id, "abc");
  assert.equal(seen[1].path, "/mcp");
  assert.equal(seen[1].headers.authorization, "Bearer tok");
  assert.equal(seen[1].headers["mcp-protocol-version"], "2025-06-18");
  assert.match(seen[1].headers["user-agent"], /\(Claude-Desktop--X--1\/1\.2\)$/);
  assert.equal(seen[1].body.params.name, "backtest.plan");
});

test("without a token: the handshake and tool list work, a tool call explains what to do", async () => {
  const server = new BacktestServer({ url });
  assert.equal((await ask(server, "initialize", INIT)).result.protocolVersion, "2025-06-18");
  assert.equal((await ask(server, "tools/list")).result.tools.length, 37);
  const call = (await ask(server, "tools/call", { name: "backtest.plan" })).result;
  assert.equal(call.isError, true);
  assert.match(call.content[0].text, /TAPETIDE_TOKEN is not set/);
  assert.equal((await ask(server, "nope")).error.code, -32601);
  assert.equal(seen.length, 0);
});

test("a rejected token says so and still lists tools", async () => {
  answer = () => ({ status: 401, text: '{"error":"unauthorized"}' });
  assert.match((await ask(signedIn(), "initialize", INIT)).result.instructions, /did not accept/);
  assert.equal((await ask(signedIn(), "tools/list")).result.tools.length, 37);
});

test("rate limits, outages and timeouts become readable errors", async () => {
  answer = () => ({ status: 429, text: '{"jsonrpc":"2.0","id":null,"error":{"code":-32000,"message":"Wait a minute"}}' });
  const limited = await ask(signedIn(), "ping", undefined, 7);
  assert.deepEqual([limited.id, limited.error.message], [7, "Wait a minute"]);
  answer = () => ({ status: 502, text: "<html>" });
  assert.match((await ask(signedIn(), "ping")).error.message, /HTTP 502/);
  answer = () => ({});
  assert.match((await ask(signedIn({ timeoutMs: 50 }), "ping")).error.message, /did not answer in time/);
});

test("the token never follows a redirect", async () => {
  answer = () => ({ status: 307, headers: { location: "/elsewhere" }, text: "" });
  assert.match((await ask(signedIn(), "ping")).error.message, /Could not reach/);
  assert.equal(seen.length, 1);
});

test("notifications are silent and bad input is refused", async () => {
  const server = signedIn();
  assert.equal(await server.handle('{"jsonrpc":"2.0","method":"notifications/initialized"}'), null);
  assert.equal(JSON.parse(await server.handle("{oops")).error.code, -32700);
  assert.equal(JSON.parse(await server.handle("null")).error.code, -32600);
  assert.equal(JSON.parse(await server.handle("[]")).error.code, -32600);
});

test("the command answers over stdio and exits when input ends", async () => {
  const child = spawn(process.execPath, [new URL("../dist/cli.js", import.meta.url).pathname], {
    env: { PATH: process.env.PATH },
  });
  let out = "";
  child.stdout.on("data", (chunk) => (out += chunk));
  child.stdin.end(`${rpc("initialize", INIT)}\n\n${rpc("tools/list", {}, 2)}\n`);
  assert.equal(await new Promise((done) => child.on("close", done)), 0);
  const ids = out.trim().split("\n").map((line) => JSON.parse(line).id);
  assert.deepEqual(ids, [1, 2]);
});

test("versions, tool lists and docs agree", () => {
  const { version } = JSON.parse(read("../package.json"));
  const server = JSON.parse(read("../server.json"));
  assert.equal(server.version, version);
  for (const entry of server.packages) assert.equal(entry.version, version);
  for (const file of ["../.claude-plugin/plugin.json", "../gemini-extension.json"]) {
    assert.equal(JSON.parse(read(file)).version, version);
  }
  assert.match(read("../python/pyproject.toml"), new RegExp(`^version = "${version}"$`, "m"));
  assert.ok(server.description.length <= 100);

  const catalog = read("../catalog.json");
  assert.equal(read("../python/src/indian_stock_market_backtesting_mcp/catalog.json"), catalog);
  const readme = read("../README.md");
  for (const tool of JSON.parse(catalog).tools) assert.ok(readme.includes(`\`${tool.name}\``), tool.name);
});
