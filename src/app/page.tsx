import Link from "next/link";
import {
  ArrowUpRight,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { getContent, getPublishedCaseStudies } from "@/lib/content";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Container from "@/components/Container";
import SectionLabel from "@/components/SectionLabel";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { profile, settings } = await getContent();
  const caseStudies = await getPublishedCaseStudies();

  return (
    <>
      <Navbar name={profile.name} />

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-line">
          <div className="pointer-events-none absolute inset-0 bg-grid-fade" aria-hidden />
          <Container className="relative flex min-h-[70vh] flex-col justify-center py-20 md:py-28">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.14em] text-accent">
              {profile.title}
            </p>
            <h1 className="max-w-3xl text-balance text-4xl font-bold leading-[1.1] tracking-tight text-paper sm:text-5xl md:text-6xl">
              {settings.heroHeadline}
            </h1>
            <p className="mt-6 max-w-xl text-balance text-base leading-relaxed text-paper-dim md:text-lg">
              {settings.heroSubheadline}
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-ink transition hover:bg-accent-soft"
              >
                Lihat Portofolio <ArrowUpRight size={16} />
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold text-paper transition hover:border-accent hover:text-accent"
              >
                Hubungi Saya
              </Link>
              {profile.resumeUrl && (
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-paper-dim transition hover:text-paper"
                >
                  <Download size={16} /> Unduh CV
                </a>
              )}
            </div>
          </Container>
        </section>

        {/* About / Summary */}
        <section id="about" className="border-b border-line py-20 md:py-24">
          <Container>
            <SectionLabel eyebrow="Tentang" title="Tentang Saya" />
            <div className="grid gap-10 md:grid-cols-3">
              <p className="text-balance text-base leading-relaxed text-paper-dim md:col-span-2 md:text-lg">
                {profile.summary}
              </p>
              <div className="space-y-3 text-sm text-paper-dim">
                <div className="flex items-center gap-3">
                  <MapPin size={16} className="shrink-0 text-accent" /> {profile.location}
                </div>
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 transition hover:text-paper"
                >
                  <Mail size={16} className="shrink-0 text-accent" /> {profile.email}
                </a>
                {profile.phone && (
                  <div className="flex items-center gap-3">
                    <Phone size={16} className="shrink-0 text-accent" /> {profile.phone}
                  </div>
                )}
                {profile.linkedin && (
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 transition hover:text-paper"
                  >
                    <ExternalLink size={16} className="shrink-0 text-accent" /> LinkedIn
                  </a>
                )}
                {profile.github && (
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 transition hover:text-paper"
                  >
                    <ExternalLink size={16} className="shrink-0 text-accent" /> GitHub
                  </a>
                )}
              </div>
            </div>

            {/* Skills */}
            <div className="mt-12 flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-line px-4 py-1.5 text-sm text-paper-dim"
                >
                  {skill}
                </span>
              ))}
            </div>
          </Container>
        </section>

        {/* Experience */}
        <section id="experience" className="border-b border-line py-20 md:py-24">
          <Container>
            <SectionLabel eyebrow="Pengalaman" title="Pengalaman Kerja" />
            <div className="space-y-12">
              {profile.experience.map((exp) => (
                <div key={exp.id} className="grid gap-2 md:grid-cols-[200px_1fr] md:gap-8">
                  <div>
                    <p className="text-sm font-semibold text-accent">
                      {exp.startDate} — {exp.endDate}
                    </p>
                    <p className="mt-0.5 text-sm text-paper-dim">{exp.location}</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-paper">{exp.role}</h3>
                    <p className="mb-3 text-sm text-paper-dim">{exp.company}</p>
                    <ul className="list-inside list-disc space-y-1.5 text-sm leading-relaxed text-paper-dim">
                      {exp.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            {profile.education.length > 0 && (
              <div className="mt-16">
                <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-paper-dim">
                  Pendidikan
                </h3>
                <div className="space-y-6">
                  {profile.education.map((edu) => (
                    <div key={edu.id} className="grid gap-1 md:grid-cols-[200px_1fr] md:gap-8">
                      <p className="text-sm text-paper-dim">{edu.period}</p>
                      <div>
                        <h4 className="font-bold text-paper">{edu.school}</h4>
                        <p className="text-sm text-paper-dim">{edu.degree}</p>
                        {edu.description && (
                          <p className="mt-1 text-sm leading-relaxed text-paper-dim">
                            {edu.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {profile.certifications.length > 0 && (
              <div className="mt-12">
                <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.14em] text-paper-dim">
                  Sertifikasi
                </h3>
                <div className="flex flex-wrap gap-3">
                  {profile.certifications.map((cert) => (
                    <div
                      key={cert.id}
                      className="rounded-lg border border-line px-4 py-2 text-sm text-paper-dim"
                    >
                      <span className="font-semibold text-paper">{cert.name}</span> —{" "}
                      {cert.issuer} ({cert.year})
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Container>
        </section>

        {/* Featured Portfolio */}
        <section className="border-b border-line py-20 md:py-24">
          <Container>
            <SectionLabel eyebrow="Portofolio" title="Studi Kasus Portofolio" />
            <div className="grid gap-6 md:grid-cols-2">
              {caseStudies.map((cs) => (
                <Link
                  key={cs.id}
                  href={`/portfolio/${cs.slug}`}
                  className="group flex flex-col rounded-2xl border border-line bg-ink-soft p-8 transition hover:border-accent"
                >
                  <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
                    {cs.category}
                  </p>
                  <h3 className="text-xl font-bold text-paper">{cs.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-paper-dim">{cs.subtitle}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {cs.tools.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-line px-3 py-1 text-xs text-paper-dim"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-paper transition group-hover:text-accent">
                    Lihat detail <ArrowUpRight size={14} />
                  </span>
                </Link>
              ))}
              {caseStudies.length === 0 && (
                <p className="text-paper-dim">Belum ada studi kasus yang dipublikasikan.</p>
              )}
            </div>
          </Container>
        </section>

        {/* Contact */}
        <section id="contact" className="py-20 md:py-24">
          <Container>
            <SectionLabel eyebrow="Kontak" title="Hubungi Saya" />
            <div className="rounded-2xl border border-line bg-ink-soft p-10 text-center md:p-16">
              <h3 className="text-2xl font-bold text-paper md:text-3xl">
                Tertarik berdiskusi soal proyek atau peluang kerja sama?
              </h3>
              <p className="mx-auto mt-4 max-w-xl text-paper-dim">
                Kirim email langsung, saya akan merespon secepatnya.
              </p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3 text-sm font-semibold text-ink transition hover:bg-accent-soft"
              >
                <Mail size={16} /> {profile.email}
              </a>
            </div>
          </Container>
        </section>
      </main>

      <Footer name={profile.name} />
    </>
  );
}
