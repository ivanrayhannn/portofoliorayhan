import Link from "next/link";
import { Plus } from "lucide-react";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export default async function AdminPortfolioListPage() {
  const { caseStudies } = await getContent();
  const sorted = [...caseStudies].sort((a, b) => a.order - b.order);

  return (
    <div>
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-paper">Portofolio / Studi Kasus</h1>
        <Link
          href="/admin/portfolio/new"
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-ink transition hover:bg-accent-soft"
        >
          <Plus size={16} /> Studi Kasus Baru
        </Link>
      </div>

      <div className="space-y-3">
        {sorted.map((cs) => (
          <Link
            key={cs.id}
            href={`/admin/portfolio/${cs.id}`}
            className="flex items-center justify-between rounded-xl border border-line bg-ink-soft p-5 transition hover:border-accent"
          >
            <div>
              <p className="font-semibold text-paper">{cs.title}</p>
              <p className="text-sm text-paper-dim">/{cs.slug}</p>
            </div>
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                cs.published
                  ? "bg-emerald-950 text-emerald-400"
                  : "bg-ink text-paper-dim"
              }`}
            >
              {cs.published ? "Published" : "Draft"}
            </span>
          </Link>
        ))}

        {sorted.length === 0 && (
          <p className="text-paper-dim">Belum ada studi kasus. Buat yang pertama.</p>
        )}
      </div>
    </div>
  );
}
