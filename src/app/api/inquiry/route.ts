import { NextRequest, NextResponse } from "next/server";
import { appendFile } from "fs/promises";
import { ensureSchemaAndSeed, getSql } from "@/lib/db";
import { DEFAULT_CONTACT_SETTINGS, type SiteContactSettings } from "@/lib/cms-defaults";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const name = body.name;
    const phone = body.phone;
    const email = body.email;
    const project = body.project || body.residence;
    const visitType = body.visitType || body.format;
    const preferredDate = body.preferredDate || body.date;
    const preferredTime = body.preferredTime || body.timeOfDay;
    const message = body.message || body.notes;

    if (!name || !phone || !project) {
      return NextResponse.json(
        { error: "Name, phone number, and project selection are required." },
        { status: 400 }
      );
    }

    const inquiryId = `inq-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const inquiry = {
      id: inquiryId,
      name: String(name).trim(),
      phone: String(phone).trim(),
      email: email ? String(email).trim() : "",
      project: String(project).trim(),
      visitType: visitType ? String(visitType).trim() : "Private Walkthrough",
      preferredDate: preferredDate ? String(preferredDate).trim() : "",
      preferredTime: preferredTime ? String(preferredTime).trim() : "",
      message: message ? String(message).trim() : "",
      receivedAt: new Date().toISOString(),
    };

    let whatsappPhone = DEFAULT_CONTACT_SETTINGS.whatsappPhone;

    // 1. Persist to Neon Postgres
    const sql = getSql();
    if (sql) {
      try {
        await ensureSchemaAndSeed();
        await sql`
          INSERT INTO onyx_inquiries (id, name, phone, email, project, visit_type, preferred_date, preferred_time, message, status)
          VALUES (
            ${inquiry.id},
            ${inquiry.name},
            ${inquiry.phone},
            ${inquiry.email},
            ${inquiry.project},
            ${inquiry.visitType},
            ${inquiry.preferredDate},
            ${inquiry.preferredTime},
            ${inquiry.message},
            'new'
          )
        `;
        const contactRows = await sql`
          SELECT value FROM onyx_site_settings WHERE key = 'contact' LIMIT 1
        `;
        if (contactRows[0]?.value) {
          const contact = contactRows[0].value as SiteContactSettings;
          if (contact.whatsappPhone) {
            whatsappPhone = contact.whatsappPhone.replace(/\D/g, "") || whatsappPhone;
          }
        }
      } catch (dbErr) {
        console.error("Failed to save inquiry in Neon:", dbErr);
      }
    }

    // 2. If RESEND_API_KEY is set, send email via Resend
    if (process.env.RESEND_API_KEY) {
      const toEmail = process.env.INQUIRY_TO_EMAIL || "onyxassets@outlook.com";
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Onyx Advisory <onboarding@resend.dev>",
          to: [toEmail],
          subject: `New Inquiry: ${inquiry.project} — ${inquiry.name}`,
          html: `
            <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; color: #141416;">
              <h2 style="border-bottom: 1px solid #e5e5e5; padding-bottom: 12px;">New Private Consultation Request</h2>
              <p><strong>Project of Interest:</strong> ${inquiry.project}</p>
              <p><strong>Client Name:</strong> ${inquiry.name}</p>
              <p><strong>Phone / WhatsApp:</strong> ${inquiry.phone}</p>
              <p><strong>Email:</strong> ${inquiry.email || "Not provided"}</p>
              <p><strong>Visit Format:</strong> ${inquiry.visitType}</p>
              <p><strong>Preferred Date:</strong> ${inquiry.preferredDate || "Flexible"}</p>
              <p><strong>Preferred Time:</strong> ${inquiry.preferredTime || "Flexible"}</p>
              <p><strong>Notes:</strong> ${inquiry.message || "None"}</p>
              <p style="font-size: 12px; color: #888; margin-top: 24px;">Submitted at ${inquiry.receivedAt}</p>
            </div>
          `,
        }),
      });
    } else if (process.env.INQUIRY_WEBHOOK_URL) {
      await fetch(process.env.INQUIRY_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiry),
      });
    } else {
      await appendFile(
        "/tmp/onyx_inquiries.jsonl",
        JSON.stringify(inquiry) + "\n",
        "utf-8"
      ).catch(() => {});
    }

    const waText = encodeURIComponent(
      `Hello Onyx Assets LLP, I would like to schedule a private viewing / receive specifications for your project.\n\n*Project:* ${inquiry.project}\n*Client Name:* ${inquiry.name}\n*Phone:* ${inquiry.phone}${inquiry.email ? `\n*Email:* ${inquiry.email}` : ""}\n*Preferred Format:* ${inquiry.visitType}${inquiry.preferredDate ? `\n*Preferred Date:* ${inquiry.preferredDate}` : ""}${inquiry.preferredTime ? `\n*Preferred Window:* ${inquiry.preferredTime}` : ""}${inquiry.message ? `\n*Notes:* ${inquiry.message}` : ""}`
    );

    return NextResponse.json({
      success: true,
      id: inquiry.id,
      whatsappUrl: `https://wa.me/${whatsappPhone}?text=${waText}`,
    });
  } catch (err) {
    console.error("Inquiry error:", err);
    return NextResponse.json(
      { error: "Unable to process inquiry at this moment." },
      { status: 500 }
    );
  }
}
