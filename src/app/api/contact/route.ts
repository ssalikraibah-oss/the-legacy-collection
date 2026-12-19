import { deliverEnquiry } from "@/lib/delivery";

type ContactPayload = {
  name?: string;
  businessName?: string;
  email?: string;
  phone?: string;
  country?: string;
  service?: string;
  budget?: string;
  message?: string;
  preferredContact?: string;
  companyWebsite?: string;
  requestId?: string;
};

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  if (
    payload.companyWebsite ||
    !payload.name ||
    !payload.businessName ||
    !payload.email ||
    !payload.phone ||
    !payload.country ||
    !payload.service ||
    !payload.budget ||
    !Number.isFinite(Number(payload.budget)) ||
    Number(payload.budget) <= 0 ||
    !payload.message ||
    !payload.preferredContact ||
    !payload.requestId ||
    !/^[0-9a-f]{8}-[0-9a-f-]{27,36}$/i.test(payload.requestId) ||
    !["email", "phone", "whatsapp"].includes(payload.preferredContact) ||
    !["websiteDevelopment", "socialManagement", "brandingCreative", "contentCreation", "digitalSetup"].includes(payload.service) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email) ||
    !isSupportedCountry(payload.country) ||
    !isValidPhoneNumber(payload.phone, payload.country) ||
    !/^[A-Z]{2}$/.test(payload.country)
  ) {
    return Response.json({ error: "Missing required fields" }, { status: 400 });
  }

  try {
    const status = await deliverEnquiry({
      source: "project-enquiry",
      subject: `Project enquiry — ${payload.businessName}`,
      payload,
      idempotencyKey: payload.requestId,
    });
    if (status === "not-configured") {
      return Response.json(
        { error: "Contact delivery is not configured" },
        { status: 503 },
      );
    }
    return Response.json({ accepted: true }, { status: 202 });
  } catch {
    return Response.json(
      { error: "Contact delivery failed" },
      { status: 502 },
    );
  }
}
import {
  isSupportedCountry,
  isValidPhoneNumber,
} from "libphonenumber-js";

