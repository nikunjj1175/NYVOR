import { jsonError, jsonOk, readJson, zodErrorResponse } from "@/lib/api";
import { setAdminSession, verifyPassword } from "@/lib/auth";
import { requireMongo } from "@/lib/admin-store";
import { rateLimit } from "@/lib/rate-limit";
import { loginSchema } from "@/lib/validations";
import { Admin } from "@/models/Admin";

export async function POST(request) {
  const mongoError = await requireMongo();
  if (mongoError) {
    return mongoError;
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const body = await readJson(request);
  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return zodErrorResponse(parsed.error);
  }

  const limited = rateLimit({
    key: `login:${ip}:${parsed.data.email.toLowerCase()}`,
    limit: 8,
    windowMs: 15 * 60 * 1000,
  });

  if (!limited.ok) {
    return jsonError("Too many login attempts. Try again later.", 429);
  }

  if (!process.env.ADMIN_SESSION_SECRET?.trim()) {
    return jsonError("ADMIN_SESSION_SECRET is missing in .env.local", 503);
  }

  const admin = await Admin.findOne({ email: parsed.data.email.toLowerCase() });

  if (!admin || !(await verifyPassword(parsed.data.password, admin.passwordHash))) {
    return jsonError("Invalid email or password", 401);
  }

  await setAdminSession(admin);
  return jsonOk({
    admin: { id: String(admin._id), email: admin.email, role: admin.role },
  });
}
