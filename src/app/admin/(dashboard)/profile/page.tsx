import { getContent } from "@/lib/content";
import ProfileForm from "@/components/admin/ProfileForm";

export const dynamic = "force-dynamic";

export default async function AdminProfilePage() {
  const { profile } = await getContent();

  return (
    <div>
      <h1 className="mb-8 text-2xl font-semibold text-paper">Profil & Resume</h1>
      <ProfileForm initial={profile} />
    </div>
  );
}
