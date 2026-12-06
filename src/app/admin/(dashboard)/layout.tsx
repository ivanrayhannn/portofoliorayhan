import Link from "next/link";
import { LayoutDashboard, User, Settings, Briefcase, ExternalLink } from "lucide-react";
import LogoutButton from "@/components/admin/LogoutButton";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/profile", label: "Profil & Resume", icon: User },
  { href: "/admin/settings", label: "Pengaturan Situs", icon: Settings },
  { href: "/admin/portfolio", label: "Portofolio", icon: Briefcase },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-ink text-paper">
      <aside className="hidden w-64 shrink-0 border-r border-line p-6 md:block">
        <p className="mb-8 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          Admin Panel
        </p>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-paper-dim transition hover:bg-ink-soft hover:text-paper"
            >
              <item.icon size={16} />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-10 space-y-1 border-t border-line pt-6">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-paper-dim transition hover:bg-ink-soft hover:text-paper"
          >
            <ExternalLink size={16} />
            Lihat Situs
          </a>
          <LogoutButton />
        </div>
      </aside>

      <main className="flex-1 p-6 md:p-10">
        <div className="mx-auto max-w-4xl">{children}</div>
      </main>
    </div>
  );
}
