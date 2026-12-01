import { jsonError, jsonOk, readJson, zodErrorResponse } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import { getAdminSettings, requireMongo, updateAdminSettings } from "@/lib/admin-store";
import { settingsSchema } from "@/lib/validations";
import { normalizeWhatsAppNumber, isValidWhatsAppNumber } from "@/lib/whatsapp";

export async function GET() {
  const { response } = await requireAdminApi();
  if (response) return response;
  const mongoError = await requireMongo();
  if (mongoError) return mongoError;
  return jsonOk({ settings: await getAdminSettings() });
}

export async function PATCH(request) {
  const { response } = await requireAdminApi();
  if (response) return response;
  const mongoError = await requireMongo();
  if (mongoError) return mongoError;

  const parsed = settingsSchema.safeParse(await readJson(request));
  if (!parsed.success) {
    return zodErrorResponse(parsed.error);
  }

  const data = { ...parsed.data };
  if (data.whatsappPhone) {
    data.whatsappPhone = normalizeWhatsAppNumber(data.whatsappPhone);
    if (!isValidWhatsAppNumber(data.whatsappPhone)) {
      return jsonError(
        "WhatsApp number must include the country code and digits only.",
        422,
      );
    }
  }

  return jsonOk({ settings: await updateAdminSettings(data) });
}
