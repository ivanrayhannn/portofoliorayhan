import { promises as fs } from "fs";
import path from "path";
import type { ContentData, CaseStudy } from "./types";

const DATA_PATH = path.join(process.cwd(), "data", "content.json");

let cache: ContentData | null = null;

export async function getContent(): Promise<ContentData> {
  if (cache) return cache;
  const raw = await fs.readFile(DATA_PATH, "utf-8");
  cache = JSON.parse(raw) as ContentData;
  return cache;
}

export async function saveContent(data: ContentData): Promise<void> {
  cache = data;
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2) + "\n", "utf-8");
}

export async function getPublishedCaseStudies(): Promise<CaseStudy[]> {
  const data = await getContent();
  return [...data.caseStudies]
    .filter((c) => c.published)
    .sort((a, b) => a.order - b.order);
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | undefined> {
  const data = await getContent();
  return data.caseStudies.find((c) => c.slug === slug);
}

export async function getCaseStudyById(id: string): Promise<CaseStudy | undefined> {
  const data = await getContent();
  return data.caseStudies.find((c) => c.id === id);
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
