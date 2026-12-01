const buckets = new Map();

export function rateLimit({ key, limit = 8, windowMs = 15 * 60 * 1000 }) {
  const now = Date.now();
  const current = buckets.get(key);

  if (!current || now > current.resetAt) {
    const next = { count: 1, resetAt: now + windowMs };
    buckets.set(key, next);
    return { ok: true, remaining: limit - 1 };
  }

  if (current.count >= limit) {
    return {
      ok: false,
      remaining: 0,
      retryAfterMs: current.resetAt - now,
    };
  }

  current.count += 1;
  return { ok: true, remaining: limit - current.count };
}
