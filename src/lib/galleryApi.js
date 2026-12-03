// Galería pública desde la API del admin. Se cachea con la etiqueta "gallery"; el admin avisa a
// /api/revalidate al cambiar algo. Si la API falla se lanza el error, para que Next conserve la última
// versión buena en vez de publicar una galería vacía.
const adminApi = () => (process.env.ADMIN_API_URL || "https://admin.mascontractors.com").replace(/\/$/, "");

export async function fetchGallery(lang, fallbackLang = "en") {
    const res = await fetch(`${adminApi()}/api/public/gallery`, { next: { revalidate: 3600, tags: ["gallery"] } });
    if (!res.ok) throw new Error(`Galería: la API respondió ${res.status}`);
    const data = await res.json();
    return {
        categories: data.categories,
        images: data.images.map((img) => ({ ...img, alt: img.alt[lang] ?? img.alt[fallbackLang] })),
    };
}
