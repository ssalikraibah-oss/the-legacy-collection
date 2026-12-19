import {
  isSupportedCountry,
  isValidPhoneNumber,
} from "libphonenumber-js";
import { deliverEnquiry } from "@/lib/delivery";

type AuditPayload = {
  businessName?: string;
  industry?: string;
  country?: string;
  website?: string;
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  whatsappStatus?: string;
  challenges?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  preferredContact?: string;
  companyWebsite?: string;
};

const industries = [
  "restaurant",
  "hospitality",
  "tourism",
  "retail",
  "fashion",
  "entertainment",
  "startup",
  "professional",
  "other",
];
const whatsappStatuses = ["notSetUp", "basic", "active", "notSure"];
const preferredContacts = ["email", "phone", "whatsapp"];

function validUrl(value?: string): boolean {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  let payload: AuditPayload;

  try {
    payload = (await request.json()) as AuditPayload;
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (
    payload.companyWebsite ||
    !payload.businessName ||
    !payload.industry ||
    !industries.includes(payload.industry) ||
    !payload.country ||
    !isSupportedCountry(payload.country) ||
    !payload.whatsappStatus ||
    !whatsappStatuses.includes(payload.whatsappStatus) ||
    !payload.challenges ||
    !payload.contactName ||
    !payload.email ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) ||
    !payload.phone ||
    !isValidPhoneNumber(payload.phone, payload.country) ||
    !payload.preferredContact ||
    !preferredContacts.includes(payload.preferredContact) ||
    !validUrl(payload.website) ||
    !validUrl(payload.instagram) ||
    !validUrl(payload.facebook) ||
    !validUrl(payload.tiktok)
  ) {
    return Response.json({ error: "Invalid audit request" }, { status: 400 });
  }

  try {
    const status = await deliverEnquiry({
      source: "digital-audit",
      subject: `Digital presence audit — ${payload.businessName}`,
      payload,
    });
    if (status === "not-configured") {
      return Response.json(
        { error: "Audit delivery is not configured" },
        { status: 503 },
      );
    }
    return Response.json({ accepted: true }, { status: 202 });
  } catch {
    return Response.json(
      { error: "Audit delivery failed" },
      { status: 502 },
    );
  }
}
