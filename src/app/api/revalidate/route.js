import { revalidateTag } from "next/cache";
import { makeRevalidateHandler } from "@/lib/revalidate";

// El admin (admin.mascontractors.com) llama aquí al cambiar la galería: Bearer $REVALIDATE_SECRET.
export const POST = makeRevalidateHandler(revalidateTag);
