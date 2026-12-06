"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { CaseStudy } from "@/lib/types";
import { Field, TextInput, MarkdownField, MermaidField } from "./FormFields";

const emptyCaseStudy: Omit<CaseStudy, "id"> = {
  slug: "",
  title: "",
  subtitle: "",
  category: "Enterprise System",
  role: "",
  duration: "",
  tools: [],
  order: 1,
  published: false,
  overview: "",
  businessProcessFlow: { description: "", mermaid: "" },
  erd: { description: "", mermaid: "" },
  technicalDocumentation: "",
  userTesting: "",
  developmentProcess: "",
};

export default function CaseStudyForm({ initial }: { initial?: CaseStudy }) {
  const router = useRouter();
  const [form, setForm] = useState<Omit<CaseStudy, "id"> & { id?: string }>(
    initial ?? emptyCaseStudy
  );
  const [toolsText, setToolsText] = useState((initial?.tools ?? []).join(", "));
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<number | null>(null);

  const isEdit = Boolean(initial);

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const payload = {
        ...form,
        tools: toolsText
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
      };
      const res = await fetch(
        isEdit ? `/api/case-studies/${initial!.id}` : "/api/case-studies",
        {
          method: isEdit ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Gagal menyimpan.");
        return;
      }
      if (!isEdit) {
        router.replace(`/admin/portfolio/${data.id}`);
      } else {
        setSavedAt(Date.now());
      }
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  async function onDelete() {
    if (!initial) return;
    if (!confirm(`Hapus studi kasus "${initial.title}"? Tindakan ini tidak bisa dibatalkan.`)) {
      return;
    }
    setDeleting(true);
    try {
      const res = await fetch(`/api/case-studies/${initial.id}`, { method: "DELETE" });
      if (res.ok) {
        router.replace("/admin/portfolio");
        router.refresh();
      }
    } finally {
      setDeleting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-10 pb-20">
      <section className="space-y-4">
        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Informasi Umum</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Judul">
            <TextInput
              required
              value={form.title}
              onChange={(e) => set("title", e.target.value)}
            />
          </Field>
          <Field label="Slug URL (opsional, otomatis dari judul)">
            <TextInput value={form.slug} onChange={(e) => set("slug", e.target.value)} />
          </Field>
        </div>
        <Field label="Subjudul">
          <TextInput value={form.subtitle} onChange={(e) => set("subtitle", e.target.value)} />
        </Field>
        <div className="grid gap-4 md:grid-cols-3">
          <Field label="Kategori">
            <TextInput value={form.category} onChange={(e) => set("category", e.target.value)} />
          </Field>
          <Field label="Peran">
            <TextInput value={form.role} onChange={(e) => set("role", e.target.value)} />
          </Field>
          <Field label="Durasi">
            <TextInput value={form.duration} onChange={(e) => set("duration", e.target.value)} />
          </Field>
        </div>
        <Field label="Tools & Stack (pisahkan dengan koma)">
          <TextInput value={toolsText} onChange={(e) => setToolsText(e.target.value)} />
        </Field>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Urutan tampil">
            <TextInput
              type="number"
              value={form.order}
              onChange={(e) => set("order", Number(e.target.value))}
            />
          </Field>
          <label className="flex items-center gap-2 self-end pb-2 text-sm text-paper-dim">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => set("published", e.target.checked)}
              className="h-4 w-4 accent-[#e8a13a]"
            />
            Publikasikan ke situs
          </label>
        </div>
      </section>

      <section>
        <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent">Overview</h3>
        <MarkdownField
          label="Overview"
          value={form.overview}
          onChange={(v) => set("overview", v)}
          rows={8}
        />
      </section>

      <section>
        <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent">Business Process Flow</h3>
        <MermaidField
          label="Business Process Flow"
          description={form.businessProcessFlow.description}
          mermaid={form.businessProcessFlow.mermaid}
          onDescriptionChange={(v) =>
            set("businessProcessFlow", { ...form.businessProcessFlow, description: v })
          }
          onMermaidChange={(v) =>
            set("businessProcessFlow", { ...form.businessProcessFlow, mermaid: v })
          }
        />
      </section>

      <section>
        <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          Entity Relationship Diagram (ERD)
        </h3>
        <MermaidField
          label="ERD"
          description={form.erd.description}
          mermaid={form.erd.mermaid}
          onDescriptionChange={(v) => set("erd", { ...form.erd, description: v })}
          onMermaidChange={(v) => set("erd", { ...form.erd, mermaid: v })}
        />
      </section>

      <section>
        <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent">Technical Documentation</h3>
        <MarkdownField
          label="Technical Documentation"
          value={form.technicalDocumentation}
          onChange={(v) => set("technicalDocumentation", v)}
          rows={10}
        />
      </section>

      <section>
        <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent">User Testing</h3>
        <MarkdownField
          label="User Testing"
          value={form.userTesting}
          onChange={(v) => set("userTesting", v)}
          rows={10}
        />
      </section>

      <section>
        <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-accent">Proses Pembuatan</h3>
        <MarkdownField
          label="Development Process"
          value={form.developmentProcess}
          onChange={(v) => set("developmentProcess", v)}
          rows={10}
        />
      </section>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="sticky bottom-0 flex items-center gap-4 border-t border-line bg-ink/95 py-4 backdrop-blur">
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-ink transition hover:bg-accent-soft disabled:opacity-60"
        >
          {saving ? "Menyimpan..." : isEdit ? "Simpan Perubahan" : "Buat Studi Kasus"}
        </button>
        {savedAt && <span className="text-sm text-paper-dim">Tersimpan.</span>}
        {isEdit && (
          <button
            type="button"
            onClick={onDelete}
            disabled={deleting}
            className="ml-auto rounded-lg border border-red-900 px-4 py-2.5 text-sm font-semibold text-red-400 transition hover:bg-red-950 disabled:opacity-60"
          >
            {deleting ? "Menghapus..." : "Hapus"}
          </button>
        )}
      </div>
    </form>
  );
}
