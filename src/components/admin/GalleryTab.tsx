"use client";

import React, { useState, useRef } from "react";
import { Upload, Trash2, Pencil, Check, X, Film } from "lucide-react";
import type { GalleryPhoto, Property } from "@/data/properties";

const GALLERY_CATEGORIES: GalleryPhoto["category"][] = [
  "Luxury Towers",
  "Riverfront Residences",
  "Signature Suites",
  "Completed Villas",
];

interface GalleryTabProps {
  initialPhotos: GalleryPhoto[];
  properties: Property[];
  onNotify: (msg: string) => void;
}

export function GalleryTab({
  initialPhotos,
  properties,
  onNotify,
}: GalleryTabProps) {
  const [photos, setPhotos] = useState<GalleryPhoto[]>(initialPhotos);
  const [filterCat, setFilterCat] = useState<string>("All");
  const [uploading, setUploading] = useState(false);
  const [editing, setEditing] = useState<GalleryPhoto | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [uploadMeta, setUploadMeta] = useState({
    category: "Completed Villas" as GalleryPhoto["category"],
    project: "Onyx Heritage Villas",
    projectId: "completed-villas",
    location: "Udupi, Karnataka",
    aspect: "landscape" as GalleryPhoto["aspect"],
  });

  const handleBulkUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    let addedCount = 0;

    try {
      for (const file of Array.from(files)) {
        const fd = new FormData();
        fd.append("file", file);
        fd.append("folder", "gallery");

        const upRes = await fetch("/api/admin/upload", {
          method: "POST",
          body: fd,
        });
        const upData = await upRes.json();
        if (!upRes.ok) {
          onNotify(upData.error || `Upload failed for ${file.name}`);
          continue;
        }

        const baseTitle = file.name
          .replace(/\.[^/.]+$/, "")
          .replace(/[-_]+/g, " ")
          .replace(/\b\w/g, (c) => c.toUpperCase());

        const isVideo = file.type.startsWith("video/");
        const createRes = await fetch("/api/admin/gallery", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title:
              baseTitle ||
              `${uploadMeta.project} ${isVideo ? "Reel" : "Frame"}`,
            project: uploadMeta.project,
            projectId: uploadMeta.projectId,
            category: uploadMeta.category,
            location: uploadMeta.location,
            src: upData.url,
            aspect: isVideo ? "portrait" : uploadMeta.aspect,
            mediaType: isVideo ? "video" : "image",
          }),
        });
        const createData = await createRes.json();
        if (createRes.ok && createData.photo) {
          setPhotos((prev) => [createData.photo, ...prev]);
          addedCount++;
        }
      }
      if (addedCount > 0) {
        onNotify(`Uploaded and published ${addedCount} photo${addedCount > 1 ? "s" : ""} to gallery.`);
      }
    } catch {
      onNotify("Upload interrupted. Please try again.");
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    try {
      const res = await fetch("/api/admin/gallery", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editing),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Update failed");
      setPhotos((prev) =>
        prev.map((p) => (p.id === editing.id ? data.photo : p))
      );
      setEditing(null);
      onNotify("Gallery plate updated.");
    } catch (err) {
      onNotify(err instanceof Error ? err.message : "Failed to update");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this photo from the Visual Gallery?")) return;
    try {
      const res = await fetch(`/api/admin/gallery?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");
      setPhotos((prev) => prev.filter((p) => p.id !== id));
      onNotify("Photo removed from gallery.");
    } catch {
      onNotify("Could not remove photo.");
    }
  };

  const videoCount = photos.filter((p) => p.mediaType === "video").length;
  const visiblePhotos =
    filterCat === "All"
      ? photos
      : filterCat === "Videos"
        ? photos.filter((p) => p.mediaType === "video")
        : photos.filter((p) => p.category === filterCat);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#eaeaea]">
        <div>
          <h2 className="text-lg font-medium text-[#000000]">
            Visual Gallery ({photos.length - videoCount} photos, {videoCount}{" "}
            reels)
          </h2>
          <p className="text-xs text-[#404040] mt-0.5">
            Upload single or multiple photos and MP4 walkthrough videos straight to Vercel Blob and organize them by category.
          </p>
        </div>
      </div>

      {/* Bulk / Multi-File Upload Box */}
      <div className="p-5 rounded-xl bg-[#fafafa] border border-[#e5e5e5] space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#000000]">
            Upload New Plates (Supports Multi-Select)
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div>
            <label className="block text-[11px] font-mono uppercase tracking-[0.12em] text-[#404040] mb-1">
              Category
            </label>
            <select
              value={uploadMeta.category}
              onChange={(e) =>
                setUploadMeta({
                  ...uploadMeta,
                  category: e.target.value as GalleryPhoto["category"],
                })
              }
              className="w-full px-3 py-2 text-xs bg-white border border-[#d4d4d4] rounded-lg focus:outline-none focus:border-[#000000]"
            >
              {GALLERY_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-[0.12em] text-[#404040] mb-1">
              Project / Collection
            </label>
            <input
              value={uploadMeta.project}
              onChange={(e) => {
                const val = e.target.value;
                const match = properties.find((p) => p.name === val);
                const slugId = val
                  .toLowerCase()
                  .trim()
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/(^-|-$)/g, "");
                setUploadMeta({
                  ...uploadMeta,
                  project: val,
                  projectId: match ? match.id : slugId || "completed-villas",
                });
              }}
              list="onyx-project-names"
              className="w-full px-3 py-2 text-xs bg-white border border-[#d4d4d4] rounded-lg focus:outline-none focus:border-[#000000]"
            />
            <datalist id="onyx-project-names">
              <option value="Onyx Heritage Villas" />
              {properties.map((p) => (
                <option key={p.id} value={p.name} />
              ))}
            </datalist>
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-[0.12em] text-[#404040] mb-1">
              Location
            </label>
            <input
              value={uploadMeta.location}
              onChange={(e) =>
                setUploadMeta({ ...uploadMeta, location: e.target.value })
              }
              className="w-full px-3 py-2 text-xs bg-white border border-[#d4d4d4] rounded-lg focus:outline-none focus:border-[#000000]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-mono uppercase tracking-[0.12em] text-[#404040] mb-1">
              Select Photos / Videos
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/mp4,video/webm,video/quicktime"
              multiple
              onChange={(e) => handleBulkUpload(e.target.files)}
              className="hidden"
              id="gallery-multi-upload"
            />
            <label
              htmlFor="gallery-multi-upload"
              className={`w-full min-h-[44px] sm:min-h-0 inline-flex items-center justify-center gap-2 px-3 py-2.5 sm:py-2 rounded-lg bg-[#4b2e83] text-white text-xs font-mono uppercase tracking-[0.12em] cursor-pointer hover:bg-[#3b2269] transition-colors ${
                uploading ? "opacity-60 pointer-events-none" : ""
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{uploading ? "Uploading..." : "Upload Files"}</span>
            </label>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-nowrap sm:flex-wrap items-center gap-2 overflow-x-auto scrollbar-none pb-1 -mx-1 px-1">
        {["All", "Videos", ...GALLERY_CATEGORIES].map((cat) => {
          const count =
            cat === "All"
              ? photos.length
              : cat === "Videos"
                ? videoCount
                : photos.filter((p) => p.category === cat).length;
          const active = filterCat === cat;
          return (
            <button
              key={cat}
              onClick={() => setFilterCat(cat)}
              className={`px-3 py-2 sm:py-1.5 rounded-lg text-xs font-mono transition-colors border whitespace-nowrap shrink-0 ${
                active
                  ? "bg-[#4b2e83] text-white border-[#4b2e83]"
                  : "bg-white text-[#404040] border-[#eaeaea] hover:border-[#4b2e83] hover:text-[#4b2e83]"
              }`}
            >
              {cat} ({count})
            </button>
          );
        })}
      </div>

      {/* Inline Edit Modal/Drawer */}
      {editing && (
        <form
          onSubmit={handleSaveEdit}
          className="p-5 rounded-xl bg-[#fafafa] border border-[#000000]/40 space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-[0.14em] text-[#000000]">
              Edit Plate Details
            </span>
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="text-[#404040] hover:text-[#000000]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div>
              <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
                Title
              </label>
              <input
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                className="w-full px-3 py-2 text-xs bg-white border border-[#d4d4d4] rounded-lg"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
                Category
              </label>
              <select
                value={editing.category}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    category: e.target.value as GalleryPhoto["category"],
                  })
                }
                className="w-full px-3 py-2 text-xs bg-white border border-[#d4d4d4] rounded-lg"
              >
                {GALLERY_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-mono uppercase text-[#404040] mb-1">
                Project Name
              </label>
              <input
                value={editing.project}
                onChange={(e) =>
                  setEditing({ ...editing, project: e.target.value })
                }
                className="w-full px-3 py-2 text-xs bg-white border border-[#d4d4d4] rounded-lg"
              />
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
                className="w-full px-3 py-2 text-xs bg-white border border-[#d4d4d4] rounded-lg"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="px-3 py-1.5 rounded-lg border border-[#d4d4d4] text-xs font-mono text-[#404040]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#4b2e83] hover:bg-[#3b2269] text-white text-xs font-mono transition-colors"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save Plate</span>
            </button>
          </div>
        </form>
      )}

      {/* Photo Grid */}
      {visiblePhotos.length === 0 ? (
        <div className="py-12 text-center border border-dashed border-[#d4d4d4] rounded-xl text-sm text-[#404040]">
          No plates in this category yet. Upload photos above.
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4">
          {visiblePhotos.map((photo) => (
            <div
              key={photo.id}
              className="rounded-xl border border-[#eaeaea] bg-white overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[4/3] bg-[#f5f5f5] overflow-hidden">
                {photo.mediaType === "video" ? (
                  photo.poster ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={photo.poster}
                      alt={photo.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <video
                      src={photo.src}
                      muted
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                  )
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photo.src}
                    alt={photo.title}
                    className="w-full h-full object-cover"
                  />
                )}
                {photo.mediaType === "video" && (
                  <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/75 text-[#e5e5e5] text-[10px] font-mono uppercase tracking-[0.12em]">
                    <Film className="w-3 h-3" />
                    <span>
                      Video
                      {photo.durationSec
                        ? ` • ${Math.round(photo.durationSec)}s`
                        : ""}
                    </span>
                  </span>
                )}
              </div>
              <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#4b2e83] block">
                    {photo.category}
                  </span>
                  <h3 className="text-sm font-medium text-[#000000] truncate mt-0.5">
                    {photo.title}
                  </h3>
                  <p className="text-[11px] text-[#404040] truncate">
                    {photo.project} • {photo.location}
                  </p>
                </div>
                <div className="flex items-center justify-end gap-1.5 pt-2 border-t border-[#eeeeee]">
                  <button
                    onClick={() => setEditing(photo)}
                    className="w-9 h-9 sm:w-auto sm:h-auto sm:p-1.5 inline-flex items-center justify-center rounded-md border border-[#d8cde9] bg-[#f3effa] text-[#4b2e83] hover:bg-[#4b2e83] hover:text-white hover:border-[#4b2e83] transition-colors"
                    title="Edit"
                    aria-label="Edit plate"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(photo.id)}
                    className="w-9 h-9 sm:w-auto sm:h-auto sm:p-1.5 inline-flex items-center justify-center rounded-md border border-red-200 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white hover:border-red-600 transition-colors"
                    title="Delete"
                    aria-label="Delete plate"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
