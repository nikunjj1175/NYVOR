/**
 * Creates the first admin user.
 *
 * Usage:
 *   node scripts/seed-admin.mjs
 *
 * Reads credentials from .env (INITIAL_ADMIN_EMAIL / INITIAL_ADMIN_PASSWORD).
 * Falls back to prompting if those vars are empty.
 *
 * Run once. Re-running with the same email is a no-op (updates the password).
 */

import { createRequire } from "module";
import { createInterface } from "readline/promises";
import { stdin as input, stdout as output, exit } from "process";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(import.meta.url);

// Load .env before anything else
const dotenvPath = path.resolve(__dirname, "../.env");
try {
  const { readFileSync } = await import("fs");
  const lines = readFileSync(dotenvPath, "utf8").split("\n");
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const value = trimmed.slice(eqIndex + 1).trim();
    if (key && !(key in process.env)) {
      process.env[key] = value;
    }
  }
} catch {
  // .env not found — rely on the shell environment
}

const MONGODB_URI = process.env.MONGODB_URI?.trim();
const MONGODB_DB_NAME = process.env.MONGODB_DB_NAME?.trim() || "perfume_store";

if (!MONGODB_URI) {
  console.error(
    "\n[seed] MONGODB_URI is not set. Add it to .env before running this script.\n",
  );
  exit(1);
}

// Dynamically require bcryptjs and mongoose from the project's node_modules
const bcrypt = require(path.resolve(__dirname, "../node_modules/bcryptjs"));
const mongoose = require(path.resolve(__dirname, "../node_modules/mongoose"));

// --- Admin model (inline — avoids Next.js-specific imports) ---
const adminSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["admin"], default: "admin" },
  },
  { timestamps: true },
);

const Admin =
  mongoose.models?.Admin || mongoose.model("Admin", adminSchema);

// --- Gather credentials ---
let email = process.env.INITIAL_ADMIN_EMAIL?.trim();
let password = process.env.INITIAL_ADMIN_PASSWORD?.trim();

if (!email || !password) {
  const rl = createInterface({ input, output });
  if (!email) {
    email = (await rl.question("Admin email: ")).trim();
  }
  if (!password) {
    password = (await rl.question("Admin password (min 8 chars): ")).trim();
  }
  rl.close();
}

if (!email || !email.includes("@")) {
  console.error("[seed] Invalid email.");
  exit(1);
}

if (!password || password.length < 8) {
  console.error("[seed] Password must be at least 8 characters.");
  exit(1);
}

// --- Connect and upsert ---
console.log("\n[seed] Connecting to MongoDB…");
await mongoose.connect(MONGODB_URI, { dbName: MONGODB_DB_NAME, bufferCommands: false });
console.log("[seed] Connected.");

const passwordHash = await bcrypt.hash(password, 12);
const existing = await Admin.findOne({ email: email.toLowerCase() });

if (existing) {
  existing.passwordHash = passwordHash;
  await existing.save();
  console.log(`[seed] Password updated for existing admin: ${email}\n`);
} else {
  await Admin.create({ email: email.toLowerCase(), passwordHash, role: "admin" });
  console.log(`[seed] Admin created: ${email}\n`);
}

await mongoose.disconnect();
console.log("[seed] Done. You can now log in at /admin/login\n");
exit(0);
