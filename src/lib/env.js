import { headers } from "next/headers";
import { z } from "zod";

const optionalSecret = z.string().trim().optional().or(z.literal(""));

const mongoEnvSchema = z.object({
  MONGODB_URI: z
    .string()
    .trim()
    .min(1, "MONGODB_URI is missing. Add it to .env.local (see .env.example)."),
  MONGODB_DB_NAME: z.string().trim().min(1).default("perfume_store"),
});

const serverEnvSchema = mongoEnvSchema.extend({
  ADMIN_SESSION_SECRET: optionalSecret,
  INITIAL_ADMIN_EMAIL: optionalSecret,
  INITIAL_ADMIN_PASSWORD: optionalSecret,
  CLOUDINARY_CLOUD_NAME: optionalSecret,
  CLOUDINARY_API_KEY: optionalSecret,
  CLOUDINARY_API_SECRET: optionalSecret,
  WHATSAPP_PHONE_NUMBER: optionalSecret,
});

function formatZodError(error) {
  return error.issues
    .map((issue) => `${issue.path.join(".") || "env"}: ${issue.message}`)
    .join("\n");
}

/**
 * Returns the full origin (scheme + host) of the current request.
 * Works in Server Components, Route Handlers, and middleware.
 *
 * Dev  → http://localhost:3000
 * Prod → https://nyvor.com   (whatever the real host is)
 *
 * No env var needed — it reads the Host / x-forwarded-proto headers
 * that Next.js / your hosting platform always provide.
 */
export async function getSiteUrl() {
  const h = await headers();

  // x-forwarded-proto is set by Vercel, Railway, nginx, etc.
  const proto = h.get("x-forwarded-proto")?.split(",")[0]?.trim() ?? "http";
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";

  return `${proto}://${host}`;
}

export function getMongoEnv() {
  const parsed = mongoEnvSchema.safeParse({
    MONGODB_URI: process.env.MONGODB_URI,
    MONGODB_DB_NAME: process.env.MONGODB_DB_NAME || "perfume_store",
  });

  if (!parsed.success) {
    throw new Error(
      `MongoDB is not configured yet.\n${formatZodError(parsed.error)}\nCopy .env.example to .env.local and add your Atlas or local MongoDB URI.`,
    );
  }

  return parsed.data;
}

export function getServerEnv() {
  const parsed = serverEnvSchema.safeParse({
    MONGODB_URI: process.env.MONGODB_URI,
    MONGODB_DB_NAME: process.env.MONGODB_DB_NAME || "perfume_store",
    ADMIN_SESSION_SECRET: process.env.ADMIN_SESSION_SECRET,
    INITIAL_ADMIN_EMAIL: process.env.INITIAL_ADMIN_EMAIL,
    INITIAL_ADMIN_PASSWORD: process.env.INITIAL_ADMIN_PASSWORD,
    CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME,
    CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY,
    CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET,
    WHATSAPP_PHONE_NUMBER: process.env.WHATSAPP_PHONE_NUMBER,
  });

  if (!parsed.success) {
    throw new Error(
      `Invalid server environment variables:\n${formatZodError(parsed.error)}`,
    );
  }

  return parsed.data;
}

export function getEnvStatus() {
  const mongoConfigured = Boolean(process.env.MONGODB_URI?.trim());
  const cloudinaryConfigured = Boolean(
    process.env.CLOUDINARY_CLOUD_NAME?.trim() &&
      process.env.CLOUDINARY_API_KEY?.trim() &&
      process.env.CLOUDINARY_API_SECRET?.trim(),
  );
  const adminSecretConfigured = Boolean(
    process.env.ADMIN_SESSION_SECRET?.trim(),
  );

  return {
    mongoConfigured,
    cloudinaryConfigured,
    adminSecretConfigured,
    whatsappFallbackConfigured: Boolean(
      process.env.WHATSAPP_PHONE_NUMBER?.trim(),
    ),
  };
}

export function logEnvStatus() {
  const status = getEnvStatus();
  const pending = [];

  if (!status.mongoConfigured) pending.push("MONGODB_URI");
  if (!status.adminSecretConfigured) pending.push("ADMIN_SESSION_SECRET");
  if (!status.cloudinaryConfigured) pending.push("Cloudinary credentials");

  if (pending.length > 0) {
    console.warn(
      `[nyvor] Setup incomplete. Missing: ${pending.join(", ")}. See .env.example.`,
    );
  } else {
    console.info("[nyvor] Core environment variables are present.");
  }
}
