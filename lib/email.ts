import type { LeadInput } from "./types";
import { getSiteUrl } from "./site";

const BREVO_ENDPOINT = "https://api.brevo.com/v3/smtp/email";

async function sendEmail(payload: Record<string, unknown>): Promise<void> {
  const apiKey = process.env.BREVO_API_KEY;
  if (!apiKey) {
    console.error("BREVO_API_KEY is not set — skipping email send");
    return;
  }

  const res = await fetch(BREVO_ENDPOINT, {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Brevo API error ${res.status}: ${body}`);
  }
}

function sender() {
  return {
    name: process.env.BREVO_SENDER_NAME ?? "Simply Devine Enterprises",
    email: process.env.BREVO_SENDER_EMAIL ?? "",
  };
}

export async function sendOwnerAlert(lead: LeadInput): Promise<void> {
  const notifyEmail = process.env.NOTIFY_EMAIL;
  if (!notifyEmail) {
    console.error("NOTIFY_EMAIL is not set — skipping owner alert");
    return;
  }
  const siteUrl = getSiteUrl();

  await sendEmail({
    sender: sender(),
    to: [{ email: notifyEmail }],
    replyTo: { email: lead.email },
    subject: `New Lead Request — ${lead.business_name} (${lead.lead_quantity})`,
    htmlContent: `
      <h2>New Lead Request</h2>
      <p><strong>Business Name:</strong> ${escapeHtml(lead.business_name)}</p>
      <p><strong>Address:</strong> ${escapeHtml(lead.address)}</p>
      <p><strong>Phone:</strong> ${escapeHtml(lead.phone)}</p>
      <p><strong>Email:</strong> ${escapeHtml(lead.email)}</p>
      <p><strong>Industry:</strong> ${escapeHtml(lead.industry)}</p>
      <p><strong>Number of Leads:</strong> ${escapeHtml(lead.lead_quantity)}</p>
      <p><a href="${siteUrl}/admin">View in admin dashboard</a></p>
    `,
  });
}

export async function sendClientAutoReply(lead: LeadInput): Promise<void> {
  await sendEmail({
    sender: sender(),
    to: [{ email: lead.email }],
    subject: "We received your lead request — Simply Devine Enterprises",
    htmlContent: `
      <h2>Thanks for reaching out, ${escapeHtml(lead.business_name)}!</h2>
      <p>We've received your request for <strong>${escapeHtml(lead.lead_quantity)}</strong> in the
      <strong>${escapeHtml(lead.industry)}</strong> industry.</p>
      <p>Someone from our team will contact you within <strong>2 hours</strong> to discuss your
      lead request, and you can expect your leads delivered within <strong>48 hours</strong>.</p>
      <p>— Simply Devine Enterprises</p>
    `,
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
