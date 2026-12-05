// Importa una vez la galería del repo (gallery.json + public/gallery) a la biblioteca de fotos del admin.
// Idempotente: cada foto lleva sourceKey = su ruta ("/gallery/FR8.jpg") y la API rechaza duplicados (409).
// Uso: node scripts/import-gallery-to-admin.mjs <ruta a gallery.json>   (pide correo y contraseña; ADMIN_URL por defecto: admin.mascontractors.com)
// (gallery.json ya no está en el repo: usar la versión de git, p. ej. `git show 9622a55:src/content/gallery.json > gallery.json`)
import { readFileSync } from "node:fs";
import sharp from "sharp";
import exifr from "exifr";
import { login } from "./admin-session.mjs";

const file = process.argv[2];
if (!file) { console.error("Falta la ruta a gallery.json"); process.exit(2); }
const call = await login();

const { images } = JSON.parse(readFileSync(file, "utf8"));
let created = 0, skipped = 0;
for (const img of images) {
  const buf = readFileSync(`public${img.src}`);
  const meta = await exifr.parse(buf, { pick: ["DateTimeOriginal", "CreateDate"] }).catch(() => null);
  const date = meta?.DateTimeOriginal ?? meta?.CreateDate;
  // .rotate() aplica la orientación EXIF; la salida WebP no lleva metadatos.
  const full = await sharp(buf).rotate().resize({ width: 2560, height: 2560, fit: "inside", withoutEnlargement: true }).webp({ quality: 82 }).toBuffer({ resolveWithObject: true });
  const thumb = await sharp(buf).rotate().resize({ width: 400, height: 400, fit: "inside" }).webp({ quality: 75 }).toBuffer();

  const form = new FormData();
  form.append("full", new Blob([full.data], { type: "image/webp" }), "full.webp");
  form.append("thumb", new Blob([thumb], { type: "image/webp" }), "thumb.webp");
  form.append("width", String(full.info.width));
  form.append("height", String(full.info.height));
  if (date instanceof Date && !isNaN(date)) form.append("takenAt", date.toISOString());
  form.append("sourceKey", img.src);

  const up = await call("/api/media", { method: "POST", body: form });
  if (up.status === 409) { skipped++; console.log("ya estaba:", img.src); continue; }
  if (!up.ok) { console.error("falló", img.src, up.status, await up.text()); process.exit(1); }
  const { id } = await up.json();
  const json = (body) => ({ method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(body) });
  await call(`/api/media/${id}`, json({ altEn: img.alt.en, altEs: img.alt.es, projectTitle: img.project ?? "" }));
  await call(`/api/media/${id}/gallery`, json({ inGallery: true, category: img.category, featured: !!img.featured }));
  created++;
  console.log("ok:", img.src, "→", id);
}
console.log(`Listo: ${created} importadas, ${skipped} ya estaban.`);
