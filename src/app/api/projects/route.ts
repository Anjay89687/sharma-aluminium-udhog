import { NextResponse } from "next/server";
import { getSessionFromCookies, requireAdminApi } from "@/lib/auth";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import { handleApiError } from "@/lib/api-helpers";
import { projectSchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";
import { Project } from "@/models/Project";
import { logActivity } from "@/lib/activity";

export async function GET(request: Request) {
  if (!isDatabaseConfigured()) return NextResponse.json({ projects: [] });
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category")?.trim() || "";
    const includeAll = searchParams.get("all") === "true" && (await getSessionFromCookies());

    const filter: Record<string, unknown> = includeAll ? {} : { published: true };
    if (category && category !== "all") filter.category = category;

    const projects = await Project.find(filter)
      .sort({ featured: -1, completionDate: -1, createdAt: -1 })
      .lean();
    return NextResponse.json({ projects });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json().catch(() => null);
    const parsed = projectSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid project data." },
        { status: 400 }
      );
    }

    await connectDB();
    const baseSlug = slugify(parsed.data.slug || parsed.data.title);
    let slug = baseSlug;
    let suffix = 2;
    while (await Project.exists({ slug })) {
      slug = `${baseSlug}-${suffix++}`;
    }

    const completionDate = parsed.data.completionDate
      ? new Date(parsed.data.completionDate)
      : undefined;

    const created = await Project.create({
      ...parsed.data,
      slug,
      completionDate:
        completionDate && !Number.isNaN(completionDate.getTime()) ? completionDate : undefined,
    });

    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "CREATE",
      entityType: "Project",
      entityId: created._id.toString(),
      details: `Created project: ${created.title}`,
    });

    return NextResponse.json({ project: created }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
