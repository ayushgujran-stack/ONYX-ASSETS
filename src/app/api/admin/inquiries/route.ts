import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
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
    SELECT id, name, phone, email, project, visit_type, preferred_date, preferred_time, message, status, notes, created_at
    FROM onyx_inquiries
    ORDER BY created_at DESC
  `;
  return NextResponse.json({ inquiries: rows });
}

export async function PATCH(req: NextRequest) {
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
    const body = await req.json();
    const id = String(body?.id ?? "");
    const status = String(body?.status ?? "new");
    const notes = body?.notes !== undefined ? String(body.notes) : null;

    if (!id) {
      return NextResponse.json({ error: "Missing inquiry id." }, { status: 400 });
    }

    await ensureSchemaAndSeed();
    await sql`
      UPDATE onyx_inquiries
      SET status = ${status},
          notes = COALESCE(${notes}, notes)
      WHERE id = ${id}
    `;

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("PATCH /api/admin/inquiries error:", err);
    return NextResponse.json(
      { error: "Failed to update inquiry." },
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
    await sql`DELETE FROM onyx_inquiries WHERE id = ${id}`;
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/admin/inquiries error:", err);
    return NextResponse.json(
      { error: "Failed to delete inquiry." },
      { status: 500 }
    );
  }
}
