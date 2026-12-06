import { NextRequest, NextResponse } from "next/server";
import { getContent, saveContent } from "@/lib/content";
import type { SiteSettings } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getContent();
  return NextResponse.json(data.settings);
}

export async function PUT(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as SiteSettings | null;
  if (!body || typeof body.siteTitle !== "string") {
    return NextResponse.json({ error: "Invalid settings payload" }, { status: 400 });
  }

  const data = await getContent();
  data.settings = body;
  await saveContent(data);
  return NextResponse.json(data.settings);
}
