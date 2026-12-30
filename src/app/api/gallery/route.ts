import { NextResponse } from "next/server";
import { getSessionFromCookies, requireAdminApi } from "@/lib/auth";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import { handleApiError } from "@/lib/api-helpers";
import { galleryItemSchema } from "@/lib/validators";
import { GalleryItem } from "@/models/GalleryItem";
import { logActivity } from "@/lib/activity";

export async function GET(request: Request) {
  if (!isDatabaseConfigured()) return NextResponse.json({ items: [] });
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category")?.trim() || "";
    const includeAll = searchParams.get("all") === "true" && (await getSessionFromCookies());

    const filter: Record<string, unknown> = includeAll ? {} : { published: true };
    if (category && category !== "all") filter.category = category;

    const items = await GalleryItem.find(filter).sort({ order: 1, createdAt: -1 }).lean();
    return NextResponse.json({ items });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json().catch(() => null);
    const parsed = galleryItemSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid gallery item." },
        { status: 400 }
      );
    }

    await connectDB();
    const created = await GalleryItem.create(parsed.data);

    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "CREATE",
      entityType: "GalleryItem",
      entityId: created._id.toString(),
      details: `Added gallery item: ${created.title}`,
    });

    return NextResponse.json({ item: created }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
