import { NextResponse } from "next/server";
import { requireAdminApi, getSessionFromCookies } from "@/lib/auth";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import { handleApiError } from "@/lib/api-helpers";
import { categorySchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";
import { Category } from "@/models/Category";
import { logActivity } from "@/lib/activity";

export async function GET(request: Request) {
  if (!isDatabaseConfigured()) return NextResponse.json({ categories: [] });
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const includeInactive = searchParams.get("all") === "true";
    const filter = includeInactive && (await getSessionFromCookies()) ? {} : { isActive: true };
    const categories = await Category.find(filter).sort({ order: 1, name: 1 }).lean();
    return NextResponse.json({ categories });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json().catch(() => null);
    const parsed = categorySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid category data." },
        { status: 400 }
      );
    }

    await connectDB();
    const slug = slugify(parsed.data.slug || parsed.data.name);
    if (!slug) {
      return NextResponse.json({ error: "Could not derive valid slug." }, { status: 400 });
    }

    const created = await Category.create({ ...parsed.data, slug });
    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "CREATE",
      entityType: "Category",
      entityId: created._id.toString(),
      details: `Created category: ${created.name}`,
    });

    return NextResponse.json({ category: created }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
