import { notFound } from "next/navigation";
import { getCaseStudyById } from "@/lib/content";
import CaseStudyForm from "@/components/admin/CaseStudyForm";

export default async function EditCaseStudyPage({ params }: { params: { id: string } }) {
  const caseStudy = await getCaseStudyById(params.id);
  if (!caseStudy) notFound();

  return (
    <div>
      <h1 className="mb-8 text-2xl font-semibold text-paper">{caseStudy.title}</h1>
      <CaseStudyForm initial={caseStudy} />
    </div>
  );
}
