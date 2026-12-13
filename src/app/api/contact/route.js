import { NextResponse } from "next/server";
import { Resend } from "resend";
import { supabase } from "@/lib/supabase";

const DAILY_LIMIT = 3;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function getIP(request) {
  return request.headers.get("x-real-ip")
    || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
    || "0.0.0.0";
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: silently accept automated submissions without processing them.
  if (typeof body?.website === "string" && body.website.trim()) {
    return NextResponse.json({ success: true });
  }

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const message = typeof body?.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return NextResponse.json({ error: "Name, email and message are required." }, { status: 400 });
  }
  if (name.length > 80 || email.length > 254 || message.length > 3000) {
    return NextResponse.json({ error: "One or more fields exceed the allowed length." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please provide a valid email address." }, { status: 400 });
  }

  if (!supabase || !process.env.RESEND_API_KEY || !process.env.ADMIN_EMAIL) {
    return NextResponse.json({ error: "The contact email service is not configured yet. Please use the direct email option." }, { status: 503 });
  }

  const ip = getIP(request);
  const dayStart = new Date();
  dayStart.setHours(0, 0, 0, 0);

  try {
    const { count, error: countError } = await supabase
      .from("inquiries")
      .select("*", { count: "exact", head: true })
      .eq("ip", ip)
      .gte("created_at", dayStart.toISOString());

    if (countError) {
      console.error("Contact rate-limit lookup failed:", countError.message);
      return NextResponse.json({ error: "The contact service is temporarily unavailable. Please try again later." }, { status: 503 });
    }
    if ((count ?? 0) >= DAILY_LIMIT) {
      return NextResponse.json({ error: `Too many messages. You can send up to ${DAILY_LIMIT} messages per day.` }, { status: 429 });
    }

    const { error: dbError } = await supabase
      .from("inquiries")
      .insert([{ name, email, message, ip }]);

    if (dbError) {
      console.error("Contact inquiry save failed:", dbError.message);
      return NextResponse.json({ error: "Your message could not be saved. Please try again later." }, { status: 503 });
    }

    const resend = new Resend(process.env.RESEND_API_KEY);
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);

    const { error: emailError } = await resend.emails.send({
      from: "Portfolio Contact <support@sarang-space.site>",
      to: process.env.ADMIN_EMAIL,
      replyTo: email,
      subject: `New portfolio message from ${name}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0d0d0d;color:#fff;padding:32px;border-radius:12px">
          <h2 style="color:#ff6b1a;margin:0 0 24px">New Contact Form Submission</h2>
          <p><strong>From:</strong> ${safeName}</p>
          <p><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color:#ff6b1a">${safeEmail}</a></p>
          <hr style="border:1px solid #222;margin:20px 0"/>
          <p style="color:#ccc;line-height:1.7;white-space:pre-wrap">${safeMessage}</p>
        </div>
      `
    });

    if (emailError) {
      console.error("Resend contact email failed:", emailError);
      return NextResponse.json({ error: "Your message was saved, but email delivery failed. Please use the direct email option." }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json({ error: "The contact service encountered an error. Please try again later." }, { status: 500 });
  }
}
