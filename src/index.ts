/**
 * Indian Stock Market Strategy Backtesting MCP server (stdio).
 *
 * Speaks MCP over stdin/stdout, one JSON message per line. Backtests run on
 * Tapetide's servers at backtest-mcp.tapetide.com, signed in with your
 * TAPETIDE_TOKEN. Without a working token the server still starts and lists its
 * tools, so a client or a directory can look before anyone signs up.
 */

import { readFileSync } from "node:fs";
import { createInterface } from "node:readline";

export const TOKEN_HELP =
  "Create a token at https://tapetide.com/settings/tokens and set it as TAPETIDE_TOKEN. " +
  "The free plan includes 3 backtests a day and 10 a month: https://tapetide.com/pricing";

const DEFAULT_URL = "https://backtest-mcp.tapetide.com";
const PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
const REQUEST_TIMEOUT_MS = 90_000;

const readJson = (path: string) => JSON.parse(readFileSync(new URL(path, import.meta.url), "utf8"));
export const VERSION: string = readJson("../package.json").version;
const CATALOG: { tools: unknown[] } = readJson("../catalog.json");

interface Message {
  jsonrpc?: string;
  id?: number | string | null;
  method?: string;
  params?: Record<string, unknown>;
}

export interface Options {
  token?: string;
  url?: string;
  timeoutMs?: number;
}

/** Client names go into a header, so only token characters are kept. */
const headerSafe = (value: unknown) => String(value).replace(/[^A-Za-z0-9._-]/g, "-").slice(0, 64);

export class BacktestServer {
  private readonly token: string;
  private readonly endpoint: string;
  private readonly timeoutMs: number;
  private client = "";
  private protocolVersion = "";

  constructor(options: Options = {}) {
    this.token = options.token?.trim() ?? "";
    this.endpoint = `${(options.url || DEFAULT_URL).replace(/\/+$/, "")}/mcp`;
    this.timeoutMs = options.timeoutMs ?? REQUEST_TIMEOUT_MS;
  }

  /** Answers one line of input. Null means there is nothing to send back. */
  async handle(line: string): Promise<string | null> {
    let msg: Message;
    try {
      msg = JSON.parse(line);
    } catch {
      return failure(null, -32700, "Invalid JSON");
    }
    if (msg === null || typeof msg !== "object" || Array.isArray(msg) || typeof msg.method !== "string") {
      return failure(null, -32600, "Not a JSON-RPC 2.0 request");
    }
    if (msg.id === undefined) return null; // a notification gets no reply
    if (msg.method === "initialize") this.rememberClient(msg);
    if (!this.token) return this.signedOut(msg, `TAPETIDE_TOKEN is not set. ${TOKEN_HELP}`);

    try {
      return await this.send(msg);
    } catch (err) {
      const timedOut = err instanceof Error && err.name === "TimeoutError";
      return failure(
        msg.id,
        -32000,
        timedOut
          ? "Tapetide did not answer in time. If you were starting a backtest, look for it before starting it again."
          : "Could not reach Tapetide. Check your internet connection and try again.",
      );
    }
  }

  private async send(msg: Message): Promise<string> {
    const res = await fetch(this.endpoint, {
      method: "POST",
      headers: this.headers(),
      body: JSON.stringify(msg),
      redirect: "error", // the token must never follow a redirect to another host
      signal: AbortSignal.timeout(this.timeoutMs),
    });
    const text = await res.text();
    if (res.status === 401) return this.signedOut(msg, `Tapetide did not accept this TAPETIDE_TOKEN. ${TOKEN_HELP}`);

    let reply: { result?: { protocolVersion?: string }; error?: { code?: number; message?: string } } | undefined;
    try {
      reply = JSON.parse(text);
    } catch {
      /* handled below */
    }
    if (res.status === 429) {
      return failure(msg.id, -32000, reply?.error?.message ?? "Too many requests. Wait a minute, then try again.");
    }
    if (!reply || (reply.result === undefined && typeof reply.error?.message !== "string")) {
      return failure(msg.id, -32000, `Tapetide returned an unexpected answer (HTTP ${res.status}). Try again in a moment.`);
    }
    if (msg.method === "initialize") this.protocolVersion = reply.result?.protocolVersion ?? "";
    // Re-serialised so the reply is always exactly one line, and always carries this request's id.
    return JSON.stringify({ ...reply, id: msg.id });
  }

  private headers(): Record<string, string> {
    const self = `indian-stock-market-backtesting-mcp/${VERSION}`;
    return {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
      Authorization: `Bearer ${this.token}`,
      "User-Agent": this.client ? `${self} (${this.client})` : self,
      ...(this.protocolVersion ? { "MCP-Protocol-Version": this.protocolVersion } : {}),
    };
  }

  private rememberClient(msg: Message): void {
    this.protocolVersion = "";
    const info = msg.params?.clientInfo as { name?: unknown; version?: unknown } | undefined;
    if (!info?.name) return;
    this.client = info.version ? `${headerSafe(info.name)}/${headerSafe(info.version)}` : headerSafe(info.name);
  }

  /** What works without a valid token: the handshake and the tool list. */
  private signedOut(msg: Message, reason: string): string {
    switch (msg.method) {
      case "initialize": {
        const asked = msg.params?.protocolVersion;
        return success(msg.id, {
          protocolVersion: PROTOCOL_VERSIONS.includes(asked as string) ? asked : PROTOCOL_VERSIONS[0],
          capabilities: { tools: {} },
          serverInfo: { name: "indian-stock-market-backtesting-mcp", version: VERSION },
          instructions: `Tools can be listed but not run yet. ${reason}`,
        });
      }
      case "ping":
        return success(msg.id, {});
      case "tools/list":
        return success(msg.id, { tools: CATALOG.tools });
      case "tools/call":
        // A tool result, not a protocol error, so the assistant passes the message on.
        return success(msg.id, { content: [{ type: "text", text: reason }], isError: true });
      default:
        return failure(msg.id, -32601, `Method not found: ${msg.method}`);
    }
  }
}

const success = (id: Message["id"], result: unknown) => JSON.stringify({ jsonrpc: "2.0", id, result });
const failure = (id: Message["id"], code: number, message: string) =>
  JSON.stringify({ jsonrpc: "2.0", id: id ?? null, error: { code, message } });

export function serve(server: BacktestServer): void {
  createInterface({ input: process.stdin, crlfDelay: Infinity }).on("line", (line) => {
    if (!line.trim()) return;
    void server.handle(line).then((reply) => {
      if (reply !== null) process.stdout.write(`${reply}\n`);
    });
  });
}
