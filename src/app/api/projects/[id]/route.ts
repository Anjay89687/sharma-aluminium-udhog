import { NextResponse } from "next/server";
import { getSessionFromCookies, requireAdminApi } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { handleApiError, isValidObjectId } from "@/lib/api-helpers";
import { projectSchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";
import { Project } from "@/models/Project";
import { deleteImageFromUploadThing } from "@/lib/uploadthing";
import { logActivity } from "@/lib/activity";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    await connectDB();
    const session = await getSessionFromCookies();
    const query = isValidObjectId(id) ? { _id: id } : { slug: id };
    if (!session) Object.assign(query, { published: true });

    const project = await Project.findOne(query).lean();
    if (!project) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }
    return NextResponse.json({ project });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
    }

    const body = await request.json().catch(() => null);
    const parsed = projectSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid project data." },
        { status: 400 }
      );
    }

    await connectDB();
    const update: Record<string, unknown> = { ...parsed.data };
    if (parsed.data.slug) update.slug = slugify(parsed.data.slug);
    if (typeof parsed.data.completionDate === "string") {
      if (parsed.data.completionDate) {
        const d = new Date(parsed.data.completionDate);
        if (!Number.isNaN(d.getTime())) update.completionDate = d;
      } else {
        update.completionDate = undefined;
      }
    }

    const updated = await Project.findByIdAndUpdate(id, { $set: update }, { new: true }).lean();
    if (!updated) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "UPDATE",
      entityType: "Project",
      entityId: id,
      details: `Updated project: ${updated.title}`,
    });

    return NextResponse.json({ project: updated });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(["super_admin", "admin"]);
  if (!auth.ok) return auth.response;

  try {
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid project ID." }, { status: 400 });
    }

    await connectDB();
    const deleted = await Project.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 });
    }

    if (deleted.coverImagePublicId) {
      await deleteImageFromUploadThing(deleted.coverImagePublicId).catch(() => {});
    }
    for (const img of deleted.galleryImages || []) {
      if (img.publicId) {
        await deleteImageFromUploadThing(img.publicId).catch(() => {});
      }
    }

    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "DELETE",
      entityType: "Project",
      entityId: id,
      details: `Deleted project: ${deleted.title}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err);
  }
}
