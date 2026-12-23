"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Building2,
  Images,
  MessageSquareQuote,
  SlidersHorizontal,
  Inbox,
  ArrowUpRight,
  LogOut,
  Trash2,
  ExternalLink,
} from "lucide-react";
import type { CmsData } from "@/lib/cms";
import { PropertiesTab } from "@/components/admin/PropertiesTab";
import { GalleryTab } from "@/components/admin/GalleryTab";
import { TestimonialsTab } from "@/components/admin/TestimonialsTab";
import { SettingsTab } from "@/components/admin/SettingsTab";

export interface InquiryRecord {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  project: string;
  visit_type: string | null;
  preferred_date: string | null;
  preferred_time: string | null;
  message: string | null;
  status: string;
  notes: string | null;
  created_at: string;
}

type TabKey = "inquiries" | "properties" | "gallery" | "testimonials" | "settings";

const NAV_ITEMS: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "inquiries", label: "Overview & Inquiries", icon: Inbox },
  { key: "properties", label: "Onyx Homes", icon: Building2 },
  { key: "gallery", label: "Visual Gallery", icon: Images },
  { key: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { key: "settings", label: "Site & Settings", icon: SlidersHorizontal },
];

const INQUIRY_STATUSES = ["new", "contacted", "scheduled", "archived"];

export function AdminDashboard({
  data,
  initialInquiries,
}: {
  data: CmsData;
  initialInquiries: InquiryRecord[];
}) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("inquiries");
  const [inquiries, setInquiries] = useState<InquiryRecord[]>(initialInquiries);
  const [toast, setToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3500);
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.refresh();
  };

  const handleStatusChange = async (id: string, status: string) => {
    try {
      const res = await fetch("/api/admin/inquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (!res.ok) throw new Error();
      setInquiries((prev) =>
        prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
      );
      notify(`Inquiry marked as ${status}.`);
    } catch {
      notify("Could not update inquiry status.");
    }
  };

  const handleDeleteInquiry = async (id: string) => {
    if (!confirm("Delete this viewing inquiry?")) return;
    try {
      const res = await fetch(
        `/api/admin/inquiries?id=${encodeURIComponent(id)}`,
        { method: "DELETE" }
      );
      if (!res.ok) throw new Error();
      setInquiries((prev) => prev.filter((inq) => inq.id !== id));
      notify("Inquiry deleted.");
    } catch {
      notify("Failed to delete inquiry.");
    }
  };

  const activeNav = NAV_ITEMS.find((n) => n.key === activeTab)!;
  const openInquiriesCount = inquiries.filter(
    (i) => i.status !== "archived"
  ).length;

  return (
    <div className="min-h-screen bg-[#f7f6f2] text-[#141416] flex flex-col">
      {/* Top Bar — 48px chrome, no bottom rule dividing from sheet */}
      <header className="h-12 px-4 sm:px-6 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#141416] font-medium">
            ONYX ASSETS LLP
          </span>
          <span className="text-[#c8c6bd]">/</span>
          <span className="text-xs text-[#6f6f68] truncate">
            {activeNav.label}
          </span>
          <span
            className={`hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${
              data.source === "database"
                ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                : "border-amber-200 bg-amber-50 text-amber-700"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                data.source === "database" ? "bg-emerald-600" : "bg-amber-600"
              }`}
            />
            {data.source === "database" ? "Neon Live" : "Fallback"}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {toast && (
            <span className="hidden md:inline-block text-xs text-[#9c8052] font-medium">
              {toast}
            </span>
          )}
          <Link
            href="/"
            target="_blank"
            className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#6f6f68] hover:text-[#141416] transition-colors"
          >
            <span>Live Site</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          <button
            onClick={handleLogout}
            className="inline-flex items-center gap-1 text-[11px] font-mono uppercase tracking-[0.14em] text-[#6f6f68] hover:text-[#141416] transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </header>

      {/* L-Frame Body: Left Rail + Framed White Sheet */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        {/* Left Rail */}
        <aside className="lg:w-[220px] shrink-0 px-3 sm:px-4 pb-3 lg:py-2">
          <nav className="flex lg:flex-col gap-1 overflow-x-auto scrollbar-none">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  onClick={() => {
                    setActiveTab(item.key);
                    if (item.key === "inquiries") {
                      router.refresh();
                    }
                  }}
                  className={`relative flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs whitespace-nowrap transition-colors text-left ${
                    isActive
                      ? "bg-white text-[#141416] font-medium border border-[#eaeaea]"
                      : "text-[#6f6f68] hover:text-[#141416] border border-transparent"
                  }`}
                >
                  {isActive && (
                    <span className="hidden lg:block absolute left-0 top-2 bottom-2 w-[2px] rounded-full bg-[#9c8052]" />
                  )}
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive ? "text-[#9c8052]" : "text-[#8e8d84]"
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Crisp White Framed Sheet */}
        <main className="flex-1 mx-2 mb-2 sm:mr-3 sm:mb-3 lg:ml-0 bg-white border border-[#eaeaea] rounded-2xl p-5 sm:p-7 overflow-y-auto">
          {toast && (
            <div className="md:hidden mb-4 px-3 py-2 rounded-lg bg-[#fcfcfa] border border-[#9c8052]/40 text-xs text-[#9c8052]">
              {toast}
            </div>
          )}

          {activeTab === "inquiries" && (
            <div className="space-y-8">
              {/* Summary Strip */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="p-4 rounded-xl border border-[#eaeaea] bg-[#fcfcfa]">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#6f6f68]">
                    Onyx Homes
                  </span>
                  <p className="text-2xl font-serif text-[#141416] mt-1">
                    {data.properties.length}
                  </p>
                  <p className="text-[10px] font-mono text-[#6f6f68] mt-1">
                    {data.properties.filter((p) => p.projectPhase === "ongoing").length} Ongoing •{" "}
                    {data.properties.filter((p) => p.projectPhase === "completed").length} Done •{" "}
                    {data.properties.filter((p) => p.projectPhase === "pre-launch" || p.projectPhase === "future").length} Upcoming
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-[#eaeaea] bg-[#fcfcfa]">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#6f6f68]">
                    Gallery Plates
                  </span>
                  <p className="text-2xl font-serif text-[#141416] mt-1">
                    {data.galleryPhotos.length}
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-[#eaeaea] bg-[#fcfcfa]">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#6f6f68]">
                    Testimonials
                  </span>
                  <p className="text-2xl font-serif text-[#141416] mt-1">
                    {data.testimonials.length}
                  </p>
                </div>
                <div className="p-4 rounded-xl border border-[#eaeaea] bg-[#fcfcfa]">
                  <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#6f6f68]">
                    Open Inquiries
                  </span>
                  <p className="text-2xl font-serif text-[#9c8052] mt-1">
                    {openInquiriesCount}
                  </p>
                </div>
              </div>

              {/* Inquiries Inbox */}
              <div className="space-y-4">
                <div className="pb-3 border-b border-[#eaeaea]">
                  <h2 className="text-lg font-medium text-[#141416]">
                    Viewing & Consultation Inquiries ({inquiries.length})
                  </h2>
                  <p className="text-xs text-[#6f6f68] mt-0.5">
                    Submitted via the Quick Booking Dock and Consultation Page.
                  </p>
                </div>

                {inquiries.length === 0 ? (
                  <div className="py-12 text-center border border-dashed border-[#e2e1da] rounded-xl text-sm text-[#6f6f68]">
                    No client inquiries logged yet. Submissions from the website will appear here immediately.
                  </div>
                ) : (
                  <div className="divide-y divide-[#eaeaea] border border-[#eaeaea] rounded-xl overflow-hidden bg-white">
                    {inquiries.map((inq) => {
                      const cleanPhone = inq.phone.replace(/\D/g, "");
                      const waUrl = `https://wa.me/${cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone}`;
                      return (
                        <div
                          key={inq.id}
                          className="p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-[#fcfcfa]"
                        >
                          <div className="space-y-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-medium text-[#141416]">
                                {inq.name}
                              </span>
                              <span className="text-xs font-mono text-[#9c8052]">
                                {inq.project}
                              </span>
                              <span className="text-[11px] text-[#8e8d84]">
                                {new Date(inq.created_at).toLocaleDateString("en-IN", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })}
                              </span>
                            </div>
                            <p className="text-xs text-[#6f6f68]">
                              {inq.phone}
                              {inq.email ? ` • ${inq.email}` : ""}
                              {inq.visit_type ? ` • ${inq.visit_type}` : ""}
                              {inq.preferred_date ? ` • ${inq.preferred_date}` : ""}
                              {inq.preferred_time ? ` (${inq.preferred_time})` : ""}
                            </p>
                            {inq.message && (
                              <p className="text-xs text-[#141416] bg-[#f7f6f2] px-2.5 py-1.5 rounded-md mt-1">
                                {inq.message}
                              </p>
                            )}
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <select
                              value={inq.status}
                              onChange={(e) =>
                                handleStatusChange(inq.id, e.target.value)
                              }
                              className="px-2.5 py-1.5 text-xs font-mono bg-white border border-[#e2e1da] rounded-lg focus:outline-none focus:border-[#9c8052]"
                            >
                              {INQUIRY_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                            <a
                              href={waUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#eaeaea] text-xs text-[#6f6f68] hover:text-[#141416]"
                              title="Reply on WhatsApp"
                            >
                              <span>WhatsApp</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                            <button
                              onClick={() => handleDeleteInquiry(inq.id)}
                              className="p-1.5 rounded-lg border border-[#eaeaea] text-[#6f6f68] hover:text-red-600"
                              title="Delete"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "properties" && (
            <PropertiesTab
              initialProperties={data.properties}
              onNotify={notify}
            />
          )}

          {activeTab === "gallery" && (
            <GalleryTab
              initialPhotos={data.galleryPhotos}
              properties={data.properties}
              onNotify={notify}
            />
          )}

          {activeTab === "testimonials" && (
            <TestimonialsTab
              initialTestimonials={data.testimonials}
              onNotify={notify}
            />
          )}

          {activeTab === "settings" && (
            <SettingsTab
              initialSettings={data.settings}
              onNotify={notify}
            />
          )}
        </main>
      </div>
    </div>
  );
}
