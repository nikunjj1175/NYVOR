import { NextResponse } from "next/server";
import { getEnvStatus } from "@/lib/env";
import { isMongoConfigured, tryConnectToDatabase, isMongoConnected } from "@/lib/mongodb";

export async function GET() {
  const env = getEnvStatus();
  let mongodb = isMongoConfigured() ? "configured" : "missing";

  if (isMongoConfigured()) {
    const conn = await tryConnectToDatabase();
    mongodb = conn && isMongoConnected() ? "connected" : "error";
  }

  return NextResponse.json({
    ok: true,
    siteUrl: env.siteUrl,
    mongodb,
    cloudinary: env.cloudinaryConfigured ? "configured" : "missing",
    adminSecret: env.adminSecretConfigured ? "configured" : "missing",
  });
}
