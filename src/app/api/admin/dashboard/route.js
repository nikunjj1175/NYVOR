import { jsonOk } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import { getDashboardStats, requireMongo } from "@/lib/admin-store";

export async function GET() {
  const { response } = await requireAdminApi();
  if (response) return response;
  const mongoError = await requireMongo();
  if (mongoError) return mongoError;
  return jsonOk({ stats: await getDashboardStats() });
}
