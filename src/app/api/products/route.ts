import { NextResponse } from "next/server";
import { getSessionFromCookies, requireAdminApi } from "@/lib/auth";
import { connectDB, isDatabaseConfigured } from "@/lib/db";
import { handleApiError, isValidObjectId } from "@/lib/api-helpers";
import { productSchema } from "@/lib/validators";
import { escapeRegex, slugify } from "@/lib/utils";
import { Product } from "@/models/Product";
import { Category } from "@/models/Category";
import { logActivity } from "@/lib/activity";

export async function GET(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ products: [], total: 0, page: 1, totalPages: 0 });
  }
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const search = searchParams.get("search")?.trim() || "";
    const categoryParam = searchParams.get("category")?.trim() || "";
    const sort = searchParams.get("sort") || "newest";
    const featured = searchParams.get("featured") === "true";
    const includeUnpublished = searchParams.get("all") === "true";
    const page = Math.max(1, Number(searchParams.get("page") || 1) || 1);
    const limit = Math.min(50, Math.max(1, Number(searchParams.get("limit") || 12) || 12));

    const filter: Record<string, unknown> = {};
    const session = includeUnpublished ? await getSessionFromCookies() : null;
    if (!session) filter.published = true;
    if (featured) filter.featured = true;

    if (search) {
      const rx = new RegExp(escapeRegex(search), "i");
      filter.$or = [{ name: rx }, { nameNe: rx }, { shortDescription: rx }, { materials: rx }];
    }

    if (categoryParam && categoryParam !== "all") {
      if (isValidObjectId(categoryParam)) {
        filter.category = categoryParam;
      } else {
        const cat = await Category.findOne({ slug: categoryParam }).select("_id").lean();
        if (cat) filter.category = cat._id;
        else return NextResponse.json({ products: [], total: 0, page, totalPages: 0 });
      }
    }

    const sortMap: Record<string, Record<string, 1 | -1>> = {
      newest: { createdAt: -1 },
      "name-asc": { name: 1 },
      "name-desc": { name: -1 },
      featured: { featured: -1, createdAt: -1 },
    };
    const sortObj = sortMap[sort] || sortMap.newest;

    const [products, total] = await Promise.all([
      Product.find(filter)
        .populate("category", "name nameNe slug")
        .sort(sortObj)
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Product.countDocuments(filter),
    ]);

    return NextResponse.json({
      products,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;

  try {
    const body = await request.json().catch(() => null);
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid product data." },
        { status: 400 }
      );
    }

    if (!isValidObjectId(parsed.data.category)) {
      return NextResponse.json({ error: "Invalid category ID." }, { status: 400 });
    }

    await connectDB();
    const catExists = await Category.exists({ _id: parsed.data.category });
    if (!catExists) {
      return NextResponse.json({ error: "Selected category does not exist." }, { status: 400 });
    }

    const baseSlug = slugify(parsed.data.slug || parsed.data.name);
    if (!baseSlug) {
      return NextResponse.json({ error: "Invalid product slug." }, { status: 400 });
    }

    let slug = baseSlug;
    let suffix = 2;
    while (await Product.exists({ slug })) {
      slug = `${baseSlug}-${suffix++}`;
    }

    const created = await Product.create({ ...parsed.data, slug });
    const populated = await Product.findById(created._id)
      .populate("category", "name nameNe slug")
      .lean();

    await logActivity({
      actorId: auth.session.sub,
      actorName: auth.session.name,
      action: "CREATE",
      entityType: "Product",
      entityId: created._id.toString(),
      details: `Created product: ${created.name}`,
    });

    return NextResponse.json({ product: populated }, { status: 201 });
  } catch (err) {
    return handleApiError(err);
  }
}
