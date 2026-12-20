import "server-only";

type DeliveryInput = {
  source: "project-enquiry" | "digital-audit";
  subject: string;
  payload: Record<string, unknown>;
  idempotencyKey?: string;
};

function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function htmlFor(payload: Record<string, unknown>): string {
  return Object.entries(payload)
    .map(
      ([key, value]) =>
        `<p><strong>${escapeHtml(key)}</strong>: ${escapeHtml(value)}</p>`,
    )
    .join("");
}

export async function deliverEnquiry(input: DeliveryInput): Promise<
  "delivered" | "not-configured"
> {
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (resendKey && to && from) {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
        ...(input.idempotencyKey
          ? { "Idempotency-Key": input.idempotencyKey }
          : {}),
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to:
          typeof input.payload.email === "string"
            ? input.payload.email
            : undefined,
        subject: input.subject,
        html: htmlFor(input.payload),
      }),
    });
    if (!response.ok) throw new Error("Resend rejected the enquiry");
    return "delivered";
  }

  const endpoint =
    input.source === "digital-audit"
      ? process.env.AUDIT_FORM_ENDPOINT ??
        process.env.CONTACT_FORM_ENDPOINT
      : process.env.CONTACT_FORM_ENDPOINT;

  if (!endpoint) return "not-configured";

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      source: input.source,
      subject: input.subject,
      ...input.payload,
    }),
  });
  if (!response.ok) throw new Error("Delivery endpoint rejected the enquiry");
  return "delivered";
}
