"use client";

import React, { useState } from "react";
import { Plus, Trash2, Check, Upload } from "lucide-react";
import type { SiteSettingsData } from "@/lib/cms-defaults";

interface SettingsTabProps {
  initialSettings: SiteSettingsData;
  onNotify: (msg: string) => void;
}

export function SettingsTab({ initialSettings, onNotify }: SettingsTabProps) {
  const [settings, setSettings] = useState<SiteSettingsData>(initialSettings);
  const [saving, setSaving] = useState(false);

  const handleSaveAll = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (!res.ok) throw new Error("Failed to save");
      onNotify("All site settings, stats, future launches & FAQs saved.");
    } catch {
      onNotify("Could not save settings. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  const handleLaunchImageUpload = async (
    idx: number,
    file: File | undefined
  ) => {
    if (!file) return;
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", "launches");
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (res.ok && data.url) {
      const next = [...settings.upcomingConcepts];
      next[idx] = { ...next[idx], image: data.url };
      setSettings({ ...settings, upcomingConcepts: next });
    } else {
      onNotify(data.error || "Upload failed");
    }
  };

  return (
    <form onSubmit={handleSaveAll} className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#eaeaea]">
        <div>
          <h2 className="text-lg font-medium text-[#000000]">
            Site Content, Contact & Future Launches
          </h2>
          <p className="text-xs text-[#404040] mt-0.5">
            Customize WhatsApp greeting, company statistics, Onyx offerings, Future Launches (Aura & Aurora), and FAQs.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 sm:py-2 rounded-lg bg-[#4b2e83] text-white text-xs font-mono uppercase tracking-[0.12em] hover:bg-[#3b2269] transition-colors disabled:opacity-50 sm:self-start"
        >
          <Check className="w-3.5 h-3.5" />
          <span>{saving ? "Saving..." : "Save All Settings"}</span>
        </button>
      </div>

      {/* 1. WhatsApp & Advisory Contact */}
      <section className="space-y-3">
        <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-[#4b2e83]">
          WhatsApp & Advisory Contact
        </h3>
        <div className="p-4 rounded-xl border border-[#eaeaea] bg-[#fafafa] grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              WhatsApp Number (with country code, digits only)
            </label>
            <input
              value={settings.contact.whatsappPhone}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, whatsappPhone: e.target.value },
                })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              Office Phone Display
            </label>
            <input
              value={settings.contact.officePhone}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, officePhone: e.target.value },
                })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              Advisory Email
            </label>
            <input
              value={settings.contact.officeEmail}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, officeEmail: e.target.value },
                })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              Office Address
            </label>
            <input
              value={settings.contact.officeAddress}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: { ...settings.contact, officeAddress: e.target.value },
                })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              Default WhatsApp Greeting Template
            </label>
            <textarea
              rows={2}
              value={settings.contact.whatsappGreeting}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  contact: {
                    ...settings.contact,
                    whatsappGreeting: e.target.value,
                  },
                })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            />
          </div>
        </div>
      </section>

      {/* 2. Company Stats */}
      <section className="space-y-3">
        <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-[#4b2e83]">
          About Section Counters ({settings.stats.length})
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {settings.stats.map((st, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-[#eaeaea] bg-white space-y-2.5"
            >
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-[#404040] mb-1">
                    Counter
                  </label>
                  <input
                    value={st.value}
                    onChange={(e) => {
                      const next = [...settings.stats];
                      next[idx] = { ...st, value: e.target.value };
                      setSettings({ ...settings, stats: next });
                    }}
                    className="w-full px-2.5 py-1.5 text-sm bg-[#fafafa] border border-[#d4d4d4] rounded-lg"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[10px] font-mono uppercase text-[#404040] mb-1">
                    Short Label
                  </label>
                  <input
                    value={st.label}
                    onChange={(e) => {
                      const next = [...settings.stats];
                      next[idx] = { ...st, label: e.target.value };
                      setSettings({ ...settings, stats: next });
                    }}
                    className="w-full px-2.5 py-1.5 text-sm bg-[#fafafa] border border-[#d4d4d4] rounded-lg"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase text-[#404040] mb-1">
                  Description
                </label>
                <input
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    stats: settings.stats.map((item, i) =>
                      i === idx ? { ...item, sub: e.target.value } : item
                    ),
                  })
                }
                value={st.sub}
                  className="w-full px-2.5 py-1.5 text-xs bg-[#fafafa] border border-[#d4d4d4] rounded-lg"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Future Launches */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-[#4b2e83]">
            Future Launches ({settings.upcomingConcepts.length})
          </h3>
          <button
            type="button"
            onClick={() =>
              setSettings({
                ...settings,
                upcomingConcepts: [
                  ...settings.upcomingConcepts,
                  {
                    id: `launch-${Date.now().toString(36)}`,
                    name: "New Future Launch",
                    tagline: "Upcoming landmark by Onyx Assets LLP",
                    category: "Luxury Towers" as const,
                    location: "Udupi, Karnataka",
                    horizon: "Future Launch",
                    status: "Pre-Launch" as const,
                    description: "",
                    image: "/assets/projects/aura/elevation-twilight.jpg",
                    highlights: [],
                  },
                ],
              })
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#eaeaea] text-xs font-mono text-[#000000] hover:border-[#000000]"
          >
            <Plus className="w-3 h-3" />
            <span>Add Launch</span>
          </button>
        </div>

        <div className="space-y-3">
          {settings.upcomingConcepts.map((c, idx) => (
            <div
              key={c.id}
              className="p-4 rounded-xl border border-[#eaeaea] bg-white space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#000000]">
                  {c.name}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      upcomingConcepts: settings.upcomingConcepts.filter(
                        (_, i) => i !== idx
                      ),
                    })
                  }
                  className="p-1.5 rounded-md border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors"
                  title="Remove"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  value={c.name}
                  placeholder="Name"
                  onChange={(e) => {
                    const next = [...settings.upcomingConcepts];
                    next[idx] = { ...c, name: e.target.value };
                    setSettings({ ...settings, upcomingConcepts: next });
                  }}
                  className="px-3 py-1.5 text-xs bg-[#fafafa] border border-[#d4d4d4] rounded-lg"
                />
                <input
                  value={c.location}
                  placeholder="Location"
                  onChange={(e) => {
                    const next = [...settings.upcomingConcepts];
                    next[idx] = { ...c, location: e.target.value };
                    setSettings({ ...settings, upcomingConcepts: next });
                  }}
                  className="px-3 py-1.5 text-xs bg-[#fafafa] border border-[#d4d4d4] rounded-lg"
                />
                <input
                  value={c.status}
                  placeholder="Status"
                  onChange={(e) => {
                    const next = [...settings.upcomingConcepts];
                    next[idx] = {
                      ...c,
                      status: e.target.value as "Future Launch" | "Pre-Launch",
                    };
                    setSettings({ ...settings, upcomingConcepts: next });
                  }}
                  className="px-3 py-1.5 text-xs bg-[#fafafa] border border-[#d4d4d4] rounded-lg"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                <input
                  value={c.image}
                  placeholder="Image URL"
                  onChange={(e) => {
                    const next = [...settings.upcomingConcepts];
                    next[idx] = { ...c, image: e.target.value };
                    setSettings({ ...settings, upcomingConcepts: next });
                  }}
                  className="flex-1 w-full px-3 py-1.5 text-xs bg-[#fafafa] border border-[#d4d4d4] rounded-lg"
                />
                <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#d4d4d4] bg-[#fafafa] text-xs cursor-pointer hover:border-[#000000] shrink-0">
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                      handleLaunchImageUpload(idx, e.target.files?.[0])
                    }
                  />
                </label>
              </div>
              <textarea
                rows={2}
                value={c.description}
                placeholder="Description"
                onChange={(e) => {
                  const next = [...settings.upcomingConcepts];
                  next[idx] = { ...c, description: e.target.value };
                  setSettings({ ...settings, upcomingConcepts: next });
                }}
                className="w-full px-3 py-1.5 text-xs bg-[#fafafa] border border-[#d4d4d4] rounded-lg"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 4. FAQs */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-mono uppercase tracking-[0.16em] text-[#4b2e83]">
            Frequently Asked Questions ({settings.faqs.length})
          </h3>
          <button
            type="button"
            onClick={() =>
              setSettings({
                ...settings,
                faqs: [
                  ...settings.faqs,
                  { question: "New Question", answer: "" },
                ],
              })
            }
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[#eaeaea] text-xs font-mono text-[#000000] hover:border-[#000000]"
          >
            <Plus className="w-3 h-3" />
            <span>Add FAQ</span>
          </button>
        </div>

        <div className="space-y-3">
          {settings.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl border border-[#eaeaea] bg-white space-y-2"
            >
              <div className="flex items-center gap-2">
                <input
                  value={faq.question}
                  onChange={(e) => {
                    const next = [...settings.faqs];
                    next[idx] = { ...faq, question: e.target.value };
                    setSettings({ ...settings, faqs: next });
                  }}
                  placeholder="Question"
                  className="flex-1 px-3 py-1.5 text-sm font-medium bg-[#fafafa] border border-[#d4d4d4] rounded-lg"
                />
                <button
                  type="button"
                  onClick={() =>
                    setSettings({
                      ...settings,
                      faqs: settings.faqs.filter((_, i) => i !== idx),
                    })
                  }
                  className="p-1.5 rounded-md border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors"
                  title="Remove FAQ"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <textarea
                rows={2}
                value={faq.answer}
                onChange={(e) => {
                  const next = [...settings.faqs];
                  next[idx] = { ...faq, answer: e.target.value };
                  setSettings({ ...settings, faqs: next });
                }}
                placeholder="Answer"
                className="w-full px-3 py-1.5 text-xs bg-[#fafafa] border border-[#d4d4d4] rounded-lg"
              />
            </div>
          ))}
        </div>
      </section>
      {/* Bottom Save Button for Mobile Convenience */}
      <div className="lg:hidden sticky bottom-[calc(4.1rem+env(safe-area-inset-bottom))] bg-white/95 backdrop-blur-sm -mx-4 px-4 py-3 border-t border-[#eaeaea] z-20">
        <button
          type="submit"
          disabled={saving}
          className="w-full min-h-[44px] inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#4b2e83] text-white text-xs font-mono uppercase tracking-[0.12em] hover:bg-[#3b2269] transition-colors disabled:opacity-50"
        >
          <Check className="w-3.5 h-3.5" />
          <span>{saving ? "Saving..." : "Save All Settings"}</span>
        </button>
      </div>
    </form>
  );
}
