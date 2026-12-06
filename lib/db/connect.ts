import mongoose, { type Mongoose } from "mongoose";

import { getMongoUri } from "@/lib/env";

interface MongooseCache {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

declare global {
  var __linkbaseMongooseCache: MongooseCache | undefined;
}

const cached: MongooseCache = globalThis.__linkbaseMongooseCache ?? {
  conn: null,
  promise: null,
};

globalThis.__linkbaseMongooseCache = cached;

export async function connectToDatabase(): Promise<Mongoose> {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const uri = getMongoUri();
    cached.promise = mongoose.connect(uri, {
      bufferCommands: false,
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}
