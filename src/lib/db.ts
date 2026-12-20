import { neon } from "@neondatabase/serverless";
import {
  ALL_PORTFOLIO,
  CLIENT_TESTIMONIALS,
  GALLERY_PHOTOS,
} from "@/data/properties";
import { DEFAULT_SITE_SETTINGS } from "@/lib/cms-defaults";

export function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  return neon(url);
}

let schemaPromise: Promise<void> | null = null;

async function initSchemaAndSeed(): Promise<void> {
  const sql = getSql();
  if (!sql) return;

  await sql`
    CREATE TABLE IF NOT EXISTS onyx_properties (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      sort_order INTEGER NOT NULL DEFAULT 0,
      phase TEXT NOT NULL,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS onyx_gallery_photos (
      id TEXT PRIMARY KEY,
      sort_order INTEGER NOT NULL DEFAULT 0,
      category TEXT NOT NULL,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS onyx_testimonials (
      id TEXT PRIMARY KEY,
      sort_order INTEGER NOT NULL DEFAULT 0,
      data JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS onyx_site_settings (
      key TEXT PRIMARY KEY,
      value JSONB NOT NULL,
      updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS onyx_inquiries (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT,
      project TEXT NOT NULL,
      visit_type TEXT,
      preferred_date TEXT,
      preferred_time TEXT,
      message TEXT,
      status TEXT NOT NULL DEFAULT 'new',
      notes TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  // Seed properties if empty
  const propCount = await sql`SELECT COUNT(*)::int AS count FROM onyx_properties`;
  if ((propCount[0]?.count ?? 0) === 0) {
    for (let i = 0; i < ALL_PORTFOLIO.length; i++) {
      const p = ALL_PORTFOLIO[i];
      await sql`
        INSERT INTO onyx_properties (id, slug, sort_order, phase, data)
        VALUES (${p.id}, ${p.id}, ${i}, ${p.projectPhase}, ${JSON.stringify(p)}::jsonb)
        ON CONFLICT (id) DO NOTHING
      `;
    }
  }

  // Seed gallery photos if empty
  const galleryCount = await sql`SELECT COUNT(*)::int AS count FROM onyx_gallery_photos`;
  if ((galleryCount[0]?.count ?? 0) === 0) {
    for (let i = 0; i < GALLERY_PHOTOS.length; i++) {
      const g = GALLERY_PHOTOS[i];
      await sql`
        INSERT INTO onyx_gallery_photos (id, sort_order, category, data)
        VALUES (${g.id}, ${i}, ${g.category}, ${JSON.stringify(g)}::jsonb)
        ON CONFLICT (id) DO NOTHING
      `;
    }
  }

  // Seed testimonials if empty
  const testCount = await sql`SELECT COUNT(*)::int AS count FROM onyx_testimonials`;
  if ((testCount[0]?.count ?? 0) === 0) {
    for (let i = 0; i < CLIENT_TESTIMONIALS.length; i++) {
      const t = CLIENT_TESTIMONIALS[i];
      const id = `testimonial-${i + 1}`;
      await sql`
        INSERT INTO onyx_testimonials (id, sort_order, data)
        VALUES (${id}, ${i}, ${JSON.stringify(t)}::jsonb)
        ON CONFLICT (id) DO NOTHING
      `;
    }
  }

  // Seed site settings keys if missing
  const settingsEntries = Object.entries(DEFAULT_SITE_SETTINGS) as [
    keyof typeof DEFAULT_SITE_SETTINGS,
    unknown,
  ][];
  for (const [key, value] of settingsEntries) {
    await sql`
      INSERT INTO onyx_site_settings (key, value)
      VALUES (${key}, ${JSON.stringify(value)}::jsonb)
      ON CONFLICT (key) DO NOTHING
    `;
  }
}

export async function ensureSchemaAndSeed(): Promise<void> {
  if (!process.env.DATABASE_URL) return;
  if (!schemaPromise) {
    schemaPromise = initSchemaAndSeed().catch((err) => {
      schemaPromise = null;
      throw err;
    });
  }
  await schemaPromise;
}
