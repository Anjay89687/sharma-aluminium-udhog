import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { handleApiError, isValidObjectId } from "@/lib/api-helpers";
import { categorySchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";
import { Category } from "@/models/Category";
import { Product } from "@/models/Product";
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
      return NextResponse.json({ error: "Invalid category ID." }, { status: 400 });
    }

    const body = await request.json().catch(() => null);
    const parsed = categorySchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid category data." },
        { status: 400 }
      );
    }

    await connectDB();
    const update: Record<string, unknown> = { ...parsed.data };
    if (parsed.data.slug || parsed.data.name) {
      const candidate = slugify(parsed.data.slug || parsed.data.name || "");
      if (candidate) update.slug = candidate;
    }

    const updated = await Category.findByIdAndUpdate(id, { $set: update }, { new: true }).lean();
    if (!updated) {
      return NextResponse.json({ error: "Category not found." }, { status: 404 });
    }

    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "UPDATE",
      entityType: "Category",
      entityId: id,
      details: `Updated category: ${updated.name}`,
    });

    return NextResponse.json({ category: updated });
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
      return NextResponse.json({ error: "Invalid category ID." }, { status: 400 });
    }

    await connectDB();
    const linkedProducts = await Product.countDocuments({ category: id });
    if (linkedProducts > 0) {
      return NextResponse.json(
        {
          error: `Cannot delete category while ${linkedProducts} product(s) are assigned to it. Reassign or delete those products first.`,
        },
        { status: 409 }
      );
    }

    const deleted = await Category.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Category not found." }, { status: 404 });
    }

    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "DELETE",
      entityType: "Category",
      entityId: id,
      details: `Deleted category: ${deleted.name}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err);
  }
}
