import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const allowed = new Set(["protecting", "name", "email", "phone", "zip", "businessName", "coverageNeeded", "currentCarrier", "preferredContactMethod", "notes", "attribution", "renewalDate", "preferredContactTime", "industry", "yearsInBusiness", "employeeCount", "annualRevenueRange", "numberOfVehicles", "effectiveOrRenewalDate", "operationsDescription"]);
const forbidden = ["ssn", "socialSecurity", "driversLicense", "cardNumber", "cvv", "bankAccount", "routingNumber"];

export async function POST(request: NextRequest) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 20000) return NextResponse.json({ error: "Your request is too long." }, { status: 413 });
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
  }
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return NextResponse.json({ error: "Invalid form submission." }, { status: 400 });
  }
  const fields = raw as Record<string, unknown>;
  if (fields.company_website) return NextResponse.json({ success: true });
  if (forbidden.some((key) => Object.prototype.hasOwnProperty.call(fields, key))) {
    return NextResponse.json({ error: "Please do not submit sensitive financial or identity information." }, { status: 400 });
  }
  const validString = (key: string, max: number) => typeof fields[key] === "string" && (fields[key] as string).trim().length > 0 && (fields[key] as string).length <= max;
  if (!["personal", "business"].includes(String(fields.protecting)) ||
      !validString("name", 120) || !validString("email", 254) || !validString("phone", 40) ||
      !validString("zip", 5) || !emailPattern.test(String(fields.email)) ||
      !/^[0-9]{5}$/.test(String(fields.zip)) || String(fields.phone).replace(/\D/g, "").length < 10 ||
      (fields.protecting === "business" && !validString("businessName", 160))) {
    return NextResponse.json({ error: "Check your name, email, phone, ZIP code and, for businesses, business name." }, { status: 400 });
  }
  // Never log personal lead details. A configured recipient must acknowledge delivery.
  const webhook = process.env.CRM_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json({ error: "Online quote requests are temporarily unavailable. Please call or email our team instead." }, { status: 503 });
  }
  let webhookUrl: URL;
  try {
    webhookUrl = new URL(webhook);
    if (webhookUrl.protocol !== "https:") throw new Error("HTTPS required");
  } catch {
    return NextResponse.json({ error: "Online quote requests are temporarily unavailable. Please contact our team directly." }, { status: 503 });
  }
  const data: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(fields)) {
    if (allowed.has(key) && (typeof value === "string" || Array.isArray(value) || (key === "attribution" && value && typeof value === "object"))) {
      data[key] = value;
    }
  }
  try {
    const response = await fetch(webhookUrl.toString(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, receivedAt: new Date().toISOString() }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Lead destination rejected request");
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "We couldn't deliver your request. Please call or email us directly." }, { status: 502 });
  }
}
