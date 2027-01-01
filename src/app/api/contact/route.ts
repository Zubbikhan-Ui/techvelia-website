import { NextResponse } from "next/server";
import { phoneError, validPhone } from "@/lib/contact-phone";
import { field, providerFetch, readForm, validEmail } from "@/lib/form-integrations";

const fallback = "We couldn't save your inquiry. Please email hello@techvelia.com.";

export async function POST(request: Request) {
  let body;
  try { body = await readForm(request); }
  catch { return NextResponse.json({ ok: false, error: "Invalid inquiry." }, { status: 400 }); }

  const name = field(body, "name");
  const email = field(body, "email");
  const phone = field(body, "phone");
  if (!validPhone(phone)) {
    return NextResponse.json({ ok: false, error: phoneError }, { status: 400 });
  }
  const service = field(body, "service");
  const website = field(body, "company");
  const message = field(body, "message");
  if (!name || name.length > 240 || !validEmail(email) || service.length > 240 ||
      website.length > 240 || !message || message.length > 8000) {
    return NextResponse.json({ ok: false, error: "Enter a valid name, email, and project description." }, { status: 400 });
  }

  const crmOrigin = process.env.TECHVELIA_CRM_ORIGIN;
  const crmKey = process.env.TECHVELIA_WEBSITE_CRM_API_KEY;
  if (!crmOrigin || !crmKey) {
    return NextResponse.json({ ok: false, error: fallback }, { status: 503 });
  }

  const leadPayload = {
    name,
    division: "Techvelia Marketing",
    interest: service || "Website inquiry",
    stage: "New",
    notes: [`Source: Techvelia website`, `Email: ${email}`, `WhatsApp / mobile: ${phone}`, website && `Website / brand: ${website}`, "", message]
      .join("\n"),
  };
  let leadId: string;
  try {
    const endpoint = new URL("/api/leads", crmOrigin).toString();
    let response = await providerFetch(endpoint, crmKey, leadPayload);
    // CRM returns a conflict before saving when another update wins.
    if (response.status === 409) response = await providerFetch(endpoint, crmKey, leadPayload);
    if (!response.ok) throw new Error(`CRM HTTP ${response.status}`);
    const lead = await response.json();
    if (typeof lead.id !== "string" || !/^LD-\d+$/.test(lead.id)) throw new Error("Invalid CRM confirmation");
    leadId = lead.id;
  } catch (error) {
    console.error("Website inquiry CRM save failed", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ ok: false, error: fallback }, { status: 502 });
  }

  const notificationKey = process.env.RESEND_NOTIFICATION_API_KEY;
  const from = process.env.TECHVELIA_CONTACT_FROM;
  const to = process.env.TECHVELIA_CONTACT_TO?.split(",").map((address) => address.trim()).filter(Boolean);
  try {
    if (!notificationKey || !from || !to?.length) throw new Error("Notification settings missing");
    const notification = await providerFetch("https://api.resend.com/emails", notificationKey, {
      from, to, reply_to: email,
      subject: `New Techvelia website inquiry · ${leadId}`,
      text: `Lead: ${leadId}\nName: ${name}\nInterest: ${leadPayload.interest}\n\n${leadPayload.notes}`,
    }, { "Idempotency-Key": `techvelia-website-lead-${leadId}` });
    if (!notification.ok) throw new Error(`Email HTTP ${notification.status}`);
  } catch (error) {
    // The lead is durable. Asking the visitor to submit again would duplicate it.
    console.error("Website inquiry notification failed", { leadId, error: error instanceof Error ? error.message : "unknown" });
  }

  return NextResponse.json({ ok: true, message: "Thanks! Your inquiry has been received." }, { status: 201 });
}
