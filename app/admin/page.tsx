import { isAdminSessionValid } from "@/lib/auth";
import { pool } from "@/lib/db";
import type { Lead } from "@/lib/types";
import AdminLogin from "./AdminLogin";
import LeadTable from "./LeadTable";
import LogoutButton from "./LogoutButton";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authed = await isAdminSessionValid();

  if (!authed) {
    return <AdminLogin />;
  }

  const result = await pool.query(
    `SELECT id, business_name, address, phone, email, industry, lead_quantity, status, notes, created_at
     FROM leads
     ORDER BY created_at DESC`
  );
  const leads = result.rows as Lead[];

  return (
    <div className="admin-shell">
      <div className="admin-topbar">
        <div className="wrap">
          <h1>Simply Devine — Lead Dashboard</h1>
          <LogoutButton />
        </div>
      </div>
      <main className="admin-main">
        <div className="wrap">
          <LeadTable initialLeads={leads} />
        </div>
      </main>
    </div>
  );
}
