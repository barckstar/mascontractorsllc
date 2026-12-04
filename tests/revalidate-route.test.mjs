import { test } from "node:test";
import assert from "node:assert/strict";

// La ruta (src/app/api/revalidate/route.js) solo conecta next/cache con esta lógica.
const { makeRevalidateHandler } = await import("../src/lib/revalidate.js");
const calls = [];
const POST = makeRevalidateHandler((...a) => calls.push(a));
process.env.REVALIDATE_SECRET = "s3cret";

const req = (auth, body = { tag: "gallery" }) => new Request("http://localhost/api/revalidate", {
  method: "POST", headers: { "content-type": "application/json", ...(auth ? { authorization: auth } : {}) }, body: JSON.stringify(body),
});

test("sin la clave correcta: 401 y no regenera", async () => {
  assert.equal((await POST(req("Bearer nope"))).status, 401);
  assert.equal((await POST(req(null))).status, 401);
  assert.equal(calls.length, 0);
});

test("con la clave: regenera solo etiquetas permitidas", async () => {
  assert.equal((await POST(req("Bearer s3cret"))).status, 200);
  assert.deepEqual(calls.at(-1), ["gallery", "max"]);
  assert.equal((await POST(req("Bearer s3cret", { tag: "blog" }))).status, 200);
  assert.deepEqual(calls.at(-1), ["blog", "max"]);
  assert.equal((await POST(req("Bearer s3cret", { tag: "otra" }))).status, 400);
});

test("sin REVALIDATE_SECRET configurado: siempre 401", async () => {
  const saved = process.env.REVALIDATE_SECRET;
  delete process.env.REVALIDATE_SECRET;
  assert.equal((await POST(req("Bearer "))).status, 401);
  process.env.REVALIDATE_SECRET = saved;
});
