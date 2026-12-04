// Blog desde la API del admin: todos los posts publicados de un idioma en una llamada.
// Se cachea con la etiqueta "blog"; el admin avisa a /api/revalidate al publicar o retirar.
// Si la API falla se lanza el error para que Next conserve la última versión buena.
const adminApi = () => (process.env.ADMIN_API_URL || "https://admin.mascontractors.com").replace(/\/$/, "");

export async function fetchBlog(lang) {
    const res = await fetch(`${adminApi()}/api/public/blog?lang=${lang}`, { next: { revalidate: 3600, tags: ["blog"] } });
    if (!res.ok) throw new Error(`Blog: la API respondió ${res.status}`);
    const { posts, retired } = await res.json();
    return { posts, retired };
}
