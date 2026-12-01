import { jsonOk } from "@/lib/api";
import { getPublicSettings, toPublicSettings } from "@/lib/store";

export async function GET() {
  const settings = await getPublicSettings();
  return jsonOk({ settings: toPublicSettings(settings) });
}
