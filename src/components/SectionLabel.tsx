export default function SectionLabel({ index, title }: { index: string; title: string }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span className="font-mono text-sm text-accent">{index}</span>
      <span className="h-px flex-1 bg-line" />
      <h2 className="text-xl font-semibold tracking-tight text-paper md:text-2xl">{title}</h2>
    </div>
  );
}
