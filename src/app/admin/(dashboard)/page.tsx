import Link from "next/link";
import { User, Settings, Briefcase } from "lucide-react";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const { caseStudies, profile } = await getContent();
  const published = caseStudies.filter((c) => c.published).length;

  const cards = [
    {
      href: "/admin/profile",
      icon: User,
      title: "Profil & Resume",
      desc: "Ubah ringkasan, pengalaman kerja, pendidikan, dan skill.",
    },
    {
      href: "/admin/settings",
      icon: Settings,
      title: "Pengaturan Situs",
      desc: "Ubah judul situs dan headline halaman utama.",
    },
    {
      href: "/admin/portfolio",
      icon: Briefcase,
      title: "Portofolio",
      desc: `${caseStudies.length} studi kasus (${published} dipublikasikan).`,
    },
  ];

  return (
    <div>
      <h1 className="mb-2 text-2xl font-semibold text-paper">Halo, {profile.name}</h1>
      <p className="mb-8 text-paper-dim">
        Kelola seluruh konten situs portofolio Anda di sini.
      </p>

      <div className="grid gap-4 md:grid-cols-3">
        {cards.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="rounded-xl border border-line bg-ink-soft p-6 transition hover:border-accent"
          >
            <c.icon size={20} className="mb-4 text-accent" />
            <h3 className="font-semibold text-paper">{c.title}</h3>
            <p className="mt-2 text-sm text-paper-dim">{c.desc}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
