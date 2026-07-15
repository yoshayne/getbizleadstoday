import { INDUSTRIES, LEAD_QUANTITIES, type LeadFieldErrors, type LeadInput } from "./types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLead(input: Partial<LeadInput>): LeadFieldErrors {
  const errors: LeadFieldErrors = {};

  const businessName = input.business_name?.trim() ?? "";
  if (businessName.length < 2 || businessName.length > 120) {
    errors.business_name = "Enter a business name (2–120 characters).";
  }

  const address = input.address?.trim() ?? "";
  if (address.length < 5 || address.length > 250) {
    errors.address = "Enter a valid business address.";
  }

  const phoneDigits = (input.phone ?? "").replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    errors.phone = "Enter a valid phone number.";
  }

  const email = input.email?.trim() ?? "";
  if (!EMAIL_RE.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (!input.industry || !INDUSTRIES.includes(input.industry as (typeof INDUSTRIES)[number])) {
    errors.industry = "Select your industry.";
  }

  if (
    !input.lead_quantity ||
    !LEAD_QUANTITIES.includes(input.lead_quantity as (typeof LEAD_QUANTITIES)[number])
  ) {
    errors.lead_quantity = "Select the number of leads you'd like.";
  }

  return errors;
}

export function isLeadValid(input: Partial<LeadInput>): boolean {
  return Object.keys(validateLead(input)).length === 0;
}
