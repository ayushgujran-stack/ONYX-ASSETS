import React from "react";
import type { Metadata } from "next";
import { isAdminAuthenticated } from "@/lib/auth";
import { getCmsData } from "@/lib/cms";
import { ensureSchemaAndSeed, getSql } from "@/lib/db";
import { AdminLogin } from "@/components/admin/AdminLogin";
import {
  AdminDashboard,
  type InquiryRecord,
} from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Owner Console | Onyx Assets LLP",
  robots: { index: false, follow: false },
};

async function getInquiries(): Promise<InquiryRecord[]> {
  const sql = getSql();
  if (!sql) return [];
  try {
    await ensureSchemaAndSeed();
    const rows = await sql`
      SELECT id, name, phone, email, project, visit_type, preferred_date, preferred_time, message, status, notes, created_at
      FROM onyx_inquiries
      ORDER BY created_at DESC
    `;
    return rows.map((r) => ({
      id: String(r.id),
      name: String(r.name),
      phone: String(r.phone),
      email: r.email ? String(r.email) : null,
      project: String(r.project),
      visit_type: r.visit_type ? String(r.visit_type) : null,
      preferred_date: r.preferred_date ? String(r.preferred_date) : null,
      preferred_time: r.preferred_time ? String(r.preferred_time) : null,
      message: r.message ? String(r.message) : null,
      status: String(r.status || "new"),
      notes: r.notes ? String(r.notes) : null,
      created_at: r.created_at ? new Date(String(r.created_at)).toISOString() : new Date().toISOString(),
    }));
  } catch {
    return [];
  }
}

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return <AdminLogin />;
  }

  const [data, inquiries] = await Promise.all([
    getCmsData({ fresh: true }),
    getInquiries(),
  ]);
  return <AdminDashboard data={data} initialInquiries={inquiries} />;
}
