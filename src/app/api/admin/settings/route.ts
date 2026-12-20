import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { revalidateAllPublicRoutes } from "@/lib/cms";
import {
  DEFAULT_SITE_SETTINGS,
  type SiteSettingsData,
} from "@/lib/cms-defaults";
import { ensureSchemaAndSeed, getSql } from "@/lib/db";

const ALLOWED_KEYS = new Set<keyof SiteSettingsData>([
  "stats",
  "pillars",
  "upcomingConcepts",
  "faqs",
  "contact",
]);

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const sql = getSql();
  if (!sql) {
    return NextResponse.json(
      { error: "Database not configured." },
      { status: 500 }
    );
  }

  await ensureSchemaAndSeed();
  const rows = await sql`SELECT key, value FROM onyx_site_settings`;
  const result: Record<string, unknown> = { ...DEFAULT_SITE_SETTINGS };
  for (const row of rows) {
    result[String(row.key)] = row.value;
  }
  return NextResponse.json({ settings: result });
}

export async function PUT(req: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const sql = getSql();
  if (!sql) {
    return NextResponse.json(
      { error: "Database not configured." },
      { status: 500 }
    );
  }

  try {
    await ensureSchemaAndSeed();
    const body = (await req.json()) as Partial<SiteSettingsData>;

    for (const [key, value] of Object.entries(body)) {
      if (!ALLOWED_KEYS.has(key as keyof SiteSettingsData)) continue;
      await sql`
        INSERT INTO onyx_site_settings (key, value, updated_at)
        VALUES (${key}, ${JSON.stringify(value)}::jsonb, NOW())
        ON CONFLICT (key)
        DO UPDATE SET value = ${JSON.stringify(value)}::jsonb, updated_at = NOW()
      `;
    }

    revalidateAllPublicRoutes();
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("PUT /api/admin/settings error:", err);
    return NextResponse.json(
      { error: "Failed to save settings." },
      { status: 500 }
    );
  }
}
