import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { sendClientAutoReply, sendOwnerAlert } from "@/lib/email";
import { validateLead } from "@/lib/validation";
import type { LeadInput } from "@/lib/types";

export async function POST(request: NextRequest) {
  let body: Partial<LeadInput>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  // Honeypot: bots fill this hidden field. Pretend success, discard silently.
  if (body.website) {
    return NextResponse.json({ success: true });
  }

  const errors = validateLead(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ errors }, { status: 400 });
  }

  const lead: LeadInput = {
    business_name: body.business_name!.trim(),
    address: body.address!.trim(),
    phone: body.phone!.trim(),
    email: body.email!.trim(),
    industry: body.industry!,
    lead_quantity: body.lead_quantity!,
  };

  try {
    await pool.query(
      `INSERT INTO leads (business_name, address, phone, email, industry, lead_quantity)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [lead.business_name, lead.address, lead.phone, lead.email, lead.industry, lead.lead_quantity]
    );
  } catch (err) {
    console.error("Failed to insert lead:", err);
    return NextResponse.json(
      { error: "We couldn't save your request. Please call us directly." },
      { status: 500 }
    );
  }

  try {
    await Promise.all([sendOwnerAlert(lead), sendClientAutoReply(lead)]);
  } catch (err) {
    console.error("Failed to send lead emails:", err);
  }

  return NextResponse.json({ success: true });
}
