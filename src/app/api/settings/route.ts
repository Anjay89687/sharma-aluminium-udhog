import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import { handleApiError } from "@/lib/api-helpers";
import { settingsSchema } from "@/lib/validators";
import { WebsiteSettings } from "@/models/WebsiteSettings";
import { DEFAULT_SETTINGS } from "@/lib/queries";
import { logActivity } from "@/lib/activity";

export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ settings: DEFAULT_SETTINGS });
  }
  try {
    await connectDB();
    const doc = await WebsiteSettings.findOne({ singletonKey: "primary" }).lean();
    return NextResponse.json({ settings: doc ? { ...DEFAULT_SETTINGS, ...doc } : DEFAULT_SETTINGS });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function PUT(request: Request) {
  const auth = await requireAdminApi(["super_admin", "admin"]);
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json().catch(() => null);
    const parsed = settingsSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid settings data." },
        { status: 400 }
      );
    }

    await connectDB();
    const updated = await WebsiteSettings.findOneAndUpdate(
      { singletonKey: "primary" },
      { $set: parsed.data },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ).lean();

    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "UPDATE",
      entityType: "WebsiteSettings",
      details: "Updated website/business settings",
    });

    return NextResponse.json({ settings: updated });
  } catch (err) {
    return handleApiError(err);
  }
}
