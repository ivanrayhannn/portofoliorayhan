import { NextRequest, NextResponse } from "next/server";
import { getContent, saveContent } from "@/lib/content";
import type { Profile } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function GET() {
  const data = await getContent();
  return NextResponse.json(data.profile);
}

export async function PUT(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as Profile | null;
  if (!body || typeof body.name !== "string") {
    return NextResponse.json({ error: "Invalid profile payload" }, { status: 400 });
  }

  const data = await getContent();
  data.profile = body;
  await saveContent(data);
  return NextResponse.json(data.profile);
}
