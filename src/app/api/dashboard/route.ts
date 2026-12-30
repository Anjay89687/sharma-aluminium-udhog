import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { handleApiError } from "@/lib/api-helpers";
import { Product } from "@/models/Product";
import { Project } from "@/models/Project";
import { Inquiry } from "@/models/Inquiry";
import { Quotation } from "@/models/Quotation";
import { ActivityLog } from "@/models/ActivityLog";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    await connectDB();

    const [
      totalProducts,
      activeProducts,
      totalProjects,
      totalInquiries,
      newInquiries,
      totalQuotations,
      pendingQuotations,
      approvedQuotations,
      recentQuotations,
      recentInquiries,
      recentActivity,
    ] = await Promise.all([
      Product.countDocuments(),
      Product.countDocuments({ published: true }),
      Project.countDocuments(),
      Inquiry.countDocuments(),
      Inquiry.countDocuments({ status: "New" }),
      Quotation.countDocuments(),
      Quotation.countDocuments({
        status: {
          $in: ["New", "Under Review", "Site Measurement Required", "Quotation Prepared", "Sent to Customer"],
        },
      }),
      Quotation.countDocuments({ status: { $in: ["Approved", "Completed"] } }),
      Quotation.find().sort({ createdAt: -1 }).limit(6).lean(),
      Inquiry.find().sort({ createdAt: -1 }).limit(6).lean(),
      ActivityLog.find().sort({ createdAt: -1 }).limit(10).lean(),
    ]);

    return NextResponse.json({
      stats: {
        totalProducts,
        activeProducts,
        totalProjects,
        totalInquiries,
        newInquiries,
        totalQuotations,
        pendingQuotations,
        approvedQuotations,
      },
      recentQuotations,
      recentInquiries,
      recentActivity,
    });
  } catch (err) {
    return handleApiError(err);
  }
}
