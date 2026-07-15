"use client";

import { useState, type FormEvent } from "react";
import { INDUSTRIES, LEAD_QUANTITIES, type LeadFieldErrors, type LeadInput } from "@/lib/types";
import { validateLead } from "@/lib/validation";

const EMPTY_FORM: LeadInput = {
  business_name: "",
  address: "",
  phone: "",
  email: "",
  industry: "",
  lead_quantity: "",
  website: "",
};

export default function LeadForm() {
  const [form, setForm] = useState<LeadInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<LeadFieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  function update<K extends keyof LeadInput>(key: K, value: LeadInput[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (submitting) return;

    const fieldErrors = validateLead(form);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    setSubmitting(true);
    setServerError(null);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        if (data?.errors) {
          setErrors(data.errors);
        } else {
          setServerError(
            "Something went wrong submitting your request. Please call us at (803) 719-3198 and we'll take care of it."
          );
        }
        return;
      }

      setSubmitted(true);
    } catch {
      setServerError(
        "Something went wrong submitting your request. Please call us at (803) 719-3198 and we'll take care of it."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="grow" id="request">
      <div className="wrap grow-grid">
        <div>
          <div className="grow-head">
            <span className="grow-icon">
              <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="8" r="2.6" />
                <circle cx="16.5" cy="9" r="2.1" />
                <path d="M3.5 18.5v-2.4A3.4 3.4 0 017 13h4a3.4 3.4 0 013.5 3.1v2.4M15.5 13.2h1.6a3.2 3.2 0 013.4 3v2.3" />
              </svg>
            </span>
            <h2>
              Let Us Help You
              <br />
              Grow Your Business
            </h2>
          </div>
          <div className="grow-rule" />
          <p>
            Our team is ready to deliver targeted, high-quality leads tailored to
            your business. Tell us what you need and we&apos;ll take care of the
            rest!
          </p>

          <div className="promise">
            <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M12 7v5.2l3.4 2" />
            </svg>
            <div>
              <div className="promise-t">
                Someone will contact you
                <br />
                within 2 hours
              </div>
              <div className="promise-d">to discuss your lead request.</div>
            </div>
          </div>
        </div>

        <div className="card">
          {submitted ? (
            <div className="success">
              <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="9" />
                <path d="M8 12.3l2.6 2.6L16 9.5" />
              </svg>
              <h3>Request Received</h3>
              <p>Someone will contact you within 2 hours to discuss your lead request.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <h3>Request Leads</h3>

              {serverError && <div className="form-error-banner">{serverError}</div>}

              <div className="field">
                <label htmlFor="business_name">Business Name</label>
                <div className="control">
                  <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 20V5.5L11 3v17M11 20h9V9.5L11 7" />
                    <path d="M14.5 12h2M14.5 15.5h2M7 8.5h1M7 12h1M7 15.5h1" />
                  </svg>
                  <input
                    id="business_name"
                    name="business_name"
                    type="text"
                    placeholder="Enter your business name"
                    className={errors.business_name ? "error" : ""}
                    value={form.business_name}
                    onChange={(e) => update("business_name", e.target.value)}
                    required
                  />
                </div>
                {errors.business_name && <div className="field-error">{errors.business_name}</div>}
              </div>

              <div className="field">
                <label htmlFor="address">Address</label>
                <div className="control">
                  <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 21s6.5-5.6 6.5-10.2A6.5 6.5 0 005.5 10.8C5.5 15.4 12 21 12 21z" />
                    <circle cx="12" cy="10.5" r="2.4" />
                  </svg>
                  <input
                    id="address"
                    name="address"
                    type="text"
                    placeholder="Enter your business address"
                    className={errors.address ? "error" : ""}
                    value={form.address}
                    onChange={(e) => update("address", e.target.value)}
                    required
                  />
                </div>
                {errors.address && <div className="field-error">{errors.address}</div>}
              </div>

              <div className="field">
                <label htmlFor="phone">Contact Phone Number</label>
                <div className="control">
                  <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6.2 3.5h3l1.5 3.8-1.9 1.4a11 11 0 005.5 5.5l1.4-1.9 3.8 1.5v3a1.6 1.6 0 01-1.8 1.6A15.5 15.5 0 014.6 5.3 1.6 1.6 0 016.2 3.5z" />
                  </svg>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    className={errors.phone ? "error" : ""}
                    value={form.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    required
                  />
                </div>
                {errors.phone && <div className="field-error">{errors.phone}</div>}
              </div>

              <div className="field">
                <label htmlFor="email">Email Address</label>
                <div className="control">
                  <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
                    <path d="M4 7l8 5.5L20 7" />
                  </svg>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email address"
                    className={errors.email ? "error" : ""}
                    value={form.email}
                    onChange={(e) => update("email", e.target.value)}
                    required
                  />
                </div>
                {errors.email && <div className="field-error">{errors.email}</div>}
              </div>

              <div className="field">
                <label htmlFor="industry">Your Industry</label>
                <div className="control">
                  <select
                    id="industry"
                    name="industry"
                    className={form.industry ? "chosen" : ""}
                    value={form.industry}
                    onChange={(e) => update("industry", e.target.value)}
                    required
                  >
                    <option value="">Select your industry</option>
                    {INDUSTRIES.map((industry) => (
                      <option key={industry} value={industry}>
                        {industry}
                      </option>
                    ))}
                  </select>
                  <svg className="chev" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
                {errors.industry && <div className="field-error">{errors.industry}</div>}
              </div>

              <div className="field">
                <label htmlFor="lead_quantity">Number of Leads You Would Like to Purchase</label>
                <div className="control">
                  <select
                    id="lead_quantity"
                    name="lead_quantity"
                    className={form.lead_quantity ? "chosen" : ""}
                    value={form.lead_quantity}
                    onChange={(e) => update("lead_quantity", e.target.value)}
                    required
                  >
                    <option value="">Select number of leads</option>
                    {LEAD_QUANTITIES.map((qty) => (
                      <option key={qty} value={qty}>
                        {qty}
                      </option>
                    ))}
                  </select>
                  <svg className="chev" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
                {errors.lead_quantity && <div className="field-error">{errors.lead_quantity}</div>}
              </div>

              <div className="hp" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) => update("website", e.target.value)}
                />
              </div>

              <button className="btn-gold btn-submit" type="submit" disabled={submitting}>
                {submitting ? "Submitting…" : "Submit Lead Request"}
                <svg viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 3L10.5 13.5M21 3l-6.8 18-3.7-7.5L3 9.8 21 3z" />
                </svg>
              </button>

              <p className="privacy">We respect your privacy. Your information will never be shared.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
