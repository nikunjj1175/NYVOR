import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { jsonError } from "@/lib/api";
import { tryConnectToDatabase } from "@/lib/mongodb";
import {
  createSessionToken,
  getSessionCookieName,
  getSessionCookieOptions,
  readSessionToken,
} from "@/lib/session";
import { Admin } from "@/models/Admin";

export async function hashPassword(password) {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password, passwordHash) {
  return bcrypt.compare(password, passwordHash);
}

export async function getCurrentAdmin() {
  const store = await cookies();
  const token = store.get(getSessionCookieName())?.value;
  const payload = readSessionToken(token);

  if (!payload?.sub || !payload?.email) {
    return null;
  }

  const conn = await tryConnectToDatabase();
  if (!conn) {
    return null;
  }

  const admin = await Admin.findById(payload.sub).lean();
  if (!admin) {
    return null;
  }

  return {
    id: String(admin._id),
    email: admin.email,
    role: admin.role,
  };
}

export async function requireAdminApi() {
  const admin = await getCurrentAdmin();
  if (!admin) {
    return { admin: null, response: jsonError("Unauthorized", 401) };
  }
  return { admin, response: null };
}

export async function setAdminSession(admin) {
  const store = await cookies();
  store.set(getSessionCookieName(), createSessionToken(admin), getSessionCookieOptions());
}

export async function clearAdminSession() {
  const store = await cookies();
  store.set(getSessionCookieName(), "", {
    ...getSessionCookieOptions(),
    maxAge: 0,
  });
}

export function hasSessionCookie(request) {
  return Boolean(request.cookies.get(getSessionCookieName())?.value);
}
