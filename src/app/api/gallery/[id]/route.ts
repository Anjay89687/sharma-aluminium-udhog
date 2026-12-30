import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { handleApiError, isValidObjectId } from "@/lib/api-helpers";
import { galleryItemSchema } from "@/lib/validators";
import { GalleryItem } from "@/models/GalleryItem";
import { deleteImageFromUploadThing } from "@/lib/uploadthing";
import { logActivity } from "@/lib/activity";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid gallery item ID." }, { status: 400 });
    }

    const body = await request.json().catch(() => null);
    const parsed = galleryItemSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid data." },
        { status: 400 }
      );
    }

    await connectDB();
    const updated = await GalleryItem.findByIdAndUpdate(
      id,
      { $set: parsed.data },
      { new: true }
    ).lean();
    if (!updated) {
      return NextResponse.json({ error: "Gallery item not found." }, { status: 404 });
    }

    return NextResponse.json({ item: updated });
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
      return NextResponse.json({ error: "Invalid gallery item ID." }, { status: 400 });
    }

    await connectDB();
    const deleted = await GalleryItem.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Gallery item not found." }, { status: 404 });
    }

    if (deleted.publicId) {
      await deleteImageFromUploadThing(deleted.publicId).catch(() => {});
    }

    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "DELETE",
      entityType: "GalleryItem",
      entityId: id,
      details: `Deleted gallery item: ${deleted.title}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err);
  }
}
