import { jsonError, jsonOk } from "@/lib/api";
import { listPublicProducts } from "@/lib/store";
import { productQuerySchema } from "@/lib/validations";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const parsed = productQuerySchema.safeParse(Object.fromEntries(searchParams));

  if (!parsed.success) {
    return jsonError("Invalid query", 422);
  }

  const result = await listPublicProducts(parsed.data);
  return jsonOk(result);
}
