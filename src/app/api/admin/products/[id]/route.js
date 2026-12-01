import { jsonError, jsonOk, readJson, zodErrorResponse } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import {
  deleteAdminProduct,
  getAdminProduct,
  requireMongo,
  updateAdminProduct,
} from "@/lib/admin-store";
import { productSchema } from "@/lib/validations";

export async function GET(_request, { params }) {
  const { response } = await requireAdminApi();
  if (response) return response;
  const mongoError = await requireMongo();
  if (mongoError) return mongoError;

  const { id } = await params;
  const item = await getAdminProduct(id);
  if (!item) {
    return jsonError("Product not found", 404);
  }
  return jsonOk({ item });
}

export async function PATCH(request, { params }) {
  const { response } = await requireAdminApi();
  if (response) return response;
  const mongoError = await requireMongo();
  if (mongoError) return mongoError;

  const parsed = productSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return zodErrorResponse(parsed.error);
  }

  const { id } = await params;
  const item = await updateAdminProduct(id, parsed.data);
  if (!item) {
    return jsonError("Product not found", 404);
  }
  return jsonOk({ item });
}

export async function DELETE(_request, { params }) {
  const { response } = await requireAdminApi();
  if (response) return response;
  const mongoError = await requireMongo();
  if (mongoError) return mongoError;

  const { id } = await params;
  const item = await deleteAdminProduct(id);
  if (!item) {
    return jsonError("Product not found", 404);
  }
  return jsonOk({ ok: true });
}
