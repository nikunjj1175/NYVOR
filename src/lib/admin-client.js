export async function adminFetch(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const details = data.issues?.map((issue) => issue.message).join(" ");
    throw new Error(details || data.error || "Request failed");
  }
  return data;
}

export async function uploadAdminImage(file) {
  const signRes = await fetch("/api/uploads/sign", { method: "POST" });
  const signData = await signRes.json().catch(() => ({}));
  if (!signRes.ok) {
    throw new Error(
      signData.error || "Image upload is not configured. Paste an image URL instead.",
    );
  }

  const { upload } = signData;
  const form = new FormData();
  form.append("file", file);
  form.append("api_key", upload.apiKey);
  form.append("timestamp", String(upload.timestamp));
  form.append("signature", upload.signature);
  form.append("folder", upload.folder);
  form.append("allowed_formats", "jpg,jpeg,png,webp,avif");

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${upload.cloudName}/image/upload`,
    { method: "POST", body: form },
  );
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error?.message || "Cloudinary upload failed");
  }

  return {
    url: data.secure_url,
    publicId: data.public_id,
    alt: "",
  };
}

export function emptyImage() {
  return { url: "", publicId: "", alt: "" };
}
