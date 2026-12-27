/**
 * Keeps catalog.json, the tool list shown before sign-in, in step with the live server.
 *
 *   TAPETIDE_TOKEN=... node scripts/catalog.mjs           rewrite both copies
 *   TAPETIDE_TOKEN=... node scripts/catalog.mjs --check   fail if a tool or argument is missing or gone
 *
 * The file holds a short form: opening sentences and top-level arguments only. A signed-in
 * client always gets the full list from the server instead.
 */
import { readFileSync, writeFileSync } from "node:fs";

const FILES = ["../catalog.json", "../python/src/indian_stock_market_backtesting_mcp/catalog.json"].map(
  (path) => new URL(path, import.meta.url),
);

const res = await fetch("https://backtest-mcp.tapetide.com/mcp", {
  method: "POST",
  headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.TAPETIDE_TOKEN}` },
  body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
});
if (!res.ok) throw new Error(`tools/list answered HTTP ${res.status}`);
const live = (await res.json()).result.tools;

/** Arguments that only repeat another one under a second name are left out. */
const args = (tool) =>
  Object.entries(tool.inputSchema.properties ?? {}).filter(([, p]) => !p.description?.startsWith("Alias for"));

if (process.argv.includes("--check")) {
  const shape = (tools) => tools.map((t) => `${t.name}(${args(t).map(([name]) => name).sort()})`).sort();
  const want = shape(live).join("\n");
  for (const file of FILES) {
    if (shape(JSON.parse(readFileSync(file, "utf8")).tools).join("\n") !== want) {
      console.error(`${file.pathname} is out of date. Run: node scripts/catalog.mjs`);
      process.exitCode = 1;
    }
  }
  if (!process.exitCode) console.log(`Catalog matches the live server (${live.length} tools).`);
} else {
  const sentences = (text = "", max) => {
    const parts = text.replace(/\s+/g, " ").split(/(?<=[.;])\s+(?=[A-Z])/);
    let out = parts[0];
    for (const part of parts.slice(1)) {
      if (out.length + part.length + 1 > max) break;
      out += ` ${part}`;
    }
    return out;
  };
  const property = (p) => ({
    ...(p.type ? { type: p.type } : {}),
    ...(p.enum ? { enum: p.enum } : {}),
    ...(p.type === "array" ? { items: { type: p.items?.type ?? "object" } } : {}),
    ...(p.description ? { description: sentences(p.description, 160) } : {}),
  });
  const tools = live.map((t) => ({
    name: t.name,
    title: t.title,
    description: sentences(t.description, 320),
    inputSchema: {
      type: "object",
      properties: Object.fromEntries(args(t).map(([k, v]) => [k, property(v)])),
    },
    annotations: t.annotations,
  }));
  for (const file of FILES) writeFileSync(file, `${JSON.stringify({ tools }, null, 1)}\n`);
  console.log(`Wrote ${tools.length} tools.`);
}
