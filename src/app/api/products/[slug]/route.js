import { jsonError, jsonOk } from "@/lib/api";
import { getPublicProduct } from "@/lib/store";

export async function GET(_request, { params }) {
  const { slug } = await params;
  const result = await getPublicProduct(slug);

  if (!result) {
    return jsonError("Product not found", 404);
  }

  return jsonOk(result);
}
