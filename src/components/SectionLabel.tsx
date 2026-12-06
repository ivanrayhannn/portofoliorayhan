export default function SectionLabel({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
        {eyebrow}
      </p>
      <h2 className="text-2xl font-bold tracking-tight text-paper md:text-3xl">{title}</h2>
    </div>
  );
}
