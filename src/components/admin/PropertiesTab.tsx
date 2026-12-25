"use client";

import React, { useState } from "react";
import { Plus, Pencil, Trash2, Upload, X, Check } from "lucide-react";
import type { ProjectPhase, Property } from "@/data/properties";

interface PropertiesTabProps {
  initialProperties: Property[];
  onNotify: (msg: string) => void;
}

const PHASES: { value: ProjectPhase; label: string }[] = [
  { value: "ongoing", label: "Ongoing" },
  { value: "completed", label: "Completed" },
  { value: "pre-launch", label: "Pre-Launch" },
  { value: "future", label: "Future Vision" },
];

const STATUSES: Property["status"][] = [
  "Ongoing",
  "Newly Launched",
  "Pre-Launch",
  "Completed",
  "Signature Collection",
  "Future Vision",
  "Exclusive",
  "Sold",
];

const CATEGORIES: { value: Property["category"]; label: string }[] = [
  { value: "tower", label: "Luxury Tower" },
  { value: "riverfront", label: "Riverfront Residence" },
  { value: "suite", label: "Signature Suite" },
];

const EMPTY_PROPERTY: Property = {
  id: "",
  name: "",
  tagline: "",
  category: "tower",
  projectPhase: "ongoing",
  status: "Ongoing",
  location: "Udupi, Karnataka",
  mapQuery: "",
  googleMapsUrl: "",
  area: "1,100 – 1,900 sq.ft",
  units: "2, 3 & 4 BHK Luxury Apartments",
  totalUnits: "Limited Edition Residences",
  possession: "Dec 2027",
  landParcel: "",
  reraId: "",
  reraUrl: "",
  description: "",
  image: "/assets/projects/opulence/elevation-day.jpg",
  gallery: [],
  floorPlanImage: "",
  floorPlans: [],
  unitPlans: [],
  proximities: [],
  specifications: [],
  approvedBanks: ["SBI", "HDFC Bank", "ICICI Bank"],
  architect: "Onyx Design Atelier",
  legalAdvisor: "RERA Compliant Advisory",
  features: [],
  brochureUrl: "",
  price: "",
};

export function PropertiesTab({
  initialProperties,
  onNotify,
}: PropertiesTabProps) {
  const [items, setItems] = useState<Property[]>(initialProperties);
  const [phaseFilter, setPhaseFilter] = useState<string>("all");
  const [editing, setEditing] = useState<Property | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);

  const uploadFile = async (
    file: File,
    folder: string
  ): Promise<string | null> => {
    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) {
      onNotify(data.error || "Upload failed");
      return null;
    }
    return data.url as string;
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploadingField("cover");
    const url = await uploadFile(file, "properties");
    if (url) setEditing({ ...editing, image: url });
    setUploadingField(null);
  };

  const handleBrochureUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploadingField("brochure");
    const url = await uploadFile(file, "brochures");
    if (url) setEditing({ ...editing, brochureUrl: url });
    setUploadingField(null);
  };

  const handleFloorPlanUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploadingField("floorplan");
    const url = await uploadFile(file, "floorplans");
    if (url) setEditing({ ...editing, floorPlanImage: url });
    setUploadingField(null);
  };

  const handleGalleryUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const files = e.target.files;
    if (!files || files.length === 0 || !editing) return;
    setUploadingField("gallery");
    const newUrls: string[] = [];
    for (const f of Array.from(files)) {
      const url = await uploadFile(f, "properties");
      if (url) newUrls.push(url);
    }
    if (newUrls.length > 0) {
      setEditing({
        ...editing,
        gallery: [...(editing.gallery || []), ...newUrls],
      });
    }
    setUploadingField(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/properties", {
        method: isNew ? "POST" : "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Save failed");

      if (isNew) {
        setItems((prev) => [...prev, data.property]);
        onNotify(`Added ${data.property.name}.`);
      } else {
        setItems((prev) =>
          prev.map((p) => (p.id === data.property.id ? data.property : p))
        );
        onNotify(`Saved ${data.property.name}.`);
      }
      setEditing(null);
      setIsNew(false);
    } catch (err) {
      onNotify(
        err instanceof Error ? err.message : "Could not save property."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Delete ${name} from the portfolio?`)) return;
    try {
      const res = await fetch(
        `/api/admin/properties?id=${encodeURIComponent(id)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error("Delete failed");
      setItems((prev) => prev.filter((p) => p.id !== id));
      onNotify(`Removed ${name}.`);
    } catch {
      onNotify("Failed to delete property.");
    }
  };

  const filtered =
    phaseFilter === "all"
      ? items
      : items.filter((p) => p.projectPhase === phaseFilter);

  if (editing) {
    return (
      <form onSubmit={handleSave} className="space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-[#eaeaea]">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#000000]">
              {isNew ? "New Residence" : `Editing ${editing.name}`}
            </span>
            <h2 className="text-lg font-medium text-[#000000] mt-0.5">
              Residence Specification & Media
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setIsNew(false);
            }}
            className="inline-flex items-center gap-1 text-xs font-mono text-[#404040] hover:text-[#000000]"
          >
            <X className="w-4 h-4" />
            <span>Back to List</span>
          </button>
        </div>

        {/* Core Identity */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              Project Name *
            </label>
            <input
              required
              value={editing.name}
              onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              URL Slug / ID (e.g. opulence)
            </label>
            <input
              value={editing.id}
              disabled={!isNew}
              onChange={(e) => setEditing({ ...editing, id: e.target.value })}
              placeholder="auto-generated if empty"
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg disabled:bg-[#f5f5f5]"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              Phase
            </label>
            <select
              value={editing.projectPhase}
              onChange={(e) => {
                const nextPhase = e.target.value as ProjectPhase;
                const defaultStatusByPhase: Record<
                  ProjectPhase,
                  Property["status"]
                > = {
                  ongoing: "Ongoing",
                  completed: "Completed",
                  "pre-launch": "Pre-Launch",
                  future: "Future Vision",
                };
                setEditing({
                  ...editing,
                  projectPhase: nextPhase,
                  status: defaultStatusByPhase[nextPhase],
                });
              }}
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            >
              {PHASES.map((ph) => (
                <option key={ph.value} value={ph.value}>
                  {ph.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              Status Badge
            </label>
            <select
              value={editing.status}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  status: e.target.value as Property["status"],
                })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            >
              {STATUSES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              Format Category
            </label>
            <select
              value={editing.category}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  category: e.target.value as Property["category"],
                })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              Location
            </label>
            <input
              value={editing.location}
              onChange={(e) =>
                setEditing({ ...editing, location: e.target.value })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              Typology (Units Label)
            </label>
            <input
              value={editing.units || ""}
              onChange={(e) =>
                setEditing({ ...editing, units: e.target.value })
              }
              placeholder="2, 3 & 4 BHK Luxury Apartments"
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              Area Range
            </label>
            <input
              value={editing.area || ""}
              onChange={(e) => setEditing({ ...editing, area: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              Total Units
            </label>
            <input
              value={editing.totalUnits || ""}
              onChange={(e) =>
                setEditing({ ...editing, totalUnits: e.target.value })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              Possession / Completion
            </label>
            <input
              value={editing.possession || ""}
              onChange={(e) =>
                setEditing({ ...editing, possession: e.target.value })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              RERA ID
            </label>
            <input
              value={editing.reraId || ""}
              onChange={(e) =>
                setEditing({ ...editing, reraId: e.target.value })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              Google Maps Link
            </label>
            <input
              value={editing.googleMapsUrl || ""}
              onChange={(e) =>
                setEditing({ ...editing, googleMapsUrl: e.target.value })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              Tagline
            </label>
            <input
              value={editing.tagline}
              onChange={(e) =>
                setEditing({ ...editing, tagline: e.target.value })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              Detailed Overview
            </label>
            <textarea
              rows={4}
              value={editing.description}
              onChange={(e) =>
                setEditing({ ...editing, description: e.target.value })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
              Key Features (comma separated)
            </label>
            <input
              value={(editing.features || []).join(", ")}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  features: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              className="w-full px-3 py-2 text-sm bg-white border border-[#d4d4d4] rounded-lg"
            />
          </div>
        </div>

        {/* Media & Documents */}
        <div className="p-4 rounded-xl bg-[#fafafa] border border-[#eaeaea] space-y-4">
          <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#000000] block">
            Media, Floor Plans & Brochure
          </span>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Cover Image */}
            <div className="space-y-2">
              <label className="block text-[11px] font-mono uppercase text-[#404040]">
                Cover Elevation Image
              </label>
              <input
                value={editing.image}
                onChange={(e) =>
                  setEditing({ ...editing, image: e.target.value })
                }
                className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#d4d4d4] rounded-lg"
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#d4d4d4] bg-white text-xs cursor-pointer hover:border-[#000000]">
                <Upload className="w-3.5 h-3.5" />
                <span>
                  {uploadingField === "cover" ? "Uploading..." : "Upload Cover"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleCoverUpload}
                />
              </label>
            </div>

            {/* Floor Plan Image */}
            <div className="space-y-2">
              <label className="block text-[11px] font-mono uppercase text-[#404040]">
                Primary Floor Plan Image
              </label>
              <input
                value={editing.floorPlanImage || ""}
                onChange={(e) =>
                  setEditing({ ...editing, floorPlanImage: e.target.value })
                }
                className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#d4d4d4] rounded-lg"
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#d4d4d4] bg-white text-xs cursor-pointer hover:border-[#000000]">
                <Upload className="w-3.5 h-3.5" />
                <span>
                  {uploadingField === "floorplan"
                    ? "Uploading..."
                    : "Upload Plan"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleFloorPlanUpload}
                />
              </label>
            </div>

            {/* Brochure PDF */}
            <div className="space-y-2">
              <label className="block text-[11px] font-mono uppercase text-[#404040]">
                Brochure PDF URL
              </label>
              <input
                value={editing.brochureUrl || ""}
                onChange={(e) =>
                  setEditing({ ...editing, brochureUrl: e.target.value })
                }
                className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#d4d4d4] rounded-lg"
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#d4d4d4] bg-white text-xs cursor-pointer hover:border-[#000000]">
                <Upload className="w-3.5 h-3.5" />
                <span>
                  {uploadingField === "brochure"
                    ? "Uploading..."
                    : "Upload PDF"}
                </span>
                <input
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={handleBrochureUpload}
                />
              </label>
            </div>
          </div>

          {/* Multi-image Gallery */}
          <div className="pt-3 border-t border-[#eaeaea] space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-mono uppercase text-[#404040]">
                Project Gallery Slides ({(editing.gallery || []).length})
              </label>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#d4d4d4] bg-white text-xs cursor-pointer hover:border-[#000000]">
                <Upload className="w-3.5 h-3.5" />
                <span>
                  {uploadingField === "gallery"
                    ? "Uploading..."
                    : "Add Gallery Images"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  className="hidden"
                  onChange={handleGalleryUpload}
                />
              </label>
            </div>
            {(editing.gallery || []).length > 0 && (
              <div className="flex flex-wrap gap-2">
                {(editing.gallery || []).map((url, idx) => (
                  <div
                    key={`${url}-${idx}`}
                    className="relative w-20 h-16 rounded-lg overflow-hidden border border-[#eaeaea] group"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={url}
                      alt=""
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setEditing({
                          ...editing,
                          gallery: (editing.gallery || []).filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                      className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Remove image"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2.5 pt-3 border-t border-[#eaeaea] sticky bottom-[calc(4.1rem+env(safe-area-inset-bottom))] lg:static bg-white/95 backdrop-blur-sm -mx-4 px-4 sm:mx-0 sm:px-0 pb-3 sm:pb-0 z-20">
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setIsNew(false);
            }}
            className="w-full sm:w-auto min-h-[44px] sm:min-h-0 px-4 py-2.5 sm:py-2 rounded-lg border border-[#d4d4d4] text-xs font-mono uppercase text-[#404040]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 sm:py-2 rounded-lg bg-[#4b2e83] text-white text-xs font-mono uppercase tracking-[0.12em] hover:bg-[#3b2269] transition-colors disabled:opacity-50"
          >
            <Check className="w-3.5 h-3.5" />
            <span>
              {saving
                ? "Saving..."
                : isNew
                  ? "Create Residence"
                  : "Save Residence"}
            </span>
          </button>
        </div>
      </form>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#eaeaea]">
        <div>
          <h2 className="text-lg font-medium text-[#000000]">
            Onyx Homes & Portfolio ({items.length})
          </h2>
          <p className="text-xs text-[#404040] mt-0.5">
            Manage ongoing, completed, and pre-launch residences, floor plans, and brochures.
          </p>
        </div>
        <button
          onClick={() => {
            setEditing({ ...EMPTY_PROPERTY });
            setIsNew(true);
          }}
          className="w-full sm:w-auto min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 sm:py-2 rounded-lg bg-[#4b2e83] text-white text-xs font-mono uppercase tracking-[0.12em] hover:bg-[#3b2269] transition-colors sm:self-start"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Residence</span>
        </button>
      </div>

      {/* Phase Filter */}
      <div className="flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto scrollbar-none pb-1 -mx-1 px-1">
        {[{ value: "all", label: "All Phases" }, ...PHASES].map((tab) => {
          const count =
            tab.value === "all"
              ? items.length
              : items.filter((p) => p.projectPhase === tab.value).length;
          const active = phaseFilter === tab.value;
          const activeClass =
            tab.value === "ongoing"
              ? "bg-amber-400 text-amber-950 border-amber-500"
              : tab.value === "completed"
                ? "bg-emerald-600 text-white border-emerald-700"
                : "bg-[#4b2e83] text-white border-[#4b2e83]";
          return (
            <button
              key={tab.value}
              onClick={() => setPhaseFilter(tab.value)}
              className={`px-3 py-2 sm:py-1.5 rounded-lg text-xs font-mono border transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? activeClass
                  : "bg-white text-[#404040] border-[#eaeaea] hover:border-[#4b2e83] hover:text-[#4b2e83]"
              }`}
            >
              {tab.label} ({count})
            </button>
          );
        })}
      </div>

      {/* Property Table/Rows */}
      <div className="divide-y divide-[#eaeaea] border border-[#eaeaea] rounded-xl overflow-hidden bg-white">
        {filtered.map((prop) => {
          const phaseBadgeClass =
            prop.projectPhase === "ongoing"
              ? "bg-amber-100 border-amber-300 text-amber-900"
              : prop.projectPhase === "completed"
                ? "bg-emerald-100 border-emerald-300 text-emerald-900"
                : prop.projectPhase === "future"
                  ? "bg-sky-100 border-sky-300 text-sky-900"
                  : "bg-[#f3effa] border-[#d8cde9] text-[#4b2e83]";
          return (
          <div
            key={prop.id}
            className="p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 hover:bg-[#fafafa] transition-colors"
          >
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <div className="w-16 h-12 sm:w-20 sm:h-14 rounded-lg overflow-hidden bg-[#f5f5f5] border border-[#eaeaea] shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={prop.image}
                  alt={prop.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <h3 className="text-sm font-medium text-[#000000] truncate">
                    {prop.name}
                  </h3>
                  <span
                    className={`text-[10px] font-mono uppercase font-medium px-2 py-0.5 rounded border shrink-0 ${phaseBadgeClass}`}
                  >
                    {prop.projectPhase}
                  </span>
                </div>
                <p className="text-xs text-[#404040] line-clamp-1 sm:truncate mt-0.5">
                  {prop.location} • {prop.units} • {prop.totalUnits}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-[#eeeeee]">
              <button
                onClick={() => {
                  setEditing(prop);
                  setIsNew(false);
                }}
                className="flex-1 sm:flex-none min-h-[40px] sm:min-h-0 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#d8cde9] bg-[#f3effa] text-xs font-mono font-medium text-[#4b2e83] hover:bg-[#4b2e83] hover:text-white hover:border-[#4b2e83] transition-colors"
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>
              <button
                onClick={() => handleDelete(prop.id, prop.name)}
                className="min-h-[40px] min-w-[40px] sm:min-h-0 sm:min-w-0 p-1.5 inline-flex items-center justify-center rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors"
                title="Delete"
                aria-label={`Delete ${prop.name}`}
              >
                <Trash2 className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
              </button>
            </div>
          </div>
          );
        })}
      </div>
    </div>
  );
}
