import { Resend } from "resend";
import type { ContactEnquiryValues } from "@/lib/contact-schema";
import { escapeHtml, sanitizeHeaderValue } from "@/lib/security/request-guards";

export interface EmailDeliveryConfig {
  readonly apiKey: string;
  readonly fromEmail: string;
  readonly toEmail: string;
}

export type SendContactEmailResult =
  | { readonly ok: true; readonly autoReplySent: boolean }
  | { readonly ok: false; readonly reason: "not_configured" | "provider_error" };

export function getEmailConfig(): EmailDeliveryConfig | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();

  if (!apiKey || !fromEmail || !toEmail) {
    return null;
  }

  return { apiKey, fromEmail, toEmail };
}

function buildAdminEmailContent(
  enquiry: ContactEnquiryValues,
  submittedAtIso: string,
): { html: string; text: string } {
  const safeName = escapeHtml(enquiry.fullName);
  const safeEmail = escapeHtml(enquiry.email);
  const safePhone = enquiry.phone ? escapeHtml(enquiry.phone) : null;
  const safeCompany = enquiry.company ? escapeHtml(enquiry.company) : null;
  const safeService = escapeHtml(enquiry.service);
  const safeBudget = enquiry.budget ? escapeHtml(enquiry.budget) : null;
  const safeMethod = enquiry.preferredContact
    ? escapeHtml(enquiry.preferredContact)
    : "Not specified";
  const safeDescription = escapeHtml(enquiry.description).replaceAll(
    "\n",
    "<br />",
  );
  const safeTimestamp = escapeHtml(submittedAtIso);

  const row = (label: string, value: string) => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #E5E8EF;color:#656D7D;font-size:13px;width:170px;vertical-align:top;">${label}</td>
      <td style="padding:10px 0;border-bottom:1px solid #E5E8EF;color:#151A27;font-size:14px;font-weight:500;">${value}</td>
    </tr>
  `;

  const html = `
    <!DOCTYPE html>
    <html lang="en">
      <body style="margin:0;padding:24px;background-color:#F4F6FA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#151A27;">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E5E8EF;border-radius:8px;overflow:hidden;">
          <tr>
            <td style="background-color:#080D1B;padding:24px 28px;color:#FFFFFF;">
              <p style="margin:0;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#4D8DFF;">GOKIVERSE</p>
              <h1 style="margin:8px 0 0;font-size:20px;font-weight:600;line-height:1.3;">New Project Enquiry</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:24px 28px;">
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
                ${row("Name", safeName)}
                ${row("Email", safeEmail)}
                ${safePhone ? row("Phone", safePhone) : ""}
                ${safeCompany ? row("Company", safeCompany) : ""}
                ${row("Service Required", safeService)}
                ${safeBudget ? row("Estimated Budget", safeBudget) : ""}
                ${row("Preferred Contact", safeMethod)}
                ${row("Submitted At", safeTimestamp)}
              </table>

              <div style="margin-top:24px;">
                <p style="margin:0 0 8px;font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#656D7D;">Project Description</p>
                <div style="padding:16px;background-color:#F4F6FA;border:1px solid #E5E8EF;border-radius:6px;font-size:14px;line-height:1.6;color:#151A27;">
                  ${safeDescription}
                </div>
              </div>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `.trim();

  const textLines = [
    "New Project Enquiry — GOKIVERSE",
    "--------------------------------",
    `Name: ${enquiry.fullName}`,
    `Email: ${enquiry.email}`,
    enquiry.phone ? `Phone: ${enquiry.phone}` : null,
    enquiry.company ? `Company: ${enquiry.company}` : null,
    `Service Required: ${enquiry.service}`,
    enquiry.budget ? `Estimated Budget: ${enquiry.budget}` : null,
    `Preferred Contact: ${enquiry.preferredContact || "Not specified"}`,
    `Submitted At: ${submittedAtIso}`,
    "",
    "Project Description:",
    enquiry.description,
  ].filter((line): line is string => line !== null);

  return { html, text: textLines.join("\n") };
}

function buildAutoReplyContent(fullName: string): {
  html: string;
  text: string;
} {
  const safeName = escapeHtml(fullName);

  const html = `
    <!DOCTYPE html>
    <html lang="en">
      <body style="margin:0;padding:24px;background-color:#F4F6FA;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#151A27;">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:600px;margin:0 auto;background-color:#FFFFFF;border:1px solid #E5E8EF;border-radius:8px;overflow:hidden;">
          <tr>
            <td style="background-color:#080D1B;padding:24px 28px;color:#FFFFFF;">
              <p style="margin:0;font-size:12px;letter-spacing:0.12em;text-transform:uppercase;color:#4D8DFF;">GOKIVERSE</p>
              <h1 style="margin:8px 0 0;font-size:20px;font-weight:600;line-height:1.3;">We&apos;ve Received Your Enquiry</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;font-size:15px;line-height:1.65;color:#151A27;">
              <p style="margin:0 0 16px;">Hi ${safeName},</p>
              <p style="margin:0 0 16px;">Thank you for reaching out to GOKIVERSE.</p>
              <p style="margin:0 0 16px;">We&apos;ve received your project enquiry and appreciate your interest in working with us.</p>
              <p style="margin:0 0 24px;">Our team will review the information and get back to you through your preferred contact channel.</p>
              <p style="margin:0;">Thank you,<br /><strong>Team GOKIVERSE</strong></p>
            </td>
          </tr>
        </table>
      </body>
    </html>
  `.trim();

  const text = [
    `Hi ${fullName},`,
    "",
    "Thank you for reaching out to GOKIVERSE.",
    "",
    "We've received your project enquiry and appreciate your interest in working with us.",
    "",
    "Our team will review the information and get back to you through your preferred contact channel.",
    "",
    "Thank you,",
    "Team GOKIVERSE",
  ].join("\n");

  return { html, text };
}

export async function sendContactEmails(
  enquiry: ContactEnquiryValues,
): Promise<SendContactEmailResult> {
  const config = getEmailConfig();
  if (!config) {
    return { ok: false, reason: "not_configured" };
  }

  const resend = new Resend(config.apiKey);
  const submittedAtIso = new Date().toISOString();
  const safeReplyTo = sanitizeHeaderValue(enquiry.email);
  const adminContent = buildAdminEmailContent(enquiry, submittedAtIso);

  try {
    const adminResult = await resend.emails.send({
      from: config.fromEmail,
      to: config.toEmail,
      replyTo: safeReplyTo,
      subject: "New Project Enquiry — GOKIVERSE",
      html: adminContent.html,
      text: adminContent.text,
    });

    if (adminResult.error) {
      console.error("[contact-email] Admin notification failed.");
      return { ok: false, reason: "provider_error" };
    }
  } catch {
    console.error("[contact-email] Admin notification threw an error.");
    return { ok: false, reason: "provider_error" };
  }

  // Optional auto-reply — failure must not invalidate an accepted admin notification
  let autoReplySent = false;
  try {
    const replyContent = buildAutoReplyContent(enquiry.fullName);
    const replyResult = await resend.emails.send({
      from: config.fromEmail,
      to: safeReplyTo,
      subject: "We've Received Your Enquiry — GOKIVERSE",
      html: replyContent.html,
      text: replyContent.text,
    });
    autoReplySent = !replyResult.error;
    if (replyResult.error) {
      console.warn("[contact-email] Auto-reply failed.");
    }
  } catch {
    console.warn("[contact-email] Auto-reply threw an error.");
  }

  return { ok: true, autoReplySent };
}
