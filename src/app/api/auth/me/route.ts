import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/auth";

export async function GET() {
  const auth = await requireAdminApi();
  if (!auth.ok) return auth.response;
  return NextResponse.json({
    user: {
      id: auth.session.sub,
      name: auth.session.name,
      email: auth.session.email,
      role: auth.session.role,
    },
  });
}
