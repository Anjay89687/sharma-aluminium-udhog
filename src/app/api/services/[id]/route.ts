import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { handleApiError, isValidObjectId } from "@/lib/api-helpers";
import { serviceSchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";
import { Service } from "@/models/Service";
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
      return NextResponse.json({ error: "Invalid service ID." }, { status: 400 });
    }

    const body = await request.json().catch(() => null);
    const parsed = serviceSchema.partial().safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid service data." },
        { status: 400 }
      );
    }

    await connectDB();
    const update: Record<string, unknown> = { ...parsed.data };
    if (parsed.data.slug) update.slug = slugify(parsed.data.slug);

    const updated = await Service.findByIdAndUpdate(id, { $set: update }, { new: true }).lean();
    if (!updated) {
      return NextResponse.json({ error: "Service not found." }, { status: 404 });
    }

    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "UPDATE",
      entityType: "Service",
      entityId: id,
      details: `Updated service: ${updated.name}`,
    });

    return NextResponse.json({ service: updated });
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
      return NextResponse.json({ error: "Invalid service ID." }, { status: 400 });
    }

    await connectDB();
    const deleted = await Service.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Service not found." }, { status: 404 });
    }

    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "DELETE",
      entityType: "Service",
      entityId: id,
      details: `Deleted service: ${deleted.name}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err);
  }
}
