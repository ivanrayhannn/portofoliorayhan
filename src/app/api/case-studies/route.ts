import { NextRequest, NextResponse } from "next/server";
import { getContent, saveContent, slugify } from "@/lib/content";
import type { CaseStudy } from "@/lib/types";

export async function GET() {
  const data = await getContent();
  return NextResponse.json(data.caseStudies);
}

const emptySection = { description: "", mermaid: "" };

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => null)) as Partial<CaseStudy> | null;
  if (!body || typeof body.title !== "string" || !body.title.trim()) {
    return NextResponse.json({ error: "Judul studi kasus wajib diisi." }, { status: 400 });
  }

  const data = await getContent();
  const baseSlug = slugify(body.slug || body.title);
  let slug = baseSlug;
  let n = 1;
  while (data.caseStudies.some((c) => c.slug === slug)) {
    slug = `${baseSlug}-${++n}`;
  }

  const newCaseStudy: CaseStudy = {
    id: crypto.randomUUID(),
    slug,
    title: body.title,
    subtitle: body.subtitle ?? "",
    category: body.category ?? "Enterprise System",
    role: body.role ?? "",
    duration: body.duration ?? "",
    tools: Array.isArray(body.tools) ? body.tools : [],
    order:
      typeof body.order === "number"
        ? body.order
        : data.caseStudies.length
        ? Math.max(...data.caseStudies.map((c) => c.order)) + 1
        : 1,
    published: body.published ?? false,
    overview: body.overview ?? "",
    businessProcessFlow: body.businessProcessFlow ?? { ...emptySection },
    erd: body.erd ?? { ...emptySection },
    technicalDocumentation: body.technicalDocumentation ?? "",
    userTesting: body.userTesting ?? "",
    developmentProcess: body.developmentProcess ?? "",
  };

  data.caseStudies.push(newCaseStudy);
  await saveContent(data);
  return NextResponse.json(newCaseStudy, { status: 201 });
}
