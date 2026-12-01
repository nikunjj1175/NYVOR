import { jsonError, jsonOk, readJson, zodErrorResponse } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import { createAdminProduct, listAdminProducts, requireMongo } from "@/lib/admin-store";
import { productSchema } from "@/lib/validations";

export async function GET() {
  const { response } = await requireAdminApi();
  if (response) return response;
  const mongoError = await requireMongo();
  if (mongoError) return mongoError;
  return jsonOk({ items: await listAdminProducts() });
}

export async function POST(request) {
  const { response } = await requireAdminApi();
  if (response) return response;
  const mongoError = await requireMongo();
  if (mongoError) return mongoError;

  const parsed = productSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return zodErrorResponse(parsed.error);
  }

  try {
    const item = await createAdminProduct(parsed.data);
    return jsonOk({ item }, { status: 201 });
  } catch (error) {
    return jsonError(error.message || "Could not create product", 400);
  }
}
