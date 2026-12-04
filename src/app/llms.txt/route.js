import { getPosts } from "@/content";
import { LLMS_TEMPLATE } from "@/content/llmsTemplate";

export const revalidate = 3600;

// /llms.txt con la lista de posts al día (antes era un archivo fijo en public/).
export async function GET() {
    const posts = await getPosts("en");
    const list = posts.map((p) => `- [${p.title}](https://mascontractors.com/blog/${p.slug})`).join("\n");
    return new Response(LLMS_TEMPLATE.replace("{{BLOG_POSTS}}", () => list), {
        headers: { "content-type": "text/plain; charset=utf-8" },
    });
}
