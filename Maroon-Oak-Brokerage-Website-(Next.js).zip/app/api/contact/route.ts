import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { businessCoverageOptions, personalCoverageOptions } from "@/lib/data";

export const runtime = "nodejs";
const recipient = "info@maroonoakbrokerage.com";
const unavailable = "Online requests are temporarily unavailable. Please call 737-477-8228 or email info@maroonoakbrokerage.com.";
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const limits: Record<string, number> = { name: 120, email: 254, phone: 40, zip: 5, businessName: 160, industry: 160, currentCarrier: 160, preferredContactMethod: 10, renewalDate: 10, effectiveOrRenewalDate: 10, notes: 2000 };
const labels: Record<string, string> = { name: "Name", businessName: "Business", industry: "Industry", email: "Email", phone: "Phone", zip: "ZIP code", preferredContactMethod: "Preferred contact", currentCarrier: "Current insurer", renewalDate: "Start / renewal date", notes: "Notes" };
const reply = (body: Record<string, unknown>, status = 200) => NextResponse.json(body, { status, headers: { "Cache-Control": "no-store" } });
const escapeHtml = (value: string) => value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[character]!));

export async function POST(request: NextRequest) {
  // Enforce the actual byte limit, including requests without Content-Length.
  if (!request.headers.get("content-type")?.includes("application/json")) return reply({ error: "Invalid form submission." }, 415);
  const origin = request.headers.get("origin");
  if (!origin || request.headers.get('sec-fetch-site') === 'cross-site') return reply({ error: 'Please submit the form from our website.' }, 403);
  if (origin) {
    try {
      if (new URL(origin).origin !== request.nextUrl.origin) return reply({ error: "Please submit the form from our website." }, 403);
    } catch { return reply({ error: "Invalid request origin." }, 403); }
  }
  const reader = request.body?.getReader();
  if (!reader) return reply({ error: "Invalid form submission." }, 400);
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 16000) { await reader.cancel(); return reply({ error: "Your request is too long." }, 413); }
      chunks.push(value);
    }
  } catch { return reply({ error: "Invalid form submission." }, 400); }
  let raw: unknown;
  try { raw = JSON.parse(Buffer.concat(chunks).toString("utf8")); }
  catch { return reply({ error: "Invalid form submission." }, 400); }
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return reply({ error: "Invalid form submission." }, 400);
  const fields = raw as Record<string, unknown>;
  if (fields.company_website) return reply({ success: true });
  if (["ssn", "socialSecurity", "driversLicense", "cardNumber", "cvv", "bankAccount", "routingNumber"].some((key) => Object.hasOwn(fields, key))) return reply({ error: "Please leave out sensitive financial and identity information." }, 400);
  const data: Record<string, string> = {};
  for (const [key, max] of Object.entries(limits)) {
    const value = fields[key];
    if (value == null) { data[key] = ""; continue; }
    if (typeof value !== "string" || value.length > max || /[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(value)) return reply({ error: "Please check your form fields and try again." }, 400);
    data[key] = value.trim();
  }
  const kind = fields.protecting;
  const choices = kind === "business" ? businessCoverageOptions : personalCoverageOptions;
  const coverage = fields.coverageNeeded;
  if ((kind !== "personal" && kind !== "business") || !data.name || !emailPattern.test(data.email) || /[\r\n]/.test(data.email) ||
      !/^(?:1)?\d{10}$/.test(data.phone.replace(/\D/g, "")) || !/^\d{5}$/.test(data.zip) ||
      (kind === "business" && !data.businessName) || !["Phone", "Email"].includes(data.preferredContactMethod) ||
      fields.consent !== true || !Array.isArray(coverage) || coverage.length === 0 || coverage.length > choices.length + 1 ||
      !coverage.every((value) => typeof value === "string" && (choices.includes(value) || value === "Help me decide"))) {
    return reply({ error: "Check your coverage, contact details and permission to contact you, then try again." }, 400);
  }
  if (data.renewalDate && !/^\d{4}-\d{2}-\d{2}$/.test(data.renewalDate)) return reply({ error: "Please check your start or renewal date." }, 400);
  const submissionId = fields.submissionId;
  if (typeof submissionId !== "string" || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(submissionId)) return reply({ error: "Please refresh the page and try again." }, 400);
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.QUOTE_FROM_EMAIL || "Maroon Oak Brokerage <quotes@notifications.maroonoakbrokerage.com>";
  if (!apiKey) return reply({ error: unavailable }, 503);

  // Only approved form fields are delivered. Never print lead details or secrets to logs.
  const rows = Object.entries(labels).filter(([key]) => data[key] && (kind === "business" || !["businessName", "industry"].includes(key)))
    .map(([key, label]) => [label, data[key]]);
  rows.unshift(["Coverage", [...new Set(coverage)].join(", ")]);
  rows.push(["Permission", "Agreed to phone or email contact about this request"]);
  const attribution = fields.attribution;
  if (attribution && typeof attribution === "object" && !Array.isArray(attribution)) {
    const source = attribution as Record<string, unknown>;
    for (const key of ["page", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"]) {
      if (typeof source[key] === "string" && (source[key] as string).length <= 200) rows.push([key, source[key] as string]);
    }
  }
  const reference = submissionId.slice(0, 8).toUpperCase();
  // Stable email body + key make retries safe even if the first provider response was lost.
  const fingerprint = createHash("sha256").update(JSON.stringify([kind, data, coverage, rows])).digest("hex");
  const heading = `${kind === "business" ? "Business" : "Personal"} insurance quote request`;
  const text = [heading, `Reference: ${reference}`, ...rows.map(([label, value]) => `${label}: ${value}`)].join("\n\n");
  const html = `<div style="background:#f7f4ef;padding:28px;font-family:Arial,sans-serif;color:#302923"><div style="max-width:640px;margin:auto;background:white;border:1px solid #e5d9c9;border-radius:12px;overflow:hidden"><div style="background:#3a0a18;padding:28px;color:#fff5df"><p style="font-size:11px;letter-spacing:3px;color:#d0ac61">MAROON OAK BROKERAGE</p><h1 style="font-family:Georgia,serif;font-size:26px">${heading}</h1><p style="font-size:12px">Reference ${reference}</p></div><table style="width:100%;border-collapse:collapse">${rows.map(([label, value]) => `<tr><th style="padding:14px 20px;text-align:left;vertical-align:top;border-bottom:1px solid #eee;font-size:12px;width:30%">${escapeHtml(label)}</th><td style="padding:14px 20px;vertical-align:top;border-bottom:1px solid #eee;font-size:14px;white-space:pre-wrap;word-break:break-word">${escapeHtml(value)}</td></tr>`).join("")}</table><p style="padding:20px;font-size:12px;color:#70675f">Reply to this email to contact the requester directly. This is a quote inquiry, not a bound policy.</p></div></div>`;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", "Idempotency-Key": `quote/${submissionId}/${fingerprint}` },
      body: JSON.stringify({ from, to: [recipient], reply_to: data.email, subject: `${heading} · ${reference}`, text, html }),
      signal: AbortSignal.timeout(12000), cache: "no-store",
    });
    if (!response.ok) throw new Error("Email provider rejected request");
    const result: unknown = await response.json();
    if (!result || typeof result !== "object" || !("id" in result) || typeof result.id !== "string") throw new Error("Missing provider acknowledgement");
    return reply({ success: true, reference });
  } catch { return reply({ error: "We couldn’t confirm your request was sent. Please try again or contact us directly." }, 502); }
}
