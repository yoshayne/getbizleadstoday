"use client";

import { Fragment, useState } from "react";
import type { Lead, LeadStatus } from "@/lib/types";
import { LEAD_STATUSES } from "@/lib/types";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatPhone(phone: string): string {
  const digits = phone.replace(/\D/g, "");
  if (digits.length === 10) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return phone;
}

export default function LeadTable({ initialLeads }: { initialLeads: Lead[] }) {
  const [leads, setLeads] = useState<Lead[]>(initialLeads);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  async function updateStatus(id: number, status: LeadStatus) {
    setUpdatingId(id);
    try {
      const res = await fetch(`/api/admin/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        const data = await res.json();
        setLeads((prev) => prev.map((l) => (l.id === id ? data.lead : l)));
      }
    } finally {
      setUpdatingId(null);
    }
  }

  if (leads.length === 0) {
    return (
      <div className="admin-table-wrap">
        <div className="admin-empty">No lead requests yet.</div>
      </div>
    );
  }

  return (
    <div className="admin-table-wrap">
      <table className="leads">
        <thead>
          <tr>
            <th>Date</th>
            <th>Business</th>
            <th>Industry</th>
            <th>Quantity</th>
            <th>Phone</th>
            <th>Email</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {leads.map((lead) => (
            <Fragment key={lead.id}>
              <tr
                className={expandedId === lead.id ? "expanded" : ""}
                onClick={() => setExpandedId(expandedId === lead.id ? null : lead.id)}
              >
                <td>{formatDate(lead.created_at)}</td>
                <td>{lead.business_name}</td>
                <td>{lead.industry}</td>
                <td>{lead.lead_quantity}</td>
                <td>{formatPhone(lead.phone)}</td>
                <td>{lead.email}</td>
                <td onClick={(e) => e.stopPropagation()}>
                  <select
                    className="status-select"
                    value={lead.status}
                    disabled={updatingId === lead.id}
                    onChange={(e) => updateStatus(lead.id, e.target.value as LeadStatus)}
                  >
                    {LEAD_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
              {expandedId === lead.id && (
                <tr className="detail-row">
                  <td colSpan={7}>
                    <dl className="detail-grid">
                      <div>
                        <dt>Address</dt>
                        <dd>{lead.address}</dd>
                      </div>
                      <div>
                        <dt>Notes</dt>
                        <dd>{lead.notes || "—"}</dd>
                      </div>
                    </dl>
                  </td>
                </tr>
              )}
            </Fragment>
          ))}
        </tbody>
      </table>
    </div>
  );
}
