import { jsonError, jsonOk } from "@/lib/api";
import { requireAdminApi } from "@/lib/auth";
import { createSignedUpload, isCloudinaryConfigured } from "@/lib/cloudinary";

export async function POST() {
  const { response } = await requireAdminApi();
  if (response) return response;

  if (!isCloudinaryConfigured()) {
    return jsonError(
      "Cloudinary is not configured. You can still paste image URLs in admin forms.",
      503,
    );
  }

  return jsonOk({ upload: createSignedUpload({ folder: "nyvor" }) });
}
