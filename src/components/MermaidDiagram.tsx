"use client";

import { useEffect, useId, useRef, useState } from "react";

export default function MermaidDiagram({ code }: { code: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId().replace(/:/g, "");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    if (!code?.trim()) return;

    (async () => {
      const mermaid = (await import("mermaid")).default;
      mermaid.initialize({
        startOnLoad: false,
        theme: "dark",
        themeVariables: {
          background: "#0a0a0c",
          primaryColor: "#1a1a20",
          primaryTextColor: "#f4f2ec",
          primaryBorderColor: "#e8a13a",
          lineColor: "#9c9ca4",
          secondaryColor: "#131317",
          tertiaryColor: "#131317",
          fontFamily: "var(--font-sans), ui-sans-serif, system-ui, sans-serif",
        },
        securityLevel: "strict",
      });

      try {
        const { svg } = await mermaid.render(`mermaid-${id}`, code);
        if (!cancelled && ref.current) {
          ref.current.innerHTML = svg;
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : "Gagal merender diagram.");
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [code, id]);

  if (!code?.trim()) return null;

  return (
    <div className="overflow-x-auto rounded-lg border border-line bg-ink-soft p-6">
      {error ? (
        <p className="font-mono text-sm text-red-400">Diagram error: {error}</p>
      ) : (
        <div ref={ref} className="flex min-w-fit justify-center [&_svg]:mx-auto" />
      )}
    </div>
  );
}
