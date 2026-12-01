import mongoose from "mongoose";
import { getMongoEnv } from "@/lib/env";

const globalForMongo = globalThis;

if (!globalForMongo.__mongoose) {
  globalForMongo.__mongoose = { conn: null, promise: null };
}

export function isMongoConfigured() {
  return Boolean(process.env.MONGODB_URI?.trim());
}

export async function connectToDatabase() {
  const { MONGODB_URI, MONGODB_DB_NAME } = getMongoEnv();
  const cached = globalForMongo.__mongoose;

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      dbName: MONGODB_DB_NAME,
      bufferCommands: false,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw new Error(
      `Could not connect to MongoDB. Check MONGODB_URI and network access. Original error: ${error.message}`,
    );
  }

  return cached.conn;
}

export async function tryConnectToDatabase() {
  if (!isMongoConfigured()) {
    return null;
  }

  try {
    return await connectToDatabase();
  } catch (error) {
    console.error("[nyvor] MongoDB connection failed:", error.message);
    return null;
  }
}

export function isMongoConnected() {
  return mongoose.connection.readyState === 1;
}
