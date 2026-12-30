import { NextResponse } from "next/server";
import { getSessionFromCookies } from "@/lib/auth";
import {
  isCloudinaryConfigured,
  uploadImageToCloudinary,
  validateImageFile,
} from "@/lib/cloudinary";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const session = await getSessionFromCookies();
    const formData = await request.formData();
    const folder = String(formData.get("folder") || "general");
    const file = formData.get("file");

    // Public users may only upload reference images for quotation requests
    if (!session && folder !== "quotations") {
      return NextResponse.json(
        { error: "Authentication required for this upload folder." },
        { status: 401 }
      );
    }

    const ip = getClientIp(request);
    const limit = checkRateLimit(
      `upload:${session ? session.sub : ip}`,
      session ? 60 : 8,
      10 * 60 * 1000
    );
    if (!limit.allowed) {
      return NextResponse.json(
        { error: `Upload limit reached. Try again in ${limit.resetInSeconds}s.` },
        { status: 429 }
      );
    }

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    const validationError = validateImageFile(file);
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    if (!isCloudinaryConfigured()) {
      return NextResponse.json(
        {
          error:
            "Cloudinary is not configured. Add CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET to environment variables.",
        },
        { status: 503 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);
    const uploaded = await uploadImageToCloudinary(buffer, folder);
    return NextResponse.json(uploaded, { status: 201 });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json(
      { error: "Image upload failed. Please try again." },
      { status: 500 }
    );
  }
}
