import { NextResponse } from "next/server";

export function jsonOk(data, init = {}) {
  return NextResponse.json(data, init);
}

export function jsonError(message, status = 400, extra = {}) {
  return NextResponse.json({ error: message, ...extra }, { status });
}

export function zodErrorResponse(error) {
  return jsonError("Validation failed", 422, {
    issues: error.issues.map((issue) => ({
      path: issue.path.join("."),
      message: issue.message,
    })),
  });
}

export async function readJson(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}
