// Importa una vez los posts de src/content/{en,es}/blog.json al admin como Publicados (con su fecha),
// enlaza sus fotos a la biblioteca (por sourceKey; sube las que falten) y al final compara lo que
// devuelve /api/public/blog con el JSON. Idempotente por slug.
// Uso: node scripts/import-blog-to-admin.mjs   (pide correo y contraseña; ADMIN_URL por defecto: admin.mascontractors.com)
// Ya se corrió el 2026-12-04 y blog.json se borró del repo: no volver a correrlo. Queda como referencia
// (para verlo funcionar habría que recuperar los JSON de git, p. ej. `git show 3785325:src/content/en/blog.json`).
import { readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import sharp from "sharp";
import { ADMIN_URL, login } from "./admin-session.mjs";

const en = JSON.parse(readFileSync("src/content/en/blog.json", "utf8"));
const es = JSON.parse(readFileSync("src/content/es/blog.json", "utf8"));
if (en.length !== es.length || en.some((p, i) => p.slug !== es[i].slug)) throw new Error("blog.json en/es no cuadran");
const call = await login();
const json = (method, body) => ({ method, headers: { "content-type": "application/json" }, body: JSON.stringify(body) });

// Textos de la biblioteca para cada foto del repo: alt en los dos idiomas y crédito (el del bloque en inglés).
const photoInfo = new Map();
en.forEach((e, i) => {
  photoInfo.set(e.image, photoInfo.get(e.image) ?? { altEn: e.imgAlt, altEs: es[i].imgAlt });
  e.content.forEach((b, k) => {
    if (b.type !== "image") return;
    photoInfo.set(b.src, { altEn: b.alt, altEs: es[i].content[k].alt, credit: b.credit ?? "", creditUrl: b.creditUrl ?? "" });
  });
});

// Foto de la biblioteca para una ruta del repo ("/gallery/Deck.jpeg", "/blog/x.jpg"); la sube si no está.
const mediaCache = new Map();
async function mediaFor(src) {
  if (mediaCache.has(src)) return mediaCache.get(src);
  const lookup = await call(`/api/media?sourceKey=${encodeURIComponent(src)}`);
  if (!lookup.ok) throw new Error(`Buscar ${src}: ${lookup.status} ${await lookup.text()}`);
  let id = (await lookup.json())[0]?.id;
  if (!id) {
    const buf = readFileSync(`public${src}`);
    // .rotate() aplica la orientación EXIF; la salida WebP no lleva metadatos.
    const full = await sharp(buf).rotate().resize({ width: 2560, height: 2560, fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toBuffer({ resolveWithObject: true });
    const thumb = await sharp(buf).rotate().resize({ width: 400, height: 400, fit: "inside" }).webp({ quality: 75 }).toBuffer();
    const form = new FormData();
    form.append("full", new Blob([full.data], { type: "image/webp" }), "full.webp");
    form.append("thumb", new Blob([thumb], { type: "image/webp" }), "thumb.webp");
    form.append("width", String(full.info.width));
    form.append("height", String(full.info.height));
    form.append("sourceKey", src);
    const up = await call("/api/media", { method: "POST", body: form });
    if (!up.ok) throw new Error(`Subir ${src}: ${up.status} ${await up.text()}`);
    id = (await up.json()).id;
    const info = photoInfo.get(src) ?? {};
    const edit = await call(`/api/media/${id}`, json("PUT", {
      altEn: info.altEn ?? "", altEs: info.altEs ?? "", credit: info.credit ?? "", creditUrl: info.creditUrl ?? "",
    }));
    if (!edit.ok) throw new Error(`Textos de ${src}: ${edit.status} ${await edit.text()}`);
    console.log("foto subida:", src, "→", id);
  }
  mediaCache.set(src, id);
  return id;
}

const blocks = (list) => Promise.all(list.map(async (b) => {
  if (b.type !== "image") return b;
  const { src, width, height, ...rest } = b;
  return { ...rest, mediaId: await mediaFor(src) };
}));

const listRes = await call("/api/blog");
if (!listRes.ok) throw new Error(`Lista del blog: ${listRes.status} ${await listRes.text()}`);
// Un post que quedó en Borrador (una corrida anterior se cortó a medias) se completa en vez de saltarlo.
const existing = new Map((await listRes.json()).map((p) => [p.slug, p]));
let created = 0;
for (let i = 0; i < en.length; i++) {
  const e = en[i], s = es[i];
  const prev = existing.get(e.slug);
  if (prev && prev.status !== "Draft") { console.log("ya estaba:", e.slug); continue; }
  const loc = (p) => ({
    title: p.title, metaTitle: p.metaTitle, metaDescription: p.metaDescription, excerpt: p.excerpt, imgAlt: p.imgAlt,
    readTime: p.readTime, category: p.category, relatedServiceLabel: p.relatedServiceLabel ?? "",
  });
  const content = {
    categoryId: e.categoryId, relatedService: e.relatedService ?? "", coverMediaId: await mediaFor(e.image), relatedPosts: e.relatedPosts ?? [],
    references: (e.references ?? []).map((r, k) => ({ url: r.url, nameEn: r.name, nameEs: s.references[k].name })),
    reviewed: e.reviewed ?? "", usesCompanyData: !!e.usesCompanyData, regulatory: !!e.regulatory,
    en: { ...loc(e), blocks: await blocks(e.content) }, es: { ...loc(s), blocks: await blocks(s.content) },
  };
  let id = prev?.id;
  if (!id) {
    const made = await call("/api/blog", json("POST", { slug: e.slug }));
    if (!made.ok) throw new Error(`Crear ${e.slug}: ${made.status} ${await made.text()}`);
    ({ id } = await made.json());
  }
  const detail = await (await call(`/api/blog/${id}`)).json();
  const put = await call(`/api/blog/${id}`, json("PUT", { slug: e.slug, content, updatedAt: detail.updatedAt }));
  if (!put.ok) throw new Error(`Guardar ${e.slug}: ${put.status} ${await put.text()}`);
  const saved = await put.json(); // /approve exige el updatedAt de lo que se acaba de guardar
  const ok = await call(`/api/blog/${id}/approve`, json("POST", { publishAt: `${e.publishDate}T12:00:00Z`, updatedAt: saved.updatedAt }));
  if (!ok.ok) throw new Error(`Publicar ${e.slug}: ${ok.status} ${await ok.text()}`);
  created++;
  console.log("ok:", e.slug, "→", id);
}
console.log(`Importados: ${created}. Comparando con blog.json…`);

// Comparación: todo igual salvo las rutas de imagen (ahora URL de la biblioteca) y campos vacíos que el JSON no traía.
const strip = (p) => {
  const { image, ...rest } = p;
  rest.content = p.content.map(({ src, width, height, ...b }) => b);
  for (const k of ["relatedService", "relatedServiceLabel", "reviewed", "usesCompanyData", "regulatory"]) if (!rest[k]) delete rest[k];
  for (const k of ["relatedPosts", "references"]) if (!rest[k]?.length) delete rest[k];
  return rest;
};
let diffs = 0;
for (const [lang, local] of [["en", en], ["es", es]]) {
  const feed = await fetch(`${ADMIN_URL}/api/public/blog?lang=${lang}`, { cache: "no-store" });
  if (!feed.ok) throw new Error(`Feed público ${lang}: ${feed.status}`);
  const remote = (await feed.json()).posts;
  for (const p of local) {
    const r = remote.find((x) => x.slug === p.slug);
    if (!r) { diffs++; console.error(`[${lang}] falta ${p.slug}`); continue; }
    if (!r.image?.startsWith("https://")) { diffs++; console.error(`[${lang}] ${p.slug}: sin portada`); }
    const a = strip(r), b = strip(p);
    if (!isDeepStrictEqual(a, b)) {
      diffs++;
      for (const k of Object.keys({ ...a, ...b }))
        if (!isDeepStrictEqual(a[k], b[k])) console.error(`[${lang}] ${p.slug}.${k} distinto`);
    }
  }
  if (remote.length !== local.length) console.warn(`[${lang}] el admin tiene ${remote.length} posts publicados y blog.json ${local.length}`);
}
if (diffs) { console.error(`${diffs} diferencias.`); process.exit(1); }
console.log("Todo igual que blog.json ✓");
