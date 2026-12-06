import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getContent, getPublishedCaseStudies } from "@/lib/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";

export const metadata = {
  title: "Portofolio — Studi Kasus",
};

export const dynamic = "force-dynamic";

export default async function PortfolioPage() {
  const { profile } = await getContent();
  const caseStudies = await getPublishedCaseStudies();

  return (
    <>
      <Navbar name={profile.name} />
      <main>
        <section className="relative overflow-hidden border-b border-line py-20">
          <div className="pointer-events-none absolute inset-0 bg-grid-fade" aria-hidden />
          <Container className="relative">
            <p className="mb-4 font-mono text-sm text-accent">Portofolio</p>
            <h1 className="max-w-2xl text-balance text-3xl font-semibold tracking-tight text-paper md:text-5xl">
              Studi Kasus Pengembangan Sistem
            </h1>
            <p className="mt-4 max-w-2xl text-paper-dim">
              Rincian proses pembuatan sistem enterprise — mulai dari analisis proses bisnis,
              perancangan data (ERD), dokumentasi teknis, hingga pengujian bersama pengguna.
            </p>
          </Container>
        </section>

        <section className="py-20">
          <Container className="space-y-6">
            {caseStudies.map((cs) => (
              <Link
                key={cs.id}
                href={`/portfolio/${cs.slug}`}
                className="group grid gap-6 rounded-2xl border border-line bg-ink-soft p-8 transition hover:border-accent md:grid-cols-[1fr_auto] md:items-center"
              >
                <div>
                  <p className="mb-2 font-mono text-xs uppercase tracking-wider text-accent">
                    {cs.category} · {cs.duration}
                  </p>
                  <h2 className="text-2xl font-semibold text-paper">{cs.title}</h2>
                  <p className="mt-3 max-w-2xl text-paper-dim">{cs.subtitle}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {cs.tools.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-line px-3 py-1 text-xs text-paper-dim"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 whitespace-nowrap text-sm font-semibold text-paper group-hover:text-accent">
                  Lihat studi kasus <ArrowUpRight size={16} />
                </span>
              </Link>
            ))}

            {caseStudies.length === 0 && (
              <p className="text-paper-dim">Belum ada studi kasus yang dipublikasikan.</p>
            )}
          </Container>
        </section>
      </main>
      <Footer name={profile.name} />
    </>
  );
}
