import { NextRequest, NextResponse } from "next/server";
import type { GalleryPhoto } from "@/data/properties";
import { isAdminAuthenticated } from "@/lib/auth";
import { revalidateAllPublicRoutes } from "@/lib/cms";
import { ensureSchemaAndSeed, getSql } from "@/lib/db";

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
  const rows = await sql`
    SELECT id, data FROM onyx_gallery_photos
    ORDER BY sort_order ASC, updated_at DESC
  `;
  return NextResponse.json({
    photos: rows.map((r) => r.data as GalleryPhoto),
  });
}

export async function POST(req: NextRequest) {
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
    const body = (await req.json()) as Partial<GalleryPhoto>;
    if (!body.src?.trim() || !body.title?.trim()) {
      return NextResponse.json(
        { error: "Title and image source are required." },
        { status: 400 }
      );
    }

    const id = body.id?.trim() || `gal-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const photo: GalleryPhoto = {
      id,
      title: body.title.trim(),
      project: body.project?.trim() || "Onyx Assets LLP",
      projectId: body.projectId?.trim() || "general",
      category: body.category || "Completed Villas",
      location: body.location?.trim() || "Udupi, Karnataka",
      src: body.src.trim(),
      aspect: body.aspect || "landscape",
      mediaType: body.mediaType === "video" ? "video" : "image",
      ...(body.poster ? { poster: body.poster.trim() } : {}),
      ...(typeof body.durationSec === "number"
        ? { durationSec: body.durationSec }
        : {}),
    };

    const minOrder = await sql`
      SELECT COALESCE(MIN(sort_order), 1)::int - 1 AS first_order FROM onyx_gallery_photos
    `;
    const firstOrder = minOrder[0]?.first_order ?? 0;

    await sql`
      INSERT INTO onyx_gallery_photos (id, sort_order, category, data, updated_at)
      VALUES (${photo.id}, ${firstOrder}, ${photo.category}, ${JSON.stringify(photo)}::jsonb, NOW())
    `;

    revalidateAllPublicRoutes();
    return NextResponse.json({ photo }, { status: 201 });
  } catch (err) {
    console.error("POST /api/admin/gallery error:", err);
    return NextResponse.json(
      { error: "Failed to add gallery photo." },
      { status: 500 }
    );
  }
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
    const body = (await req.json()) as GalleryPhoto;
    if (!body.id || !body.src?.trim() || !body.title?.trim()) {
      return NextResponse.json(
        { error: "Photo id, title, and src are required." },
        { status: 400 }
      );
    }

    const updated: GalleryPhoto = {
      id: body.id,
      title: body.title.trim(),
      project: body.project?.trim() || "Onyx Assets LLP",
      projectId: body.projectId?.trim() || "general",
      category: body.category || "Completed Villas",
      location: body.location?.trim() || "Udupi, Karnataka",
      src: body.src.trim(),
      aspect: body.aspect || "landscape",
      mediaType: body.mediaType === "video" ? "video" : "image",
      ...(body.poster ? { poster: body.poster.trim() } : {}),
      ...(typeof body.durationSec === "number"
        ? { durationSec: body.durationSec }
        : {}),
    };

    await sql`
      UPDATE onyx_gallery_photos
      SET category = ${updated.category},
          data = ${JSON.stringify(updated)}::jsonb,
          updated_at = NOW()
      WHERE id = ${updated.id}
    `;

    revalidateAllPublicRoutes();
    return NextResponse.json({ photo: updated });
  } catch (err) {
    console.error("PUT /api/admin/gallery error:", err);
    return NextResponse.json(
      { error: "Failed to update gallery photo." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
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
    const id = req.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing id." }, { status: 400 });
    }
    await ensureSchemaAndSeed();
    await sql`DELETE FROM onyx_gallery_photos WHERE id = ${id}`;
    revalidateAllPublicRoutes();
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/admin/gallery error:", err);
    return NextResponse.json(
      { error: "Failed to delete gallery photo." },
      { status: 500 }
    );
  }
}
