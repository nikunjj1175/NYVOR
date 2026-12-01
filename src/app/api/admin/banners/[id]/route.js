import { jsonError, jsonOk, readJson, zodErrorResponse } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import {
  deleteAdminBanner,
  requireMongo,
  updateAdminBanner,
} from "@/lib/admin-store";
import { bannerSchema } from "@/lib/validations";

export async function PATCH(request, { params }) {
  const { response } = await requireAdminApi();
  if (response) return response;
  const mongoError = await requireMongo();
  if (mongoError) return mongoError;

  const parsed = bannerSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return zodErrorResponse(parsed.error);
  }

  const { id } = await params;
  const item = await updateAdminBanner(id, parsed.data);
  if (!item) {
    return jsonError("Banner not found", 404);
  }
  return jsonOk({ item });
}

export async function DELETE(_request, { params }) {
  const { response } = await requireAdminApi();
  if (response) return response;
  const mongoError = await requireMongo();
  if (mongoError) return mongoError;

  const { id } = await params;
  const item = await deleteAdminBanner(id);
  if (!item) {
    return jsonError("Banner not found", 404);
  }
  return jsonOk({ ok: true });
}
