import { getContent } from "@/lib/content";
import SettingsForm from "@/components/admin/SettingsForm";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const { settings } = await getContent();

  return (
    <div>
      <h1 className="mb-8 text-2xl font-semibold text-paper">Pengaturan Situs</h1>
      <SettingsForm initial={settings} />
    </div>
  );
}
