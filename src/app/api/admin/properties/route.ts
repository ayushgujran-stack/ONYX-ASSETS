import { NextRequest, NextResponse } from "next/server";
import type { Property } from "@/data/properties";
import { isAdminAuthenticated } from "@/lib/auth";
import { revalidateAllPublicRoutes } from "@/lib/cms";
import { ensureSchemaAndSeed, getSql } from "@/lib/db";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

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
    SELECT id, sort_order, data, updated_at
    FROM onyx_properties
    ORDER BY sort_order ASC, updated_at DESC
  `;
  return NextResponse.json({
    properties: rows.map((r) => r.data as Property),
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
    const body = (await req.json()) as Partial<Property>;
    if (!body.name?.trim()) {
      return NextResponse.json(
        { error: "Property name is required." },
        { status: 400 }
      );
    }

    const id = body.id?.trim() ? slugify(body.id) : slugify(body.name);

    const property: Property = {
      id,
      name: body.name.trim(),
      tagline: body.tagline?.trim() || "Luxury residential development by Onyx.",
      category: body.category || "tower",
      projectPhase: body.projectPhase || "ongoing",
      status: body.status || "Ongoing",
      location: body.location?.trim() || "Udupi, Karnataka",
      mapQuery: body.mapQuery?.trim() || undefined,
      googleMapsUrl: body.googleMapsUrl?.trim() || undefined,
      area: body.area?.trim() || "1,100 – 1,900 sq.ft",
      units: body.units?.trim() || "2, 3 & 4 BHK Residences",
      totalUnits: body.totalUnits?.trim() || "Limited Edition Residences",
      possession: body.possession?.trim() || "TBA",
      landParcel: body.landParcel?.trim() || undefined,
      reraId: body.reraId?.trim() || undefined,
      reraUrl: body.reraUrl?.trim() || undefined,
      description: body.description?.trim() || "",
      image: body.image?.trim() || "/assets/projects/opulence/elevation-day.jpg",
      gallery: Array.isArray(body.gallery) ? body.gallery : [],
      floorPlanImage: body.floorPlanImage?.trim() || undefined,
      floorPlans: Array.isArray(body.floorPlans) ? body.floorPlans : [],
      unitPlans: Array.isArray(body.unitPlans) ? body.unitPlans : [],
      proximities: Array.isArray(body.proximities) ? body.proximities : [],
      specifications: Array.isArray(body.specifications)
        ? body.specifications
        : [],
      approvedBanks: Array.isArray(body.approvedBanks)
        ? body.approvedBanks
        : ["SBI", "HDFC Bank", "ICICI Bank"],
      architect: body.architect?.trim() || "Onyx Design Atelier",
      legalAdvisor: body.legalAdvisor?.trim() || "RERA Compliant Advisory",
      features: Array.isArray(body.features) ? body.features : [],
      brochureUrl: body.brochureUrl?.trim() || undefined,
      price: body.price?.trim() || undefined,
    };

    const maxOrder = await sql`
      SELECT COALESCE(MAX(sort_order), -1)::int + 1 AS next_order FROM onyx_properties
    `;
    const nextOrder = maxOrder[0]?.next_order ?? 0;

    await sql`
      INSERT INTO onyx_properties (id, slug, sort_order, phase, data, updated_at)
      VALUES (${property.id}, ${property.id}, ${nextOrder}, ${property.projectPhase}, ${JSON.stringify(property)}::jsonb, NOW())
    `;

    revalidateAllPublicRoutes();
    return NextResponse.json({ property }, { status: 201 });
  } catch (err) {
    console.error("POST /api/admin/properties error:", err);
    return NextResponse.json(
      { error: "Failed to create property. Ensure ID/slug is unique." },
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
    const body = (await req.json()) as Property;
    if (!body.id || !body.name?.trim()) {
      return NextResponse.json(
        { error: "Property id and name are required." },
        { status: 400 }
      );
    }

    const updated: Property = {
      ...body,
      id: slugify(body.id),
      name: body.name.trim(),
    };

    await sql`
      UPDATE onyx_properties
      SET slug = ${updated.id},
          phase = ${updated.projectPhase},
          data = ${JSON.stringify(updated)}::jsonb,
          updated_at = NOW()
      WHERE id = ${updated.id}
    `;

    revalidateAllPublicRoutes();
    return NextResponse.json({ property: updated });
  } catch (err) {
    console.error("PUT /api/admin/properties error:", err);
    return NextResponse.json(
      { error: "Failed to update property." },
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
    await sql`DELETE FROM onyx_properties WHERE id = ${id}`;
    revalidateAllPublicRoutes();
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/admin/properties error:", err);
    return NextResponse.json(
      { error: "Failed to delete property." },
      { status: 500 }
    );
  }
}
