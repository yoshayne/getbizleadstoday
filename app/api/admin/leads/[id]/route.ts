import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { isAdminSessionValid } from "@/lib/auth";
import { LEAD_STATUSES } from "@/lib/types";

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!(await isAdminSessionValid())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { id } = await params;
  const leadId = Number(id);
  if (!Number.isInteger(leadId)) {
    return NextResponse.json({ error: "Invalid lead id" }, { status: 400 });
  }

  let body: { status?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!body.status || !LEAD_STATUSES.includes(body.status as (typeof LEAD_STATUSES)[number])) {
    return NextResponse.json({ error: "Invalid status" }, { status: 400 });
  }

  const result = await pool.query(
    `UPDATE leads SET status = $1 WHERE id = $2
     RETURNING id, business_name, address, phone, email, industry, lead_quantity, status, notes, created_at`,
    [body.status, leadId]
  );

  if (result.rowCount === 0) {
    return NextResponse.json({ error: "Lead not found" }, { status: 404 });
  }

  return NextResponse.json({ lead: result.rows[0] });
}
