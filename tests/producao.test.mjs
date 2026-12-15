import { once } from "node:events";
import { createServer } from "node:http";
import next from "next";
import { Client } from "pg";
import { loadEnv } from "vite";
import { afterAll, beforeAll, expect, test } from "vitest";

Object.assign(process.env, loadEnv("development", process.cwd(), "POSTGRES_"));

const hostname = "127.0.0.1";
const app = next({ dev: false, hostname });
let server;
let baseUrl;

beforeAll(async () => {
  await app.prepare();
  server = createServer(app.getRequestHandler());
  const listening = once(server, "listening");
  server.listen(0, hostname);
  await listening;
  baseUrl = `http://${hostname}:${server.address().port}`;
}, 30_000);

afterAll(async () => {
  try {
    if (server?.listening) {
      await new Promise((resolve, reject) => {
        server.close((error) => (error ? reject(error) : resolve()));
        server.closeAllConnections();
      });
    }
  } finally {
    await app.close();
  }
});

test("a home retorna 200 e exibe Em construção", async () => {
  const response = await fetch(baseUrl, {
    redirect: "manual",
    signal: AbortSignal.timeout(15_000),
  });

  expect(response.status).toBe(200);
  expect(await response.text()).toMatch(/<h1\b[^>]*>Em construção<\/h1>/);
}, 20_000);

test("um endereço inexistente retorna 404", async () => {
  const response = await fetch(`${baseUrl}/rota-inexistente-teste`, {
    redirect: "manual",
    signal: AbortSignal.timeout(15_000),
  });

  await response.body?.cancel();
  expect(response.status).toBe(404);
}, 20_000);

test("GET /api/v1/status retorna a hora atual e os dados reais do PostgreSQL", async () => {
  const client = new Client({
    host: hostname,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
    database: process.env.POSTGRES_DB,
  });

  async function getStatus() {
    const start = Date.now();
    const response = await fetch(`${baseUrl}/api/v1/status`, {
      redirect: "manual",
    });
    expect(response.status).toBe(200);
    const status = await response.json();
    const timestamp = Date.parse(status.updated_at);
    expect(timestamp).toBeGreaterThanOrEqual(start);
    expect(timestamp).toBeLessThanOrEqual(Date.now());
    return status.dependencies.database;
  }

  const initial = await getStatus();
  await client.connect();
  try {
    const version = await client.query("SHOW server_version");
    const limit = await client.query("SHOW max_connections");
    expect(await getStatus()).toEqual({
      version: version.rows[0].server_version.split(" ")[0],
      max_connections: Number(limit.rows[0].max_connections),
      opened_connections: initial.opened_connections + 1,
    });
  } finally {
    await client.end();
  }
});

test("consulta o status sem verificar a resposta", async () => {
  const response = await fetch(`${baseUrl}/api/v1/status`);
  await response.json();
});
