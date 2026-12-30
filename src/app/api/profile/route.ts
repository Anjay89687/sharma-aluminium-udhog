import { NextResponse } from "next/server";
import {
  attachSessionCookie,
  createSessionToken,
  hashPassword,
  requireAdminApi,
  verifyPassword,
} from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { handleApiError } from "@/lib/api-helpers";
import { profileUpdateSchema } from "@/lib/validators";
import { Admin } from "@/models/Admin";
import { logActivity } from "@/lib/activity";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    await connectDB();
    const admin = await Admin.findById(auth.session.sub).select("-passwordHash").lean();
    if (!admin) {
      return NextResponse.json({ error: "Admin account not found." }, { status: 404 });
    }
    return NextResponse.json({ admin });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function PATCH(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json().catch(() => null);
    const parsed = profileUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid profile data." },
        { status: 400 }
      );
    }

    await connectDB();
    const admin = await Admin.findById(auth.session.sub);
    if (!admin) {
      return NextResponse.json({ error: "Admin account not found." }, { status: 404 });
    }

    admin.name = parsed.data.name;
    admin.email = parsed.data.email.toLowerCase();

    if (parsed.data.newPassword) {
      if (!parsed.data.currentPassword) {
        return NextResponse.json(
          { error: "Current password is required to change your password." },
          { status: 400 }
        );
      }
      const ok = await verifyPassword(parsed.data.currentPassword, admin.passwordHash);
      if (!ok) {
        return NextResponse.json({ error: "Current password is incorrect." }, { status: 400 });
      }
      admin.passwordHash = await hashPassword(parsed.data.newPassword);
    }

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
      action: "UPDATE",
      entityType: "AdminProfile",
      entityId: admin._id.toString(),
      details: "Updated admin profile",
    });

    const response = NextResponse.json({
      admin: {
        _id: admin._id.toString(),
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
