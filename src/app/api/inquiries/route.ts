import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { handleApiError } from "@/lib/api-helpers";
import { inquiryCreateSchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { Inquiry } from "@/models/Inquiry";

export async function GET(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const statusParam = searchParams.get("status")?.trim() || "";
    const allowed = new Set(["New", "Read", "Replied", "Archived"]);
    const filter = allowed.has(statusParam)
      ? { status: statusParam as "New" | "Read" | "Replied" | "Archived" }
      : {};
    const inquiries = await Inquiry.find(filter).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ inquiries });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`inquiry:${ip}`, 10, 15 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: `Too many requests. Please wait ${limit.resetInSeconds}s.` },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = inquiryCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please complete all required fields." },
        { status: 400 }
      );
    }

    await connectDB();
    const created = await Inquiry.create({
      ...parsed.data,
      email: parsed.data.email || "",
      status: "New",
    });

    return NextResponse.json({ inquiry: { _id: created._id } }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
