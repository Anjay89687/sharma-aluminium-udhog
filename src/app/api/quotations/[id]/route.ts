import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { handleApiError, isValidObjectId } from "@/lib/api-helpers";
import { quotationUpdateSchema } from "@/lib/validators";
import { Quotation } from "@/models/Quotation";
import { logActivity } from "@/lib/activity";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const { id } = await context.params;
    if (!isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid quotation ID." }, { status: 400 });
    }
    await connectDB();
    const quotation = await Quotation.findById(id).lean();
    if (!quotation) {
      return NextResponse.json({ error: "Quotation not found." }, { status: 404 });
    }
    return NextResponse.json({ quotation });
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
      return NextResponse.json({ error: "Invalid quotation ID." }, { status: 400 });
    }

    const body = await request.json().catch(() => null);
    const parsed = quotationUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update payload." },
        { status: 400 }
      );
    }

    await connectDB();
    const quotation = await Quotation.findById(id);
    if (!quotation) {
      return NextResponse.json({ error: "Quotation not found." }, { status: 404 });
    }

    const previousStatus = quotation.status;
    if (parsed.data.status) quotation.status = parsed.data.status;
    if (parsed.data.internalNotes !== undefined) {
      quotation.internalNotes = parsed.data.internalNotes;
    }
    if (parsed.data.terms !== undefined) quotation.terms = parsed.data.terms;
    if (parsed.data.estimatedUnitPrice !== undefined) {
      quotation.estimatedUnitPrice = parsed.data.estimatedUnitPrice;
    }
    if (parsed.data.lineItems) {
      quotation.lineItems = parsed.data.lineItems;
      const sum = parsed.data.lineItems.reduce(
        (acc, item) => acc + item.quantity * item.unitPrice,
        0
      );
      quotation.estimatedTotal =
        parsed.data.estimatedTotal !== undefined && parsed.data.estimatedTotal > 0
          ? parsed.data.estimatedTotal
          : sum;
    } else if (parsed.data.estimatedTotal !== undefined) {
      quotation.estimatedTotal = parsed.data.estimatedTotal;
    }

    if (
      (parsed.data.status && parsed.data.status !== previousStatus) ||
      parsed.data.historyNote
    ) {
      quotation.history.push({
        status: quotation.status,
        note:
          parsed.data.historyNote ||
          `Status changed from ${previousStatus} to ${quotation.status}.`,
        updatedBy: auth.session.name,
        updatedAt: new Date(),
      });
    }

    await quotation.save();

    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "UPDATE",
      entityType: "Quotation",
      entityId: id,
      details: `Updated quotation ${quotation.reference} (${quotation.status})`,
    });

    return NextResponse.json({ quotation });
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
      return NextResponse.json({ error: "Invalid quotation ID." }, { status: 400 });
    }
    await connectDB();
    const deleted = await Quotation.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ error: "Quotation not found." }, { status: 404 });
    }

    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "DELETE",
      entityType: "Quotation",
      entityId: id,
      details: `Deleted quotation ${deleted.reference}`,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    return handleApiError(err);
  }
}
