// Localized content. Long-form text lives in one JSON file per language
// (content/<lang>/services.json); the blog comes from the admin API; the gallery is structural data
// shared by all languages, with its alt text localized per image.
import servicesEn from "./en/services.json";
import servicesEs from "./es/services.json";
import sitePhotos from "./sitePhotos.json";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { fetchGallery } from "@/lib/galleryApi";
import { fetchBlog } from "@/lib/blogApi";

const SERVICES = { en: servicesEn, es: servicesEs };

export function getServices(lang) {
    return SERVICES[lang] ?? SERVICES[DEFAULT_LOCALE];
}

export function getServiceBySlug(lang, slug) {
    return getServices(lang).find((s) => s.slug === slug) ?? null;
}

// Blog: lo administra el admin (ver lib/blogApi.js). Mismas formas que el antiguo blog.json.
// Un post sin portada (la foto se borró en el admin) usa la foto por defecto del blog, la misma de la imagen OG:
// así las tarjetas, el héroe y el JSON-LD nunca reciben un src vacío.
export const DEFAULT_POST_IMAGE = "/gallery/FR1.jpg";

export async function getPosts(lang) {
    return (await fetchBlog(lang)).posts.map((p) => (p.image ? p : { ...p, image: DEFAULT_POST_IMAGE }));
}

// Client components only need the card fields of the *other* posts, never the full body:
// passing the whole list as a prop serializes every article into the page's RSC payload.
export async function getPostSummaries(lang) {
    return (await getPosts(lang)).map(({ content, ...card }) => card);
}

export function getServiceSummaries(lang) {
    return getServices(lang).map(({ slug, shortTitle, title, img, imgAlt }) => ({ slug, shortTitle, title, img, imgAlt }));
}

export async function getPostBySlug(lang, slug) {
    return (await getPosts(lang)).find((p) => p.slug === slug) ?? null;
}

export async function isRetired(lang, slug) {
    return ((await fetchBlog(lang)).retired ?? []).includes(slug);
}

// Fotos fijas de las páginas (héroes, collage, CTA): archivos locales del repo, rápidas para el LCP.
export function getSitePhotos(lang) {
    return {
        images: sitePhotos.images.map((img) => ({ ...img, alt: img.alt[lang] ?? img.alt[DEFAULT_LOCALE] })),
    };
}

// Galería pública: la administra el admin (biblioteca de fotos). Ver lib/galleryApi.js.
export function getGallery(lang) {
    return fetchGallery(lang, DEFAULT_LOCALE);
}
