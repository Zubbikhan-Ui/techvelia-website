import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body?.email ?? "").trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    console.info("[Techvelia Newsletter Subscription]", {
      email,
      subscribedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      message: "Subscribed! You'll receive Techvelia insights & updates.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to subscribe right now. Please try again." },
      { status: 500 }
    );
  }
}
