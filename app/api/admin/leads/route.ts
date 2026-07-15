import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { isAdminSessionValid } from "@/lib/auth";

export async function GET() {
  if (!(await isAdminSessionValid())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const result = await pool.query(
    `SELECT id, business_name, address, phone, email, industry, lead_quantity, status, notes, created_at
     FROM leads
     ORDER BY created_at DESC`
  );

  return NextResponse.json({ leads: result.rows });
}
