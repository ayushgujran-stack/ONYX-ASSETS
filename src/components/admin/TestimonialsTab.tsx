"use client";

import React, { useState } from "react";
import { Plus, Pencil, Trash2, Check, X } from "lucide-react";
import type { StoredTestimonial } from "@/lib/cms";

interface TestimonialsTabProps {
  initialTestimonials: StoredTestimonial[];
  onNotify: (msg: string) => void;
}

export function TestimonialsTab({
  initialTestimonials,
  onNotify,
}: TestimonialsTabProps) {
  const [items, setItems] = useState<StoredTestimonial[]>(initialTestimonials);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showNew, setShowNew] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: "",
    tenure: "",
    headline: "",
    quote: "",
  });

  const resetForm = () => {
    setForm({ name: "", tenure: "", headline: "", quote: "" });
    setEditingId(null);
    setShowNew(false);
  };

  const startEdit = (t: StoredTestimonial) => {
    setShowNew(false);
    setEditingId(t.id);
    setForm({
      name: t.name,
      tenure: t.tenure,
      headline: t.headline,
      quote: t.quote,
    });
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to add testimonial");
      setItems((prev) => [...prev, data.testimonial]);
      resetForm();
      onNotify("Testimonial published to homepage.");
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Error adding testimonial");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingId) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/testimonials", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editingId, ...form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update testimonial");
      setItems((prev) =>
        prev.map((item) => (item.id === editingId ? data.testimonial : item))
      );
      resetForm();
      onNotify("Testimonial updated.");
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Error updating testimonial");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remove this testimonial from the website?")) return;
    try {
      const res = await fetch(`/api/admin/testimonials?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete");
      setItems((prev) => prev.filter((item) => item.id !== id));
      onNotify("Testimonial removed.");
    } catch {
      onNotify("Could not remove testimonial.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#eaeaea]">
        <div>
          <h2 className="text-lg font-medium text-[#000000]">
            Client Testimonials ({items.length})
          </h2>
          <p className="text-xs text-[#404040] mt-0.5">
            Homeowner and investor voices displayed in the homepage carousel.
          </p>
        </div>
        <button
          onClick={() => {
            resetForm();
            setShowNew(true);
          }}
          className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-lg bg-[#4b2e83] text-white text-xs font-mono uppercase tracking-[0.12em] hover:bg-[#3b2269] transition-colors sm:self-start"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Testimonial</span>
        </button>
      </div>

      {(showNew || editingId) && (
        <form
          onSubmit={editingId ? handleUpdate : handleCreate}
          className="p-5 rounded-xl bg-[#fafafa] border border-[#e5e5e5] space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#000000]">
              {editingId ? "Edit Testimonial" : "New Testimonial"}
            </span>
            <button
              type="button"
              onClick={resetForm}
              className="text-xs text-[#404040] hover:text-[#000000]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-[0.12em] text-[#404040] mb-1">
                Client Name *
              </label>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Rajesh & Meera Shenoy"
                className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg focus:outline-none focus:border-[#000000]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase tracking-[0.12em] text-[#404040] mb-1">
                Residence / Tenure
              </label>
              <input
                value={form.tenure}
                onChange={(e) => setForm({ ...form, tenure: e.target.value })}
                placeholder="e.g. Homeowner, A.R. Sattva • Udupi"
                className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg focus:outline-none focus:border-[#000000]"
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-[0.12em] text-[#404040] mb-1">
              Headline
            </label>
            <input
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
              placeholder="Short pull-quote headline"
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg focus:outline-none focus:border-[#000000]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-[0.12em] text-[#404040] mb-1">
              Full Review Quote *
            </label>
            <textarea
              required
              rows={3}
              value={form.quote}
              onChange={(e) => setForm({ ...form, quote: e.target.value })}
              placeholder="Client experience with Onyx Assets LLP..."
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg focus:outline-none focus:border-[#000000]"
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center gap-2 justify-end">
            <button
              type="button"
              onClick={resetForm}
              className="min-h-[44px] sm:min-h-0 px-3.5 py-2 rounded-lg border border-[#d4d4d4] text-xs font-mono uppercase tracking-[0.12em] text-[#404040] hover:text-[#000000]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#4b2e83] text-white text-xs font-mono uppercase tracking-[0.12em] hover:bg-[#3b2269] transition-colors disabled:opacity-50"
            >
              <Check className="w-3.5 h-3.5" />
              <span>{saving ? "Saving..." : editingId ? "Save Changes" : "Publish"}</span>
            </button>
          </div>
        </form>
      )}

      {items.length === 0 ? (
        <div className="py-12 text-center border border-dashed border-[#d4d4d4] rounded-xl text-sm text-[#404040]">
          No testimonials yet. Add your first homeowner story above.
        </div>
      ) : (
        <div className="divide-y divide-[#eaeaea] border border-[#eaeaea] rounded-xl overflow-hidden bg-white">
          {items.map((item) => (
            <div
              key={item.id}
              className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-start justify-between gap-4 hover:bg-[#fafafa] transition-colors"
            >
              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-[#000000]">
                    {item.name}
                  </span>
                  {item.tenure && (
                    <span className="text-xs font-mono text-[#4b2e83]">
                      {item.tenure}
                    </span>
                  )}
                </div>
                {item.headline && (
                  <p className="text-sm font-serif italic text-[#000000]">
                    “{item.headline}”
                  </p>
                )}
                <p className="text-xs text-[#404040] leading-relaxed">
                  {item.quote}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#eeeeee] w-full sm:w-auto">
                <button
                  onClick={() => startEdit(item)}
                  className="flex-1 sm:flex-none min-h-[40px] sm:min-h-0 px-3 sm:p-2 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#d8cde9] bg-[#f3effa] text-xs font-mono font-medium text-[#4b2e83] hover:bg-[#4b2e83] hover:text-white hover:border-[#4b2e83] transition-colors"
                  title="Edit"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span className="sm:hidden">Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="min-h-[40px] min-w-[40px] sm:min-h-0 sm:min-w-0 p-2 inline-flex items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
