import { NextResponse } from "next/server";
import { getSessionFromCookies, requireAdminApi } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { handleApiError, isValidObjectId } from "@/lib/api-helpers";
import { productSchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";
import { Product } from "@/models/Product";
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

    const product = await Product.findOne(query)
      .populate("category", "name nameNe slug")
      .lean();
    if (!product) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }
    return NextResponse.json({ product });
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
      return NextResponse.json({ error: "Invalid product ID." }, { status: 400 });
    }

    const body = await request.json().catch(() => null);
    const parsed = productSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid product data." },
        { status: 400 }
      );
    }

    await connectDB();
    const update: Record<string, unknown> = { ...parsed.data };
    if (parsed.data.slug) {
      update.slug = slugify(parsed.data.slug);
    }

    const updated = await Product.findByIdAndUpdate(id, { $set: update }, { new: true })
      .populate("category", "name nameNe slug")
      .lean();
    if (!updated) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "UPDATE",
      entityType: "Product",
      entityId: id,
      details: `Updated product: ${updated.name}`,
    });

    return NextResponse.json({ product: updated });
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
      return NextResponse.json({ error: "Invalid product ID." }, { status: 400 });
    }

    await connectDB();
    const deleted = await Product.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Product not found." }, { status: 404 });
    }

    for (const img of deleted.images || []) {
      if (img.publicId) {
        await deleteImageFromUploadThing(img.publicId).catch(() => {});
      }
    }

    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "DELETE",
      entityType: "Product",
      entityId: id,
      details: `Deleted product: ${deleted.name}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err);
  }
}
