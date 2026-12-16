import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const service = String(body?.service ?? "").trim();
    const company = String(body?.company ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please fill in your name, email, and project details.",
        },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid work email address." },
        { status: 400 }
      );
    }

    // Hook point for Resend, SMTP, Slack, or CRM webhook in production
    console.info("[Techvelia Contact Inquiry]", {
      name,
      email,
      service: service || "General Inquiry",
      company,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      message: `Thank you, ${name}! Our Techvelia team received your request regarding ${service || "your inquiry"}.`,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process request. Please try again." },
      { status: 500 }
    );
  }
}
