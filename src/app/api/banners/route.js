import { jsonOk } from "@/lib/api";
import { listPublicBanners } from "@/lib/store";

export async function GET() {
  return jsonOk(await listPublicBanners());
}
