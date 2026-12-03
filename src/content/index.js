// Localized content. Long-form text lives in one JSON file per language
// (content/<lang>/services.json, blog.json); the gallery is structural data
// shared by all languages, with its alt text localized per image.
import servicesEn from "./en/services.json";
import servicesEs from "./es/services.json";
import blogEn from "./en/blog.json";
import blogEs from "./es/blog.json";
import sitePhotos from "./sitePhotos.json";
import { DEFAULT_LOCALE } from "@/i18n/config";
import { fetchGallery } from "@/lib/galleryApi";

const SERVICES = { en: servicesEn, es: servicesEs };
const POSTS = { en: blogEn, es: blogEs };

export function getServices(lang) {
    return SERVICES[lang] ?? SERVICES[DEFAULT_LOCALE];
}

export function getServiceBySlug(lang, slug) {
    return getServices(lang).find((s) => s.slug === slug) ?? null;
}

export function getPosts(lang) {
    return POSTS[lang] ?? POSTS[DEFAULT_LOCALE];
}

// Client components only need the card fields of the *other* posts and
// services (title, image, excerpt…), never the full body. Passing the whole
// list as a prop serializes every article into the page's RSC payload.
export function getPostSummaries(lang) {
    return getPosts(lang).map(({ content, ...card }) => card);
}

export function getServiceSummaries(lang) {
    return getServices(lang).map(({ slug, shortTitle, title, img, imgAlt }) => ({ slug, shortTitle, title, img, imgAlt }));
}

export function getPostBySlug(lang, slug) {
    return getPosts(lang).find((p) => p.slug === slug) ?? null;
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
