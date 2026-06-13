import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";

export const runtime = "nodejs";

type LeadPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  interest?: unknown;
  message?: unknown;
  // honeypot — must stay empty
  company?: unknown;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function asString(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

export async function POST(request: Request) {
  let body: LeadPayload;
  try {
    body = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json(
      { ok: false, message: "รูปแบบข้อมูลไม่ถูกต้อง" },
      { status: 400 },
    );
  }

  // Honeypot: silently accept bots without storing
  if (asString(body.company)) {
    return NextResponse.json({ ok: true });
  }

  const name = asString(body.name);
  const email = asString(body.email);
  const phone = asString(body.phone);
  const interest = asString(body.interest);
  const message = asString(body.message);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "กรุณากรอกชื่อ";
  if (!EMAIL_RE.test(email)) errors.email = "อีเมลไม่ถูกต้อง";
  if (phone && phone.replace(/\D/g, "").length < 9)
    errors.phone = "เบอร์โทรไม่ถูกต้อง";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, message: "กรุณาตรวจสอบข้อมูล", errors },
      { status: 422 },
    );
  }

  const lead = {
    name,
    email,
    phone,
    interest: interest || "ทั่วไป",
    message,
    createdAt: new Date().toISOString(),
  };

  // Demo persistence: append to data/leads.json.
  // In production, replace this block with your email/CRM/DB integration
  // (e.g. Resend, a Vercel Marketplace DB, HubSpot, Google Sheets, etc.).
  try {
    const dir = path.join(process.cwd(), "data");
    const file = path.join(dir, "leads.json");
    await fs.mkdir(dir, { recursive: true });

    let existing: unknown[] = [];
    try {
      const raw = await fs.readFile(file, "utf8");
      existing = JSON.parse(raw);
      if (!Array.isArray(existing)) existing = [];
    } catch {
      existing = [];
    }

    existing.push(lead);
    await fs.writeFile(file, JSON.stringify(existing, null, 2), "utf8");
  } catch (err) {
    // Don't fail the user if storage is read-only (e.g. serverless FS);
    // log so the lead can still be recovered from server logs.
    console.error("[lead] could not persist to file:", err);
    console.log("[lead] received:", JSON.stringify(lead));
  }

  return NextResponse.json({
    ok: true,
    message: "ขอบคุณ! เราได้รับข้อมูลของคุณแล้ว",
  });
}
