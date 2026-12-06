"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2 } from "lucide-react";
import type { Profile, ExperienceItem, EducationItem, CertificationItem } from "@/lib/types";
import { Field, TextInput, TextArea } from "./FormFields";

function newId(prefix: string) {
  return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
}

export default function ProfileForm({ initial }: { initial: Profile }) {
  const router = useRouter();
  const [form, setForm] = useState(initial);
  const [skillsText, setSkillsText] = useState(initial.skills.join(", "));
  const [saving, setSaving] = useState(false);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);

  function set<K extends keyof Profile>(key: K, value: Profile[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function updateExperience(id: string, patch: Partial<ExperienceItem>) {
    set(
      "experience",
      form.experience.map((e) => (e.id === id ? { ...e, ...patch } : e))
    );
  }

  function updateEducation(id: string, patch: Partial<EducationItem>) {
    set(
      "education",
      form.education.map((e) => (e.id === id ? { ...e, ...patch } : e))
    );
  }

  function updateCertification(id: string, patch: Partial<CertificationItem>) {
    set(
      "certifications",
      form.certifications.map((c) => (c.id === id ? { ...c, ...patch } : c))
    );
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const payload: Profile = {
        ...form,
        skills: skillsText
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const res = await fetch("/api/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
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
    <form onSubmit={onSubmit} className="space-y-10 pb-20">
      <section className="space-y-4">
        <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Informasi Dasar</h3>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Nama Lengkap">
            <TextInput value={form.name} onChange={(e) => set("name", e.target.value)} />
          </Field>
          <Field label="Jabatan / Title">
            <TextInput value={form.title} onChange={(e) => set("title", e.target.value)} />
          </Field>
        </div>
        <Field label="Tagline">
          <TextInput value={form.tagline} onChange={(e) => set("tagline", e.target.value)} />
        </Field>
        <Field label="Ringkasan / Summary">
          <TextArea
            rows={5}
            value={form.summary}
            onChange={(e) => set("summary", e.target.value)}
          />
        </Field>
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Lokasi">
            <TextInput value={form.location} onChange={(e) => set("location", e.target.value)} />
          </Field>
          <Field label="Email">
            <TextInput
              type="email"
              value={form.email}
              onChange={(e) => set("email", e.target.value)}
            />
          </Field>
          <Field label="Telepon">
            <TextInput value={form.phone} onChange={(e) => set("phone", e.target.value)} />
          </Field>
          <Field label="Link CV/Resume (PDF)">
            <TextInput
              value={form.resumeUrl}
              placeholder="https://.../resume.pdf"
              onChange={(e) => set("resumeUrl", e.target.value)}
            />
          </Field>
          <Field label="LinkedIn URL">
            <TextInput
              value={form.linkedin}
              onChange={(e) => set("linkedin", e.target.value)}
            />
          </Field>
          <Field label="GitHub URL">
            <TextInput value={form.github} onChange={(e) => set("github", e.target.value)} />
          </Field>
        </div>
        <Field label="Skills (pisahkan dengan koma)">
          <TextInput value={skillsText} onChange={(e) => setSkillsText(e.target.value)} />
        </Field>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Pengalaman Kerja</h3>
          <button
            type="button"
            onClick={() =>
              set("experience", [
                ...form.experience,
                {
                  id: newId("exp"),
                  company: "",
                  role: "",
                  startDate: "",
                  endDate: "",
                  location: "",
                  bullets: [],
                },
              ])
            }
            className="inline-flex items-center gap-1 text-sm text-accent hover:underline"
          >
            <Plus size={14} /> Tambah
          </button>
        </div>
        <div className="space-y-4">
          {form.experience.map((exp) => (
            <div key={exp.id} className="space-y-3 rounded-xl border border-line p-4">
              <div className="grid gap-3 md:grid-cols-2">
                <Field label="Perusahaan">
                  <TextInput
                    value={exp.company}
                    onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                  />
                </Field>
                <Field label="Posisi">
                  <TextInput
                    value={exp.role}
                    onChange={(e) => updateExperience(exp.id, { role: e.target.value })}
                  />
                </Field>
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                <Field label="Mulai">
                  <TextInput
                    value={exp.startDate}
                    onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                  />
                </Field>
                <Field label="Selesai">
                  <TextInput
                    value={exp.endDate}
                    onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                  />
                </Field>
                <Field label="Lokasi">
                  <TextInput
                    value={exp.location}
                    onChange={(e) => updateExperience(exp.id, { location: e.target.value })}
                  />
                </Field>
              </div>
              <Field label="Deskripsi (satu poin per baris)">
                <TextArea
                  rows={4}
                  value={exp.bullets.join("\n")}
                  onChange={(e) =>
                    updateExperience(exp.id, {
                      bullets: e.target.value.split("\n").filter((l) => l.trim()),
                    })
                  }
                />
              </Field>
              <button
                type="button"
                onClick={() =>
                  set(
                    "experience",
                    form.experience.filter((e) => e.id !== exp.id)
                  )
                }
                className="inline-flex items-center gap-1 text-sm text-red-400 hover:underline"
              >
                <Trash2 size={14} /> Hapus
              </button>
            </div>
          ))}
          {form.experience.length === 0 && (
            <p className="text-sm text-paper-dim">Belum ada pengalaman kerja.</p>
          )}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Pendidikan</h3>
          <button
            type="button"
            onClick={() =>
              set("education", [
                ...form.education,
                { id: newId("edu"), school: "", degree: "", period: "", description: "" },
              ])
            }
            className="inline-flex items-center gap-1 text-sm text-accent hover:underline"
          >
            <Plus size={14} /> Tambah
          </button>
        </div>
        <div className="space-y-4">
          {form.education.map((edu) => (
            <div key={edu.id} className="space-y-3 rounded-xl border border-line p-4">
              <div className="grid gap-3 md:grid-cols-2">
                <Field label="Sekolah/Universitas">
                  <TextInput
                    value={edu.school}
                    onChange={(e) => updateEducation(edu.id, { school: e.target.value })}
                  />
                </Field>
                <Field label="Gelar/Jurusan">
                  <TextInput
                    value={edu.degree}
                    onChange={(e) => updateEducation(edu.id, { degree: e.target.value })}
                  />
                </Field>
              </div>
              <Field label="Periode">
                <TextInput
                  value={edu.period}
                  onChange={(e) => updateEducation(edu.id, { period: e.target.value })}
                />
              </Field>
              <Field label="Deskripsi">
                <TextArea
                  rows={2}
                  value={edu.description}
                  onChange={(e) => updateEducation(edu.id, { description: e.target.value })}
                />
              </Field>
              <button
                type="button"
                onClick={() =>
                  set(
                    "education",
                    form.education.filter((e) => e.id !== edu.id)
                  )
                }
                className="inline-flex items-center gap-1 text-sm text-red-400 hover:underline"
              >
                <Trash2 size={14} /> Hapus
              </button>
            </div>
          ))}
          {form.education.length === 0 && (
            <p className="text-sm text-paper-dim">Belum ada riwayat pendidikan.</p>
          )}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Sertifikasi</h3>
          <button
            type="button"
            onClick={() =>
              set("certifications", [
                ...form.certifications,
                { id: newId("cert"), name: "", issuer: "", year: "" },
              ])
            }
            className="inline-flex items-center gap-1 text-sm text-accent hover:underline"
          >
            <Plus size={14} /> Tambah
          </button>
        </div>
        <div className="space-y-3">
          {form.certifications.map((cert) => (
            <div key={cert.id} className="grid gap-3 rounded-xl border border-line p-4 md:grid-cols-[1fr_1fr_100px_auto] md:items-end">
              <Field label="Nama Sertifikasi">
                <TextInput
                  value={cert.name}
                  onChange={(e) => updateCertification(cert.id, { name: e.target.value })}
                />
              </Field>
              <Field label="Penerbit">
                <TextInput
                  value={cert.issuer}
                  onChange={(e) => updateCertification(cert.id, { issuer: e.target.value })}
                />
              </Field>
              <Field label="Tahun">
                <TextInput
                  value={cert.year}
                  onChange={(e) => updateCertification(cert.id, { year: e.target.value })}
                />
              </Field>
              <button
                type="button"
                onClick={() =>
                  set(
                    "certifications",
                    form.certifications.filter((c) => c.id !== cert.id)
                  )
                }
                className="inline-flex items-center gap-1 text-sm text-red-400 hover:underline"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
          {form.certifications.length === 0 && (
            <p className="text-sm text-paper-dim">Belum ada sertifikasi.</p>
          )}
        </div>
      </section>

      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="sticky bottom-0 flex items-center gap-4 border-t border-line bg-ink/95 py-4 backdrop-blur">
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
