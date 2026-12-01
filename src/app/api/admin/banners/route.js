import { jsonError, jsonOk, readJson, zodErrorResponse } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import { createAdminBanner, listAdminBanners, requireMongo } from "@/lib/admin-store";
import { bannerSchema } from "@/lib/validations";

export async function GET() {
  const { response } = await requireAdminApi();
  if (response) return response;
  const mongoError = await requireMongo();
  if (mongoError) return mongoError;
  return jsonOk({ items: await listAdminBanners() });
}

export async function POST(request) {
  const { response } = await requireAdminApi();
  if (response) return response;
  const mongoError = await requireMongo();
  if (mongoError) return mongoError;

  const parsed = bannerSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return zodErrorResponse(parsed.error);
  }

  return jsonOk({ item: await createAdminBanner(parsed.data) }, { status: 201 });
}
