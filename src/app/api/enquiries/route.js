import { jsonError, jsonOk, readJson, zodErrorResponse } from "@/lib/api";
import { recordEnquiry } from "@/lib/admin-store";
import { enquirySchema } from "@/lib/validations";

export async function POST(request) {
  const body = await readJson(request);
  const parsed = enquirySchema.safeParse(body || {});

  if (!parsed.success) {
    return zodErrorResponse(parsed.error);
  }

  const result = await recordEnquiry(parsed.data);
  return jsonOk({ ok: true, ...result });
}
