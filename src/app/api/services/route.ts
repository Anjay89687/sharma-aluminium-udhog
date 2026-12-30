import { NextResponse } from "next/server";
import { getSessionFromCookies, requireAdminApi } from "@/lib/auth";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import { handleApiError } from "@/lib/api-helpers";
import { serviceSchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";
import { Service } from "@/models/Service";
import { logActivity } from "@/lib/activity";

export async function GET(request: Request) {
  if (!isDatabaseConfigured()) return NextResponse.json({ services: [] });
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const includeAll = searchParams.get("all") === "true" && (await getSessionFromCookies());
    const services = await Service.find(includeAll ? {} : { published: true })
      .sort({ order: 1, name: 1 })
      .lean();
    return NextResponse.json({ services });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json().catch(() => null);
    const parsed = serviceSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid service data." },
        { status: 400 }
      );
    }

    await connectDB();
    const slug = slugify(parsed.data.slug || parsed.data.name);
    const created = await Service.create({ ...parsed.data, slug });

    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "CREATE",
      entityType: "Service",
      entityId: created._id.toString(),
      details: `Created service: ${created.name}`,
    });

    return NextResponse.json({ service: created }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
