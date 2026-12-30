import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { DatabaseNotConfiguredError } from "./db";

export function isValidObjectId(id: string): boolean {
  return mongoose.Types.ObjectId.isValid(id);
}

export function handleApiError(err: unknown) {
  if (err instanceof DatabaseNotConfiguredError) {
    return NextResponse.json({ error: err.message }, { status: 503 });
  }
  const maybeMongo = err as { code?: number; keyValue?: Record<string, unknown>; message?: string };
  if (maybeMongo?.code === 11000) {
    const field = maybeMongo.keyValue ? Object.keys(maybeMongo.keyValue)[0] : "field";
    return NextResponse.json(
      { error: `A record with this ${field} already exists.` },
      { status: 409 }
    );
  }
  console.error("API error:", err);
  return NextResponse.json(
    { error: "An unexpected server error occurred." },
    { status: 500 }
  );
}
