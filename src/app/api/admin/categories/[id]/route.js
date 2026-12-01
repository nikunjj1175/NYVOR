import { jsonError, jsonOk, readJson, zodErrorResponse } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import {
  deleteAdminCategory,
  requireMongo,
  updateAdminCategory,
} from "@/lib/admin-store";
import { categorySchema } from "@/lib/validations";

export async function PATCH(request, { params }) {
  const { response } = await requireAdminApi();
  if (response) return response;
  const mongoError = await requireMongo();
  if (mongoError) return mongoError;

  const parsed = categorySchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return zodErrorResponse(parsed.error);
  }

  const { id } = await params;
  const item = await updateAdminCategory(id, parsed.data);
  if (!item) {
    return jsonError("Category not found", 404);
  }
  return jsonOk({ item });
}

export async function DELETE(_request, { params }) {
  const { response } = await requireAdminApi();
  if (response) return response;
  const mongoError = await requireMongo();
  if (mongoError) return mongoError;

  const { id } = await params;
  try {
    const item = await deleteAdminCategory(id);
    if (!item) {
      return jsonError("Category not found", 404);
    }
    return jsonOk({ ok: true });
  } catch (error) {
    return jsonError(error.message, 409);
  }
}
