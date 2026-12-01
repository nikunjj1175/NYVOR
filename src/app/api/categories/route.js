import { jsonOk } from "@/lib/api";
import { listPublicCategories } from "@/lib/store";

export async function GET() {
  return jsonOk(await listPublicCategories());
}
