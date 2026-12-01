import { jsonOk } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import { listAdminEnquiries, requireMongo } from "@/lib/admin-store";

export async function GET(request) {
  const { response } = await requireAdminApi();
  if (response) return response;
  const mongoError = await requireMongo();
  if (mongoError) return mongoError;

  const { searchParams } = new URL(request.url);
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") || 20)));

  return jsonOk(await listAdminEnquiries({ page, limit }));
}
