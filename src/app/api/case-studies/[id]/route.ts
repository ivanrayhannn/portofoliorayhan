import { NextRequest, NextResponse } from "next/server";
import { getContent, saveContent, slugify } from "@/lib/content";
import type { CaseStudy } from "@/lib/types";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const data = await getContent();
  const caseStudy = data.caseStudies.find((c) => c.id === params.id);
  if (!caseStudy) {
    return NextResponse.json({ error: "Studi kasus tidak ditemukan." }, { status: 404 });
  }
  return NextResponse.json(caseStudy);
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const body = (await req.json().catch(() => null)) as Partial<CaseStudy> | null;
  if (!body || typeof body.title !== "string" || !body.title.trim()) {
    return NextResponse.json({ error: "Judul studi kasus wajib diisi." }, { status: 400 });
  }

  const data = await getContent();
  const index = data.caseStudies.findIndex((c) => c.id === params.id);
  if (index === -1) {
    return NextResponse.json({ error: "Studi kasus tidak ditemukan." }, { status: 404 });
  }

  const existing = data.caseStudies[index];
  let slug = existing.slug;
  if (body.slug && slugify(body.slug) !== existing.slug) {
    const baseSlug = slugify(body.slug);
    slug = baseSlug;
    let n = 1;
    while (data.caseStudies.some((c) => c.slug === slug && c.id !== params.id)) {
      slug = `${baseSlug}-${++n}`;
    }
  }

  const updated: CaseStudy = {
    ...existing,
    ...body,
    id: existing.id,
    slug,
    tools: Array.isArray(body.tools) ? body.tools : existing.tools,
    businessProcessFlow: body.businessProcessFlow ?? existing.businessProcessFlow,
    erd: body.erd ?? existing.erd,
  };

  data.caseStudies[index] = updated;
  await saveContent(data);
  return NextResponse.json(updated);
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const data = await getContent();
  const index = data.caseStudies.findIndex((c) => c.id === params.id);
  if (index === -1) {
    return NextResponse.json({ error: "Studi kasus tidak ditemukan." }, { status: 404 });
  }
  data.caseStudies.splice(index, 1);
  await saveContent(data);
  return NextResponse.json({ ok: true });
}
