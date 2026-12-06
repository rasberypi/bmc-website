import { NextResponse } from "next/server";
import { Resend } from "resend";
import { site } from "@/lib/site";
import { validateConsultation, type ConsultationData } from "@/lib/validation";

/**
 * POST /api/contact
 *
 * Default backend for the consultation form (used when NEXT_PUBLIC_FORM_ENDPOINT is not set).
 * It re-validates the payload server-side and logs it to the terminal. Email via Resend
 * (`deliverLead`) switches on only once RESEND_API_KEY is set; until then nothing is emailed.
 *
 * Environment variables (see .env.example):
 *   RESEND_API_KEY   — required to send email. Without it: dev logs the lead; production returns 503.
 *   LEAD_TO_EMAIL    — inbox that receives leads. Default: site.contact.email.
 *   LEAD_FROM_EMAIL  — sender. Must be on a domain verified in Resend. Default: Resend's test
 *                      sender, which only delivers to the email address of your Resend account.
 */
export async function POST(request: Request) {
  let body: Partial<ConsultationData>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, message: "Invalid JSON" }, { status: 400 });
  }

  const data: ConsultationData = {
    firstName: String(body.firstName ?? "").trim(),
    lastName: String(body.lastName ?? "").trim(),
    email: String(body.email ?? "").trim(),
    phone: String(body.phone ?? "").trim(),
    message: String(body.message ?? "").trim(),
    smsConsent: body.smsConsent === true,
  };

  const errors = validateConsultation(data);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { success: false, message: "Please check the highlighted fields.", errors },
      { status: 400 },
    );
  }

  if (!process.env.RESEND_API_KEY) {
    if (process.env.NODE_ENV !== "production") {
      // Local development: keep the form testable without an API key.
      console.log("[contact] New contact form submission (not emailed: RESEND_API_KEY not set):", lead(data));
      return NextResponse.json({ success: true, message: "Message received successfully" }, { status: 200 });
    }
    // Production: never pretend a lead was delivered when it wasn't.
    console.error("[contact] RESEND_API_KEY is not set — cannot email lead", lead(data));
    return NextResponse.json({ success: false, message: "Email is not configured" }, { status: 503 });
  }

  try {
    await deliverLead(data);
  } catch (err) {
    // Log the lead too, so it can be recovered from the server logs if sending fails.
    console.error("[contact] delivery failed", err, lead(data));
    return NextResponse.json({ success: false, message: "Could not deliver message" }, { status: 502 });
  }

  return NextResponse.json({ success: true, message: "Message sent successfully" }, { status: 200 });
}

/** The lead plus a consent timestamp. Keep a record of SMS consent for compliance. */
function lead(data: ConsultationData) {
  return { ...data, smsConsentAt: data.smsConsent ? new Date().toISOString() : null };
}

/** Emails the lead to the business inbox. Replying to the email goes straight to the visitor. */
async function deliverLead(data: ConsultationData) {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const to = process.env.LEAD_TO_EMAIL || site.contact.email;
  const from = process.env.LEAD_FROM_EMAIL || "BMC Digital Website <onboarding@resend.dev>";
  const { smsConsentAt } = lead(data);
  const fullName = `${data.firstName} ${data.lastName}`;
  const submittedAt = new Date().toLocaleString("en-US", { timeZone: "America/Los_Angeles" });

  const rows: [string, string][] = [
    ["Name", fullName],
    ["Email", data.email],
    ["Phone", data.phone],
    ["SMS consent", smsConsentAt ? `Yes (given ${smsConsentAt})` : "No"],
    ["Submitted", `${submittedAt} (Pacific)`],
  ];
  const message = data.message || "(no message)";

  const text = [
    "New consultation request from the website",
    "",
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    "Message:",
    message,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html><body style="margin:0;background:#f4f6fa;font-family:Arial,Helvetica,sans-serif;color:#0a1a31">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:24px 12px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #d6e1f1">
        <tr><td style="background:#0a1a31;padding:20px 24px;color:#ffffff;font-size:18px;font-weight:bold">
          New consultation request
        </td></tr>
        <tr><td style="padding:20px 24px">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px">
            ${rows
              .map(
                ([k, v]) =>
                  `<tr><td style="padding:6px 12px 6px 0;color:#5b6b85;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:6px 0;font-weight:bold">${escapeHtml(v)}</td></tr>`,
              )
              .join("")}
          </table>
          <p style="margin:20px 0 6px;color:#5b6b85;font-size:14px">Message</p>
          <div style="white-space:pre-wrap;background:#f4f6fa;border-radius:8px;padding:12px 14px;font-size:14px;line-height:1.5">${escapeHtml(message)}</div>
          <p style="margin:20px 0 0;font-size:12px;color:#8a97ad">Reply to this email to respond to ${escapeHtml(fullName)} directly.</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body></html>`;

  // The SDK reports failures in `error` instead of throwing, so check it explicitly.
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: data.email,
    subject: `New Contact Form Submission from ${fullName}`.replace(/[\r\n]+/g, " "),
    text,
    html,
  });
  if (error) throw new Error(`Resend: ${error.name}: ${error.message}`);
}

/** Visitors' input goes into the HTML email, so escape it. */
function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
