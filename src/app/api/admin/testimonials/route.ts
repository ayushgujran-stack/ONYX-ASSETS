import { NextRequest, NextResponse } from "next/server";
import type { ClientTestimonial } from "@/data/properties";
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
    SELECT id, data FROM onyx_testimonials
    ORDER BY sort_order ASC, updated_at DESC
  `;
  return NextResponse.json({
    testimonials: rows.map((r) => ({
      ...(r.data as ClientTestimonial),
      id: String(r.id),
    })),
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
    const body = (await req.json()) as Partial<ClientTestimonial>;
    if (!body.name?.trim() || !body.quote?.trim()) {
      return NextResponse.json(
        { error: "Client name and quote are required." },
        { status: 400 }
      );
    }

    const id = `testimonial-${Date.now().toString(36)}`;
    const item: ClientTestimonial = {
      name: body.name.trim(),
      tenure: body.tenure?.trim() || "Homeowner, Onyx Assets LLP",
      headline: body.headline?.trim() || "A landmark residential experience.",
      quote: body.quote.trim(),
    };

    const maxOrder = await sql`
      SELECT COALESCE(MAX(sort_order), -1)::int + 1 AS next_order FROM onyx_testimonials
    `;
    const nextOrder = maxOrder[0]?.next_order ?? 0;

    await sql`
      INSERT INTO onyx_testimonials (id, sort_order, data, updated_at)
      VALUES (${id}, ${nextOrder}, ${JSON.stringify(item)}::jsonb, NOW())
    `;

    revalidateAllPublicRoutes();
    return NextResponse.json({ testimonial: { ...item, id } }, { status: 201 });
  } catch (err) {
    console.error("POST /api/admin/testimonials error:", err);
    return NextResponse.json(
      { error: "Failed to create testimonial." },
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
    const body = (await req.json()) as ClientTestimonial & { id?: string };
    if (!body.id || !body.name?.trim() || !body.quote?.trim()) {
      return NextResponse.json(
        { error: "Id, client name, and quote are required." },
        { status: 400 }
      );
    }

    const item: ClientTestimonial = {
      name: body.name.trim(),
      tenure: body.tenure?.trim() || "",
      headline: body.headline?.trim() || "",
      quote: body.quote.trim(),
    };

    await sql`
      UPDATE onyx_testimonials
      SET data = ${JSON.stringify(item)}::jsonb,
          updated_at = NOW()
      WHERE id = ${body.id}
    `;

    revalidateAllPublicRoutes();
    return NextResponse.json({ testimonial: { ...item, id: body.id } });
  } catch (err) {
    console.error("PUT /api/admin/testimonials error:", err);
    return NextResponse.json(
      { error: "Failed to update testimonial." },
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
    await sql`DELETE FROM onyx_testimonials WHERE id = ${id}`;
    revalidateAllPublicRoutes();
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/admin/testimonials error:", err);
    return NextResponse.json(
      { error: "Failed to delete testimonial." },
      { status: 500 }
    );
  }
}
