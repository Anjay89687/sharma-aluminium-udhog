import { NextResponse } from "next/server";
import { getSessionFromCookies, requireAdminApi } from "@/lib/auth";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import { handleApiError } from "@/lib/api-helpers";
import { testimonialSchema } from "@/lib/validators";
import { Testimonial } from "@/models/Testimonial";
import { logActivity } from "@/lib/activity";

export async function GET(request: Request) {
  if (!isDatabaseConfigured()) return NextResponse.json({ testimonials: [] });
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const includeAll = searchParams.get("all") === "true" && (await getSessionFromCookies());
    const testimonials = await Testimonial.find(includeAll ? {} : { approved: true })
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return NextResponse.json({ testimonials });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json().catch(() => null);
    const parsed = testimonialSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid testimonial data." },
        { status: 400 }
      );
    }

    await connectDB();
    const created = await Testimonial.create(parsed.data);

    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "CREATE",
      entityType: "Testimonial",
      entityId: created._id.toString(),
      details: `Added testimonial from ${created.customerName}`,
    });

    return NextResponse.json({ testimonial: created }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
