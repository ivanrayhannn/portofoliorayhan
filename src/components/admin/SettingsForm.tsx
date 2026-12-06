"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { SiteSettings } from "@/lib/types";
import { Field, TextInput, TextArea } from "./FormFields";

export default function SettingsForm({ initial }: { initial: SiteSettings }) {
  const router = useRouter();
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Gagal menyimpan.");
        return;
      }
      setSavedAt(Date.now());
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="max-w-2xl space-y-6">
      <Field label="Judul Situs (tab browser)">
        <TextInput
          value={form.siteTitle}
          onChange={(e) => setForm({ ...form, siteTitle: e.target.value })}
        />
      </Field>
      <Field label="Headline Hero">
        <TextInput
          value={form.heroHeadline}
          onChange={(e) => setForm({ ...form, heroHeadline: e.target.value })}
        />
      </Field>
      <Field label="Subheadline Hero">
        <TextArea
          rows={4}
          value={form.heroSubheadline}
          onChange={(e) => setForm({ ...form, heroSubheadline: e.target.value })}
        />
      </Field>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="flex items-center gap-4">
        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-ink transition hover:bg-accent-soft disabled:opacity-60"
        >
          {saving ? "Menyimpan..." : "Simpan Perubahan"}
        </button>
        {savedAt && <span className="text-sm text-paper-dim">Tersimpan.</span>}
      </div>
    </form>
  );
}
