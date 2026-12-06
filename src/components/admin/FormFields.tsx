"use client";

import { useState } from "react";
import Markdown from "@/components/Markdown";
import MermaidDiagram from "@/components/MermaidDiagram";

export function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm text-paper-dim">{label}</label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-line bg-ink px-3 py-2 text-sm text-paper outline-none focus:border-accent";

export function TextInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${inputClass} ${props.className ?? ""}`} />;
}

export function TextArea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${inputClass} ${props.className ?? ""}`} />;
}

export function MarkdownField({
  label,
  value,
  onChange,
  rows = 8,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  const [preview, setPreview] = useState(false);

  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label className="text-sm text-paper-dim">{label} (Markdown)</label>
        <button
          type="button"
          onClick={() => setPreview((v) => !v)}
          className="text-xs text-accent hover:underline"
        >
          {preview ? "Edit" : "Preview"}
        </button>
      </div>
      {preview ? (
        <div className="rounded-lg border border-line bg-ink-soft p-4">
          <Markdown content={value} />
        </div>
      ) : (
        <TextArea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows}
          className="font-mono text-xs leading-relaxed"
        />
      )}
    </div>
  );
}

export function MermaidField({
  label,
  description,
  mermaid,
  onDescriptionChange,
  onMermaidChange,
}: {
  label: string;
  description: string;
  mermaid: string;
  onDescriptionChange: (v: string) => void;
  onMermaidChange: (v: string) => void;
}) {
  const [preview, setPreview] = useState(false);

  return (
    <div className="space-y-3 rounded-xl border border-line p-4">
      <h4 className="font-semibold text-paper">{label}</h4>
      <Field label="Deskripsi (Markdown)">
        <TextArea
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          rows={4}
        />
      </Field>
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label className="text-sm text-paper-dim">Diagram (kode Mermaid)</label>
          <button
            type="button"
            onClick={() => setPreview((v) => !v)}
            className="text-xs text-accent hover:underline"
          >
            {preview ? "Edit kode" : "Preview diagram"}
          </button>
        </div>
        {preview ? (
          <MermaidDiagram code={mermaid} />
        ) : (
          <TextArea
            value={mermaid}
            onChange={(e) => onMermaidChange(e.target.value)}
            rows={12}
            className="font-mono text-xs leading-relaxed"
          />
        )}
      </div>
    </div>
  );
}
