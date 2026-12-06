import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getContent, getCaseStudyBySlug } from "@/lib/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import Markdown from "@/components/Markdown";
import MermaidDiagram from "@/components/MermaidDiagram";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const cs = await getCaseStudyBySlug(params.slug);
  return { title: cs ? `${cs.title} — Studi Kasus` : "Studi Kasus" };
}

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "business-process", label: "Business Process Flow" },
  { id: "erd", label: "ERD" },
  { id: "technical", label: "Technical Documentation" },
  { id: "testing", label: "User Testing" },
  { id: "process", label: "Proses Pembuatan" },
];

export default async function CaseStudyPage({ params }: { params: { slug: string } }) {
  const { profile } = await getContent();
  const cs = await getCaseStudyBySlug(params.slug);

  if (!cs || !cs.published) notFound();

  return (
    <>
      <Navbar name={profile.name} />
      <main>
        <section className="relative overflow-hidden border-b border-line py-16">
          <div className="pointer-events-none absolute inset-0 bg-grid-fade" aria-hidden />
          <Container className="relative">
            <Link
              href="/portfolio"
              className="mb-6 inline-flex items-center gap-2 text-sm text-paper-dim hover:text-paper"
            >
              <ArrowLeft size={14} /> Semua studi kasus
            </Link>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-accent">
              {cs.category}
            </p>
            <h1 className="max-w-3xl text-balance text-3xl font-bold tracking-tight text-paper md:text-5xl">
              {cs.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper-dim">
              {cs.subtitle}
            </p>

            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8 text-sm md:grid-cols-4">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-paper-dim/70">
                  Peran
                </dt>
                <dd className="mt-1.5 font-medium text-paper">{cs.role}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-paper-dim/70">
                  Durasi
                </dt>
                <dd className="mt-1.5 font-medium text-paper">{cs.duration}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-wide text-paper-dim/70">
                  Tools & Stack
                </dt>
                <dd className="mt-1.5 font-medium text-paper">{cs.tools.join(", ")}</dd>
              </div>
            </dl>
          </Container>
        </section>

        <section className="sticky top-16 z-40 border-b border-line bg-ink/95 backdrop-blur">
          <Container>
            <nav className="flex gap-6 overflow-x-auto py-4 text-sm font-medium">
              {tabs.map((t) => (
                <a
                  key={t.id}
                  href={`#${t.id}`}
                  className="whitespace-nowrap text-paper-dim transition hover:text-accent"
                >
                  {t.label}
                </a>
              ))}
            </nav>
          </Container>
        </section>

        <Container className="max-w-4xl py-16">
          <article id="overview" className="scroll-mt-32 pb-16">
            <h2 className="mb-6 text-2xl font-bold text-paper">Overview</h2>
            <Markdown content={cs.overview} />
          </article>

          <article id="business-process" className="scroll-mt-32 border-t border-line py-16">
            <h2 className="mb-6 text-2xl font-bold text-paper">Business Process Flow</h2>
            <Markdown content={cs.businessProcessFlow.description} />
            <div className="mt-6">
              <MermaidDiagram code={cs.businessProcessFlow.mermaid} />
            </div>
          </article>

          <article id="erd" className="scroll-mt-32 border-t border-line py-16">
            <h2 className="mb-6 text-2xl font-bold text-paper">
              Entity Relationship Diagram (ERD)
            </h2>
            <Markdown content={cs.erd.description} />
            <div className="mt-6">
              <MermaidDiagram code={cs.erd.mermaid} />
            </div>
          </article>

          <article id="technical" className="scroll-mt-32 border-t border-line py-16">
            <h2 className="mb-6 text-2xl font-bold text-paper">Technical Documentation</h2>
            <Markdown content={cs.technicalDocumentation} />
          </article>

          <article id="testing" className="scroll-mt-32 border-t border-line py-16">
            <h2 className="mb-6 text-2xl font-bold text-paper">User Testing</h2>
            <Markdown content={cs.userTesting} />
          </article>

          <article id="process" className="scroll-mt-32 border-t border-line py-16">
            <h2 className="mb-6 text-2xl font-bold text-paper">Proses Pembuatan</h2>
            <Markdown content={cs.developmentProcess} />
          </article>
        </Container>
      </main>
      <Footer name={profile.name} />
    </>
  );
}
