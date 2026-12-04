import { test } from "node:test";
import assert from "node:assert/strict";

const { fetchBlog } = await import("../src/lib/blogApi.js");

test("pide un idioma con la etiqueta blog y devuelve posts y retirados", async () => {
  let seen;
  globalThis.fetch = async (url, init) => {
    seen = { url, init };
    return new Response(JSON.stringify({ posts: [{ slug: "a" }], retired: ["b"] }), { status: 200 });
  };
  process.env.ADMIN_API_URL = "https://admin.test/";
  const data = await fetchBlog("es");
  assert.equal(seen.url, "https://admin.test/api/public/blog?lang=es");
  assert.deepEqual(seen.init.next.tags, ["blog"]);
  assert.deepEqual(data, { posts: [{ slug: "a" }], retired: ["b"] });
});

test("si la API falla, lanza (Next conserva la última versión buena)", async () => {
  globalThis.fetch = async () => new Response("x", { status: 500 });
  await assert.rejects(() => fetchBlog("en"), /500/);
});
