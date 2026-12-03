import { test, afterEach } from "node:test";
import assert from "node:assert/strict";

const realFetch = globalThis.fetch;
afterEach(() => { globalThis.fetch = realFetch; delete process.env.ADMIN_API_URL; });

// src/lib/galleryApi.js no usa alias "@/" ni imports de JSON, para que node --test lo pueda cargar.
const { fetchGallery: getGallery } = await import("../src/lib/galleryApi.js");

test("getGallery lee la API pública, resuelve el alt por idioma y pide caché con etiqueta", async () => {
  process.env.ADMIN_API_URL = "https://admin.test";
  let seen;
  globalThis.fetch = async (url, init) => {
    seen = { url, init };
    return new Response(JSON.stringify({
      categories: ["All", "Deck"],
      images: [{ id: 1, src: "https://s/full.webp", thumb: "https://s/thumb.webp", width: 10, height: 8,
        alt: { en: "Deck in Midlothian, VA", es: "Deck en Midlothian, VA" }, category: "Deck", project: "Deck", featured: true }],
    }), { headers: { "content-type": "application/json" } });
  };
  const g = await getGallery("es");
  assert.equal(seen.url, "https://admin.test/api/public/gallery");
  assert.deepEqual(seen.init.next.tags, ["gallery"]);
  assert.equal(g.images[0].alt, "Deck en Midlothian, VA");
  assert.equal(g.images[0].thumb, "https://s/thumb.webp");
  assert.deepEqual(g.categories, ["All", "Deck"]);
});

test("getGallery falla si la API falla (Next conserva la última versión buena)", async () => {
  globalThis.fetch = async () => new Response("boom", { status: 500 });
  await assert.rejects(() => getGallery("en"));
});

test("sin alt en el idioma pedido usa el inglés", async () => {
  globalThis.fetch = async () => new Response(JSON.stringify({ categories: ["All"], images: [
    { id: 2, src: "s", thumb: "t", width: 1, height: 1, alt: { en: "Roofing in Richmond, VA" }, category: "Roofing", project: "", featured: false },
  ] }), { headers: { "content-type": "application/json" } });
  assert.equal((await getGallery("es")).images[0].alt, "Roofing in Richmond, VA");
});
