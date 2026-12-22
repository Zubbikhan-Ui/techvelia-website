import { NextResponse } from "next/server";
import { field, providerFetch, readForm, validEmail } from "@/lib/form-integrations";

const unavailable = "Newsletter signup is temporarily unavailable. Please try again later.";

export async function POST(request: Request) {
  let body;
  try { body = await readForm(request); }
  catch { return NextResponse.json({ ok: false, error: "Invalid signup." }, { status: 400 }); }
  const email = field(body, "email").toLowerCase();
  if (!validEmail(email)) {
    return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
  }

  const key = process.env.RESEND_NEWSLETTER_API_KEY;
  const segment = process.env.RESEND_NEWSLETTER_SEGMENT_ID;
  if (!key || !segment) return NextResponse.json({ ok: false, error: unavailable }, { status: 503 });

  try {
    const endpoint = "https://api.resend.com/contacts";
    const contactUrl = `${endpoint}/${encodeURIComponent(email)}`;
    let existing = await providerFetch(contactUrl, key);
    if (existing.status === 404) {
      const created = await providerFetch(endpoint, key, { email, unsubscribed: false, segments: [{ id: segment }] });
      if (created.ok) return NextResponse.json({ ok: true, message: "You're subscribed to Techvelia updates." });
      // A concurrent signup may already have created the contact.
      if (created.status !== 409) throw new Error(`Contact create HTTP ${created.status}`);
      existing = await providerFetch(contactUrl, key);
    }
    if (!existing.ok) throw new Error(`Contact lookup HTTP ${existing.status}`);
    const contact = await existing.json();
    if (contact.unsubscribed !== false || typeof contact.id !== "string") {
      return NextResponse.json({ ok: false, error: "Unable to subscribe this address online. Please contact hello@techvelia.com." }, { status: 422 });
    }
    const linked = await providerFetch(`${endpoint}/${encodeURIComponent(contact.id)}/segments/${encodeURIComponent(segment)}`, key, {});
    if (!linked.ok && linked.status !== 409) throw new Error(`Segment add HTTP ${linked.status}`);
    return NextResponse.json({ ok: true, message: "You're subscribed to Techvelia updates." });
  } catch (error) {
    console.error("Website newsletter signup failed", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ ok: false, error: unavailable }, { status: 502 });
  }
}
