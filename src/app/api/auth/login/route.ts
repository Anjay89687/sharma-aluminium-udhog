import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import {
  attachSessionCookie,
  createSessionToken,
  isAuthConfigured,
  verifyPassword,
} from "@/lib/auth";
import { loginSchema } from "@/lib/validators";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { Admin } from "@/models/Admin";
import { handleApiError } from "@/lib/api-helpers";
import { logActivity } from "@/lib/activity";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`login:${ip}`, 10, 15 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: `Too many login attempts. Try again in ${limit.resetInSeconds}s.` },
        { status: 429 }
      );
    }

    if (!isAuthConfigured()) {
      return NextResponse.json(
        { error: "AUTH_SECRET is not configured on the server." },
        { status: 503 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid credentials format." },
        { status: 400 }
      );
    }

    await connectDB();
    const admin = await Admin.findOne({
      email: parsed.data.email.toLowerCase(),
      isActive: true,
    });

    if (!admin) {
      return NextResponse.json({ error: "Invalid admin ID or password." }, { status: 401 });
    }

    const valid = await verifyPassword(parsed.data.password, admin.passwordHash);
    if (!valid) {
      return NextResponse.json({ error: "Invalid admin ID or password." }, { status: 401 });
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const token = await createSessionToken({
      sub: admin._id.toString(),
      email: admin.email,
      name: admin.name,
      role: admin.role,
    });

    await logActivity({
      actorId: admin._id.toString(),
      actorName: admin.name,
      action: "LOGIN",
      entityType: "Admin",
      entityId: admin._id.toString(),
      details: "Admin signed in",
    });

    const response = NextResponse.json({
      user: {
        id: admin._id.toString(),
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
    attachSessionCookie(response, token);
    return response;
  } catch (err) {
    return handleApiError(err);
  }
}
