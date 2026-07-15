export const INDUSTRIES = [
  "Home Healthcare",
  "Business Funding",
  "Landscaping",
  "Income Tax Clients",
  "Car Sales",
  "Health Insurance",
  "Life Insurance",
  "Other",
] as const;

export type Industry = (typeof INDUSTRIES)[number];

export const LEAD_QUANTITIES = [
  "25 leads",
  "50 leads",
  "100 leads",
  "250 leads",
  "500 leads",
  "1,000+ leads",
  "Not sure — help me decide",
] as const;

export type LeadQuantity = (typeof LEAD_QUANTITIES)[number];

export const LEAD_STATUSES = ["new", "contacted", "won", "lost"] as const;

export type LeadStatus = (typeof LEAD_STATUSES)[number];

export interface LeadInput {
  business_name: string;
  address: string;
  phone: string;
  email: string;
  industry: string;
  lead_quantity: string;
  website?: string;
}

export interface Lead {
  id: number;
  business_name: string;
  address: string;
  phone: string;
  email: string;
  industry: string;
  lead_quantity: string;
  status: LeadStatus;
  notes: string | null;
  created_at: string;
}

export type LeadFieldErrors = Partial<Record<keyof LeadInput, string>>;
