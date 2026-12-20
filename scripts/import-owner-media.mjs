#!/usr/bin/env node
/**
 * Optimizes the 50 curated owner assets from ~/Downloads (35 photos + 15 vertical reels),
 * generates poster thumbnails for all 15 videos, uploads everything to Vercel Blob
 * (onyx-assets-media), and idempotently upserts rows into Neon Postgres.
 *
 * Prerequisites in .env.local:
 *   DATABASE_URL=...
 *   BLOB_READ_WRITE_TOKEN=...
 */
import fs from "fs";
import path from "path";
import os from "os";
import { execFileSync } from "child_process";
import { put } from "@vercel/blob";
import { neon } from "@neondatabase/serverless";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split("\n");
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    if (!process.env[key]) process.env[key] = val;
  }
}

loadEnvLocal();

const DOWNLOADS_DIR = path.join(os.homedir(), "Downloads");
const SCRATCH_DIR = path.join(os.tmpdir(), "onyx-owner-media-opt");
fs.mkdirSync(path.join(SCRATCH_DIR, "images"), { recursive: true });
fs.mkdirSync(path.join(SCRATCH_DIR, "videos"), { recursive: true });
fs.mkdirSync(path.join(SCRATCH_DIR, "posters"), { recursive: true });

// Exact manifest matching sorted WhatsApp files (42 images, 16 videos; 8 excluded = 50 total)
const IMAGE_MANIFEST = {
  1:  { title: "Riviera — Sunset Elevation", project: "Riviera by Onyx", projectId: "riviera", category: "Riverfront Residences", location: "Mission Compound, Udupi", aspect: "landscape", attachToProperty: true },
  2:  { title: "A.R. Sattva — Completed Twilight Exterior", project: "A.R. Sattva by Onyx", projectId: "sattva-1", category: "Signature Suites", location: "Near Vidyodaya School, Udupi", aspect: "landscape", attachToProperty: true },
  3:  { title: "Opulence — Dual-Angle Evening Showcase", project: "Opulence by Onyx", projectId: "opulence", category: "Luxury Towers", location: "Kunjibettu, Udupi", aspect: "portrait", attachToProperty: false },
  4:  { title: "Opulence — Sunset Corner Elevation", project: "Opulence by Onyx", projectId: "opulence", category: "Luxury Towers", location: "Kunjibettu, Udupi", aspect: "landscape", attachToProperty: true },
  // 5 excluded (groundbreaking invite)
  // 6 excluded (Riviera split graphic with text)
  7:  { title: "Eminence — Night Corner Elevation", project: "Eminence by Onyx", projectId: "eminence", category: "Luxury Towers", location: "Gundibail–Kalsanka, Udupi", aspect: "landscape", attachToProperty: true },
  8:  { title: "Eminence — Front Sunset Symmetry", project: "Eminence by Onyx", projectId: "eminence", category: "Luxury Towers", location: "Gundibail–Kalsanka, Udupi", aspect: "landscape", attachToProperty: true },
  // 9 excluded (Eminence text overlay dup of 8)
  10: { title: "Eminence — Dusk Corner Perspective", project: "Eminence by Onyx", projectId: "eminence", category: "Luxury Towers", location: "Gundibail–Kalsanka, Udupi", aspect: "landscape", attachToProperty: true },
  // 11 excluded (Eminence text overlay dup of 7)
  // 12 excluded (lower-res dup of 8)
  13: { title: "Eminence — Golden Hour Corner View", project: "Eminence by Onyx", projectId: "eminence", category: "Luxury Towers", location: "Gundibail–Kalsanka, Udupi", aspect: "landscape", attachToProperty: true },
  14: { title: "Onyx Signature Residence — Front Facade", project: "Onyx Signature Residence", projectId: "onyx-signature", category: "Signature Suites", location: "Udupi, Karnataka", aspect: "landscape", attachToProperty: false },
  15: { title: "A.R. Sattva — Daytime Completed View", project: "A.R. Sattva by Onyx", projectId: "sattva-1", category: "Signature Suites", location: "Near Vidyodaya School, Udupi", aspect: "landscape", attachToProperty: true },
  16: { title: "A.R. Sattva — Festive Illuminated Facade", project: "A.R. Sattva by Onyx", projectId: "sattva-1", category: "Signature Suites", location: "Near Vidyodaya School, Udupi", aspect: "wide", attachToProperty: true },
  17: { title: "Opulence — Sculpted Vertical Front View", project: "Opulence by Onyx", projectId: "opulence", category: "Luxury Towers", location: "Kunjibettu, Udupi", aspect: "portrait", attachToProperty: true },
  18: { title: "Riviera — Daylight Elevation Angle", project: "Riviera by Onyx", projectId: "riviera", category: "Riverfront Residences", location: "Mission Compound, Udupi", aspect: "landscape", attachToProperty: true },
  // 19 excluded (Riviera brochure graphic with text)
  20: { title: "Garden Walkway & Approach Path", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "portrait" },
  21: { title: "Grand Stilt Portico & Courtyard Entry", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "wide" },
  22: { title: "Side Driveway & Brick-Accent Facade", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "portrait" },
  23: { title: "Monochrome Exterior & Courtyard Lawn", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "wide" },
  24: { title: "Covered Stilt Parking & Facade Framing", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "portrait" },
  25: { title: "Low-Angle Completed Elevation", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "wide" },
  26: { title: "Natural Stone Stepping Path", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "portrait" },
  27: { title: "Courtyard Play Zone & Palm Grove", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "wide" },
  28: { title: "Shaded Lawn Strip & Garden Edge", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "portrait" },
  29: { title: "Landscaped Lawn & Seating Bench", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "portrait" },
  30: { title: "Rear Garden Corridor & Foliage", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "portrait" },
  31: { title: "Wide Interlock Paver Courtyard", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "wide" },
  32: { title: "Tropical Courtyard Garden & Benches", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "wide" },
  33: { title: "Canopy Shade Garden Bench", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "portrait" },
  34: { title: "Expansive Paved Compound Yard", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "wide" },
  35: { title: "Verdant Lawn Walkway", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "wide" },
  36: { title: "Completed Residence Wide Courtyard View", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "wide" },
  37: { title: "Active Structural Framing & Site Progress", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "landscape" },
  38: { title: "Finished Master Bedroom Interior", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "portrait" },
  39: { title: "Aerial Canopy Roofed Villa View", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "landscape" },
  40: { title: "Teak Wardrobe & Bedroom Suite", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "portrait" },
  // 41 excluded (lower-res dup of 40)
  42: { title: "Contemporary Tiled Bathroom Suite", project: "Completed Villas", projectId: "completed-villas", category: "Completed Villas", location: "Udupi, Karnataka", aspect: "portrait" },
};

const VIDEO_MANIFEST = {
  1:  { title: "Timber-Paneled Staircase & Foyer" },
  2:  { title: "Bedroom Suite & Study Desk" },
  3:  { title: "Spiral Chandelier Stairwell" },
  // 4 excluded (3.5s short dup of V16)
  5:  { title: "Marble Living Room & Cove Lighting" },
  6:  { title: "Living & Dining with Wood Partition" },
  7:  { title: "Open Hallway & Living Walkthrough" },
  8:  { title: "Carved Teakwood Pooja Doorway" },
  9:  { title: "Contemporary Bathroom Finish" },
  10: { title: "Pooja Doorway & Illuminated Showcase" },
  11: { title: "Bedroom Wardrobe & Warm Study Nook" },
  12: { title: "Custom Study & Wall Cabinetry" },
  13: { title: "Walk-In Shower & Stone Bath" },
  14: { title: "Fluted Wood Accent Corridor" },
  15: { title: "Master Wardrobe & Workspace Tour" },
  16: { title: "Bedroom Vanity & Window Bay" },
};

function getVideoDuration(filePath) {
  const out = execFileSync(
    "ffprobe",
    ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", filePath],
    { encoding: "utf8" }
  ).trim();
  const dur = Number(out);
  return Number.isFinite(dur) ? Number(dur.toFixed(1)) : 0;
}

function listDownloads(prefix, ext) {
  return fs
    .readdirSync(DOWNLOADS_DIR)
    .filter((f) => f.startsWith(prefix) && f.endsWith(ext))
    .sort()
    .map((f) => path.join(DOWNLOADS_DIR, f));
}

async function main() {
  const dbUrl = process.env.DATABASE_URL;
  const blobToken = process.env.BLOB_READ_WRITE_TOKEN;

  if (!dbUrl || !blobToken) {
    console.error("Missing required env vars in .env.local:");
    if (!dbUrl) console.error("  - DATABASE_URL");
    if (!blobToken) console.error("  - BLOB_READ_WRITE_TOKEN");
    process.exit(1);
  }

  const sql = neon(dbUrl);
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
  const imgs = listDownloads("WhatsApp Image 2026-12-17", ".jpeg");
  const vids = listDownloads("WhatsApp Video 2026-12-17", ".mp4");
  console.log(`Found ${imgs.length} images and ${vids.length} videos in ~/Downloads.`);

  let origImgBytes = 0;
  let optImgBytes = 0;
  let origVidBytes = 0;
  let optVidBytes = 0;

  const propGalleryAdditions = new Map();
  let sortBase = 100;

  // 1. Optimize & upload 35 photos
  const imgEntries = Object.entries(IMAGE_MANIFEST);
  for (const [idxStr, meta] of imgEntries) {
    const idx = Number(idxStr);
    const srcPath = imgs[idx - 1];
    if (!srcPath) throw new Error(`Missing image index ${idx}`);
    const id = `gal-owner-i${String(idx).padStart(2, "0")}`;
    const outPath = path.join(SCRATCH_DIR, "images", `${id}.jpg`);

    origImgBytes += fs.statSync(srcPath).size;
    execFileSync("ffmpeg", [
      "-y", "-v", "error", "-i", srcPath,
      "-vf", "scale='min(1600,iw)':-2",
      "-q:v", "4", "-map_metadata", "-1",
      outPath,
    ]);
    const buf = fs.readFileSync(outPath);
    optImgBytes += buf.length;

    const blob = await put(`onyx/archive/images/${id}.jpg`, buf, {
      access: "public",
      contentType: "image/jpeg",
      addRandomSuffix: false,
      allowOverwrite: true,
      token: blobToken,
    });

    const record = {
      id,
      title: meta.title,
      project: meta.project,
      projectId: meta.projectId,
      category: meta.category,
      location: meta.location,
      src: blob.url,
      aspect: meta.aspect,
      mediaType: "image",
    };

    await sql`
      INSERT INTO onyx_gallery_photos (id, sort_order, category, data, updated_at)
      VALUES (${id}, ${sortBase++}, ${meta.category}, ${JSON.stringify(record)}::jsonb, NOW())
      ON CONFLICT (id) DO UPDATE
      SET category = ${meta.category},
          data = ${JSON.stringify(record)}::jsonb,
          updated_at = NOW()
    `;

    if (meta.attachToProperty) {
      const arr = propGalleryAdditions.get(meta.projectId) || [];
      arr.push(blob.url);
      propGalleryAdditions.set(meta.projectId, arr);
    }

    console.log(`[IMG ${String(idx).padStart(2, "0")}] ${(buf.length / 1024).toFixed(0)}KB -> ${blob.url}`);
  }

  // 2. Optimize & upload 15 vertical videos + 15 poster JPGs
  const vidEntries = Object.entries(VIDEO_MANIFEST);
  for (const [idxStr, meta] of vidEntries) {
    const idx = Number(idxStr);
    const srcPath = vids[idx - 1];
    if (!srcPath) throw new Error(`Missing video index ${idx}`);
    const id = `gal-owner-v${String(idx).padStart(2, "0")}`;
    const outVid = path.join(SCRATCH_DIR, "videos", `${id}.mp4`);
    const outPoster = path.join(SCRATCH_DIR, "posters", `${id}.jpg`);

    const origSize = fs.statSync(srcPath).size;
    origVidBytes += origSize;
    const durationSec = getVideoDuration(srcPath);

    // Re-encode H.264 faststart + AAC 96k
    execFileSync("ffmpeg", [
      "-y", "-v", "error", "-i", srcPath,
      "-vf", "scale='min(576,iw)':-2",
      "-c:v", "libx264", "-preset", "medium", "-crf", "28",
      "-pix_fmt", "yuv420p", "-movflags", "+faststart",
      "-c:a", "aac", "-b:a", "96k",
      "-map_metadata", "-1",
      outVid,
    ]);

    // Extract poster frame at t=1.5s
    const posterTime = Math.min(1.5, Math.max(0.2, durationSec * 0.25));
    execFileSync("ffmpeg", [
      "-y", "-v", "error", "-ss", String(posterTime), "-i", srcPath,
      "-vf", "scale='min(600,iw)':-2",
      "-frames:v", "1", "-q:v", "4", "-map_metadata", "-1",
      outPoster,
    ]);

    const vidBuf = fs.readFileSync(outVid);
    const posterBuf = fs.readFileSync(outPoster);
    optVidBytes += vidBuf.length;

    const [vidBlob, posterBlob] = await Promise.all([
      put(`onyx/archive/videos/${id}.mp4`, vidBuf, {
        access: "public",
        contentType: "video/mp4",
        addRandomSuffix: false,
        allowOverwrite: true,
        token: blobToken,
      }),
      put(`onyx/archive/posters/${id}.jpg`, posterBuf, {
        access: "public",
        contentType: "image/jpeg",
        addRandomSuffix: false,
        allowOverwrite: true,
        token: blobToken,
      }),
    ]);

    const record = {
      id,
      title: meta.title,
      project: "Completed Villas",
      projectId: "completed-villas",
      category: "Completed Villas",
      location: "Udupi, Karnataka",
      src: vidBlob.url,
      poster: posterBlob.url,
      durationSec,
      aspect: "portrait",
      mediaType: "video",
    };

    await sql`
      INSERT INTO onyx_gallery_photos (id, sort_order, category, data, updated_at)
      VALUES (${id}, ${sortBase++}, ${record.category}, ${JSON.stringify(record)}::jsonb, NOW())
      ON CONFLICT (id) DO UPDATE
      SET category = ${record.category},
          data = ${JSON.stringify(record)}::jsonb,
          updated_at = NOW()
    `;

    console.log(
      `[VID ${String(idx).padStart(2, "0")}] ${(origSize / 1024 / 1024).toFixed(2)}MB -> ${(vidBuf.length / 1024 / 1024).toFixed(2)}MB (${durationSec}s) -> ${vidBlob.url}`
    );
  }

  // 3. Enrich matching onyx_properties.gallery arrays idempotently
  for (const [propId, urls] of propGalleryAdditions.entries()) {
    const rows = await sql`SELECT data FROM onyx_properties WHERE id = ${propId} LIMIT 1`;
    if (rows.length === 0) continue;
    const prop = rows[0].data;
    const existing = Array.isArray(prop.gallery) ? prop.gallery : [];
    const merged = Array.from(new Set([...existing, ...urls]));
    prop.gallery = merged;
    await sql`
      UPDATE onyx_properties
      SET data = ${JSON.stringify(prop)}::jsonb,
          updated_at = NOW()
      WHERE id = ${propId}
    `;
    console.log(`[PROP ${propId}] gallery now has ${merged.length} images (+${merged.length - existing.length} added)`);
  }

  const totalRow = await sql`SELECT COUNT(*)::int AS count FROM onyx_gallery_photos`;
  console.log("\n=== IMPORT COMPLETE ===");
  console.log(`Photos: ${(origImgBytes / 1024 / 1024).toFixed(2)}MB -> ${(optImgBytes / 1024 / 1024).toFixed(2)}MB (35 uploaded)`);
  console.log(`Videos: ${(origVidBytes / 1024 / 1024).toFixed(2)}MB -> ${(optVidBytes / 1024 / 1024).toFixed(2)}MB (15 uploaded + 15 posters)`);
  console.log(`Total rows in onyx_gallery_photos: ${totalRow[0].count}`);
}

main().catch((err) => {
  console.error("Import failed:", err);
  process.exit(1);
});
