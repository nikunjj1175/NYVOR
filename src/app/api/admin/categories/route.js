import { jsonError, jsonOk, readJson, zodErrorResponse } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import {
  createAdminCategory,
  listAdminCategories,
  requireMongo,
} from "@/lib/admin-store";
import { categorySchema } from "@/lib/validations";

export async function GET() {
  const { response } = await requireAdminApi();
  if (response) return response;
  const mongoError = await requireMongo();
  if (mongoError) return mongoError;
  return jsonOk({ items: await listAdminCategories() });
}

export async function POST(request) {
  const { response } = await requireAdminApi();
  if (response) return response;
  const mongoError = await requireMongo();
  if (mongoError) return mongoError;

  const parsed = categorySchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return zodErrorResponse(parsed.error);
  }

  try {
    return jsonOk({ item: await createAdminCategory(parsed.data) }, { status: 201 });
  } catch (error) {
    return jsonError(error.message || "Could not create category", 400);
  }
}
