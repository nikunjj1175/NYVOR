import { jsonOk } from "@/lib/api";
import { clearAdminSession } from "@/lib/auth";

export async function POST() {
  await clearAdminSession();
  return jsonOk({ ok: true });
}
