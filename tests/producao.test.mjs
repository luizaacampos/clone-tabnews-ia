import { once } from "node:events";
import { createServer } from "node:http";
import next from "next";
import { afterAll, beforeAll, expect, test } from "vitest";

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
