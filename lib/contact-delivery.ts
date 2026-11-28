import "server-only";

// Delivers enquiries by email through Resend's HTTP API. Configure with
// RESEND_API_KEY, CONTACT_TO (the secretariat inbox) and CONTACT_FROM (a sender
// on a domain verified with Resend). Until all three are set the form reports
// that it cannot send, rather than accepting messages that go nowhere.

export type Enquiry = {
  name: string;
  email: string;
  organisation: string;
  topic: string;
  message: string;
};

export type DeliveryResult = "sent" | "not-configured" | "failed";

export async function deliverEnquiry(enquiry: Enquiry): Promise<DeliveryResult> {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO;
  const from = process.env.CONTACT_FROM;
  if (!key || !to || !from) return "not-configured";

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        reply_to: enquiry.email,
        subject: `Website enquiry (${enquiry.topic}): ${enquiry.name}`,
        text: [
          `Name: ${enquiry.name}`,
          `Email: ${enquiry.email}`,
          `Organisation: ${enquiry.organisation || "-"}`,
          `Topic: ${enquiry.topic}`,
          "",
          enquiry.message,
        ].join("\n"),
      }),
    });
    if (!res.ok) {
      console.error("Enquiry delivery failed", res.status, await res.text());
      return "failed";
    }
    return "sent";
  } catch (err) {
    console.error("Enquiry delivery failed", err);
    return "failed";
  }
}
