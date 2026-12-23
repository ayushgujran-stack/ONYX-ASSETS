import {
  revalidatePath,
  revalidateTag,
  unstable_cache,
  unstable_noStore,
} from "next/cache";
import {
  ALL_PORTFOLIO,
  CLIENT_TESTIMONIALS,
  GALLERY_PHOTOS,
  type ClientTestimonial,
  type GalleryPhoto,
  type Property,
} from "@/data/properties";
import {
  DEFAULT_SITE_SETTINGS,
  type SiteSettingsData,
} from "@/lib/cms-defaults";
import { ensureSchemaAndSeed, getSql } from "@/lib/db";

export interface StoredTestimonial extends ClientTestimonial {
  id: string;
}

export interface CmsData {
  properties: Property[];
  galleryPhotos: GalleryPhoto[];
  testimonials: StoredTestimonial[];
  settings: SiteSettingsData;
  source: "database" | "fallback";
}

function getFallbackCmsData(): CmsData {
  return {
    properties: ALL_PORTFOLIO,
    galleryPhotos: GALLERY_PHOTOS,
    testimonials: CLIENT_TESTIMONIALS.map((t, idx) => ({
      ...t,
      id: `testimonial-${idx + 1}`,
    })),
    settings: DEFAULT_SITE_SETTINGS,
    source: "fallback",
  };
}

async function fetchCmsDataFromNeon(): Promise<CmsData> {
  const sql = getSql();
  if (!sql) {
    return getFallbackCmsData();
  }

  try {
    await ensureSchemaAndSeed();

    const [propRows, galleryRows, testRows, settingRows] = await Promise.all([
      sql`SELECT id, data FROM onyx_properties ORDER BY sort_order ASC, updated_at DESC`,
      sql`SELECT id, data FROM onyx_gallery_photos ORDER BY sort_order ASC, updated_at DESC`,
      sql`SELECT id, data FROM onyx_testimonials ORDER BY sort_order ASC, updated_at DESC`,
      sql`SELECT key, value FROM onyx_site_settings`,
    ]);

    const settingsMap = new Map<string, unknown>();
    for (const row of settingRows) {
      settingsMap.set(String(row.key), row.value);
    }

    const properties = propRows.map((r) => r.data as Property);
    const galleryPhotos = galleryRows.map((r) => r.data as GalleryPhoto);
    const testimonials = testRows.map((r) => ({
      ...(r.data as ClientTestimonial),
      id: String(r.id),
    }));

    const settings: SiteSettingsData = {
      stats:
        (settingsMap.get("stats") as SiteSettingsData["stats"]) ??
        DEFAULT_SITE_SETTINGS.stats,
      pillars:
        (settingsMap.get("pillars") as SiteSettingsData["pillars"]) ??
        DEFAULT_SITE_SETTINGS.pillars,
      upcomingConcepts:
        (settingsMap.get(
          "upcomingConcepts"
        ) as SiteSettingsData["upcomingConcepts"]) ??
        DEFAULT_SITE_SETTINGS.upcomingConcepts,
      faqs:
        (settingsMap.get("faqs") as SiteSettingsData["faqs"]) ??
        DEFAULT_SITE_SETTINGS.faqs,
      contact:
        (settingsMap.get("contact") as SiteSettingsData["contact"]) ??
        DEFAULT_SITE_SETTINGS.contact,
    };

    return {
      properties: properties.length > 0 ? properties : ALL_PORTFOLIO,
      galleryPhotos,
      testimonials,
      settings,
      source: "database",
    };
  } catch (err) {
    console.error("Failed to load CMS data from Neon, using fallback:", err);
    return getFallbackCmsData();
  }
}

const getCachedCmsData = unstable_cache(
  fetchCmsDataFromNeon,
  ["onyx-cms-data-v1"],
  { revalidate: 120, tags: ["onyx-cms"] }
);

export async function getCmsData(options?: { fresh?: boolean }): Promise<CmsData> {
  if (options?.fresh) {
    unstable_noStore();
    return fetchCmsDataFromNeon();
  }
  if (!process.env.DATABASE_URL) {
    return getFallbackCmsData();
  }
  return getCachedCmsData();
}

export async function getPropertyBySlugFromCms(
  slug: string
): Promise<Property | undefined> {
  const { properties } = await getCmsData();
  return properties.find((p) => p.id === slug);
}

export function revalidateAllPublicRoutes() {
  try {
    revalidateTag("onyx-cms", "max");
    revalidatePath("/");
    revalidatePath("/estates");
    revalidatePath("/gallery");
    revalidatePath("/consultation");
    revalidatePath("/estates/[slug]", "page");
  } catch {
    // Ignore when called outside Next request lifecycle
  }
}
