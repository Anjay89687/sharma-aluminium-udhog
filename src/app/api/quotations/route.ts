import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { handleApiError, isValidObjectId } from "@/lib/api-helpers";
import { quotationCreateSchema } from "@/lib/validators";
import { escapeRegex, generateQuotationReference } from "@/lib/utils";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { Quotation } from "@/models/Quotation";
import { WebsiteSettings } from "@/models/WebsiteSettings";

export async function GET(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search")?.trim() || "";
    const status = searchParams.get("status")?.trim() || "";
    const page = Math.max(1, Number(searchParams.get("page") || 1) || 1);
    const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") || 20) || 20));

    const filter: Record<string, unknown> = {};
    if (status && status !== "all") filter.status = status;
    if (search) {
      const rx = new RegExp(escapeRegex(search), "i");
      filter.$or = [
        { reference: rx },
        { fullName: rx },
        { phone: rx },
        { projectLocation: rx },
        { serviceCategory: rx },
      ];
    }

    const [quotations, total] = await Promise.all([
      Quotation.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Quotation.countDocuments(filter),
    ]);

    return NextResponse.json({
      quotations,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    const limit = checkRateLimit(`quote:${ip}`, 10, 15 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: `Too many requests. Please wait ${limit.resetInSeconds}s.` },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = quotationCreateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please check all required fields." },
        { status: 400 }
      );
    }

    await connectDB();

    let reference = generateQuotationReference();
    while (await Quotation.exists({ reference })) {
      reference = generateQuotationReference();
    }

    const settings = await WebsiteSettings.findOne({ singletonKey: "primary" })
      .select("quotationTerms")
      .lean();

    const productId =
      parsed.data.productId && isValidObjectId(parsed.data.productId)
        ? parsed.data.productId
        : undefined;

    const dims =
      parsed.data.width && parsed.data.height
        ? `${parsed.data.width} x ${parsed.data.height} ${parsed.data.unit}`
        : "Custom";

    const created = await Quotation.create({
      reference,
      fullName: parsed.data.fullName,
      phone: parsed.data.phone,
      email: parsed.data.email || "",
      projectLocation: parsed.data.projectLocation,
      serviceCategory: parsed.data.serviceCategory,
      productName: parsed.data.productName || "",
      productId,
      width: parsed.data.width,
      height: parsed.data.height,
      quantity: parsed.data.quantity,
      unit: parsed.data.unit,
      description: parsed.data.description || "",
      referenceImageUrl: parsed.data.referenceImageUrl || "",
      referenceImagePublicId: parsed.data.referenceImagePublicId || "",
      preferredContact: parsed.data.preferredContact,
      status: "New",
      terms: settings?.quotationTerms || "",
      lineItems: [
        {
          description: parsed.data.productName
            ? `${parsed.data.serviceCategory} - ${parsed.data.productName}`
            : parsed.data.serviceCategory,
          dimensions: dims,
          quantity: parsed.data.quantity,
          unitPrice: 0,
        },
      ],
      history: [
        {
          status: "New",
          note: "Quotation request submitted by customer.",
          updatedBy: "Customer",
          updatedAt: new Date(),
        },
      ],
    });

    return NextResponse.json(
      {
        quotation: {
          reference: created.reference,
          fullName: created.fullName,
          serviceCategory: created.serviceCategory,
          createdAt: created.createdAt,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    return handleApiError(err);
  }
}
