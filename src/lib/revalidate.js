// Lógica de POST /api/revalidate, separada de next/cache para poder probarla con `node --test`
// (fuera del bundler de Next, "next/cache" no se puede importar).
// El admin (admin.mascontractors.com) llama al cambiar la galería: Bearer $REVALIDATE_SECRET.
const ALLOWED = new Set(["gallery", "blog"]);

export function makeRevalidateHandler(revalidateTag) {
    return async function POST(request) {
        const secret = process.env.REVALIDATE_SECRET;
        if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
            return Response.json({ ok: false }, { status: 401 });
        }
        const { tag } = await request.json().catch(() => ({}));
        if (!ALLOWED.has(tag)) return Response.json({ ok: false, error: "tag" }, { status: 400 });
        revalidateTag(tag, "max");
        return Response.json({ ok: true });
    };
}
