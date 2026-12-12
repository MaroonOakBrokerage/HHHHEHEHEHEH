"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { businessCoverageOptions, personalCoverageOptions } from "@/lib/data";

type Step = 1 | 2 | 3;
type Kind = "personal" | "business";
type Status = "idle" | "sending" | "success" | "error";
type Details = {
  name: string; email: string; phone: string; zip: string; businessName: string;
  industry: string; preferredContactMethod: string; currentCarrier: string;
  renewalDate: string; notes: string; consent: boolean; company_website: string;
};
const initial: Details = { name: "", email: "", phone: "", zip: "", businessName: "", industry: "", preferredContactMethod: "Phone", currentCarrier: "", renewalDate: "", notes: "", consent: false, company_website: "" };
const steps = ["Your coverage", "Your details", "Review & send"];
const hints: Record<string, string> = {
  Auto: "Cars, trucks & everyday driving", Home: "Your home & what’s inside", Renters: "Your belongings & liability",
  "General Liability": "Everyday business liability", "Workers' Comp": "Protection for your employees",
  "Commercial Auto": "Work vehicles & business fleets", BOP: "Property & liability together",
};
const fieldClass = "min-h-12 w-full min-w-0 rounded-xl border border-maroon/20 bg-white px-4 py-3 text-base text-charcoal outline-none transition focus:border-maroon focus:ring-4 focus:ring-maroon/10 aria-[invalid=true]:border-red-700";
const primary = "inline-flex min-h-12 items-center justify-center rounded-xl bg-maroon px-6 py-3.5 text-sm font-bold text-white transition hover:bg-maroon-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon disabled:cursor-wait disabled:opacity-60";
const secondary = "inline-flex min-h-12 items-center justify-center rounded-xl border border-maroon/20 px-5 py-3 text-sm font-bold text-maroon transition hover:bg-maroon/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon";

export default function QuoteForm() {
  const [kind, setKind] = useState<Kind>("personal");
  const [step, setStep] = useState<Step>(1);
  const [coverage, setCoverage] = useState<string[]>([]);
  const [details, setDetails] = useState<Details>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");
  const [requestId, setRequestId] = useState("");
  const [attribution, setAttribution] = useState<Record<string, string>>({});
  const titleRef = useRef<HTMLHeadingElement>(null);
  const sending = useRef(false);
  const mounted = useRef(false);
  const submissionId = useRef("");
  const options = kind === "personal" ? personalCoverageOptions : businessCoverageOptions;
  const emailFallback = `mailto:info@maroonoakbrokerage.com?subject=${encodeURIComponent(`${kind === "business" ? "Business" : "Personal"} insurance quote request`)}&body=${encodeURIComponent([
    `Name: ${details.name}`, `Email: ${details.email}`, `Phone: ${details.phone}`, `ZIP: ${details.zip}`,
    ...(kind === "business" ? [`Business: ${details.businessName}`, `Industry: ${details.industry}`] : []),
    `Coverage: ${coverage.join(", ")}`, `Preferred contact: ${details.preferredContactMethod}`,
    ...(details.currentCarrier ? [`Current insurer: ${details.currentCarrier}`] : []),
    ...(details.renewalDate ? [`Start / renewal: ${details.renewalDate}`] : []),
    ...(details.notes ? [`Notes: ${details.notes.slice(0, 600)}${details.notes.length > 600 ? " (additional notes can be added here)" : ""}`] : []),
  ].join("\n"))}`;

  useEffect(() => {
    submissionId.current = crypto.randomUUID();
    const params = new URLSearchParams(window.location.search);
    const selectedKind = params.get("protecting") === "business" ? "business" : "personal";
    setKind(selectedKind);
    const selectedCoverage = params.get("coverage");
    const choices = selectedKind === "business" ? businessCoverageOptions : personalCoverageOptions;
    if (selectedCoverage && choices.includes(selectedCoverage)) setCoverage([selectedCoverage]);
    const zip = params.get("zip");
    if (zip && /^\d{5}$/.test(zip)) setDetails((old) => ({ ...old, zip }));
    const source: Record<string, string> = { page: window.location.pathname };
    ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach((key) => {
      const value = params.get(key);
      if (value) source[key] = value.slice(0, 200);
    });
    setAttribution(source);
  }, []);

  useEffect(() => {
    if (mounted.current) titleRef.current?.focus();
    mounted.current = true;
  }, [step]);

  useEffect(() => { if (status === "success") titleRef.current?.focus(); }, [status]);

  function update<K extends keyof Details>(key: K, value: Details[K]) {
    setDetails((old) => ({ ...old, [key]: value }));
    setErrors((old) => ({ ...old, [key]: "" }));
    setMessage("");
  }

  function selectKind(next: Kind) {
    if (kind !== next) { setKind(next); setCoverage([]); setErrors({}); }
  }

  function validate(current: Step) {
    const next: Record<string, string> = {};
    if (current === 1) {
      if (!coverage.length) next.coverage = "Choose a coverage option, or select ‘Help me decide’.";
      if (!/^\d{5}$/.test(details.zip)) next.zip = "Enter a five-digit ZIP code.";
    } else {
      if (!details.name.trim()) next.name = "Enter your full name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim())) next.email = "Enter a valid email address.";
      if (!/^(?:1)?\d{10}$/.test(details.phone.replace(/\D/g, ""))) next.phone = "Enter a valid 10-digit phone number.";
      if (kind === "business" && !details.businessName.trim()) next.businessName = "Enter your business name.";
    }
    setErrors(next);
    if (Object.keys(next).length) {
      requestAnimationFrame(() => document.getElementById(`quote-${Object.keys(next)[0]}`)?.focus());
      return false;
    }
    return true;
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current || status === "success") return;
    if (step < 3) {
      if (validate(step)) setStep((step + 1) as Step);
      return;
    }
    if (!validate(1)) { setStep(1); return; }
    if (!validate(2)) { setStep(2); return; }
    if (!details.consent) { setErrors({ consent: "Please agree so we can contact you about this request." }); return; }
    sending.current = true;
    setStatus("sending");
    setMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...details, email: details.email.trim(), name: details.name.trim(), protecting: kind,
          coverageNeeded: coverage, attribution, submissionId: submissionId.current,
          ...(kind === "business" ? { effectiveOrRenewalDate: details.renewalDate } : {}) }),
        signal: AbortSignal.timeout(20000),
      });
      if (response.status === 429) throw new Error("Too many requests. Please wait a minute and try again, or contact us directly.");
      const result = await response.json().catch(() => ({}));
      if (!response.ok || result.success !== true) throw new Error(result.error || "Your request could not be sent. Please try again.");
      setRequestId(result.reference || "");
      setStatus("success");
    } catch (error) {
      setStatus("error");
      setMessage(error instanceof Error && error.name !== "TimeoutError" ? error.message : "We couldn’t confirm your request was sent. Please try again or contact us directly.");
    } finally { sending.current = false; }
  }

  function field(key: keyof Details, label: string, type = "text", required = false, autoComplete?: string) {
    return <div className="min-w-0">
      <label htmlFor={`quote-${key}`} className="mb-2 block text-sm font-semibold text-maroon">{label}{required ? <span className="ml-1 text-gold-dim" aria-hidden="true">*</span> : <span className="ml-1 font-normal text-[#70675f]">(optional)</span>}</label>
      <input id={`quote-${key}`} name={key} type={type} autoComplete={autoComplete} required={required}
        value={String(details[key])} maxLength={key === "zip" ? 5 : key === "email" ? 254 : key === "phone" ? 40 : key === "name" ? 120 : 160}
        inputMode={key === "zip" ? "numeric" : undefined}
        aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `error-${key}` : undefined}
        onChange={(e) => update(key, e.target.value)} className={fieldClass} />
      {errors[key] && <p id={`error-${key}`} className="mt-2 text-sm text-red-800">{errors[key]}</p>}
    </div>;
  }

  if (status === "success") return <div className="rounded-2xl border border-gold/40 bg-white p-7 text-center shadow-lg sm:p-10" role="status">
    <span className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-maroon/5 text-2xl text-maroon" aria-hidden="true">✓</span>
    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-dim">Request received</p>
    <h3 ref={titleRef} tabIndex={-1} className="font-serif text-3xl font-semibold text-maroon outline-none">You’re in good hands.</h3>
    <p className="mt-4 text-base leading-7 text-[#55504a]">Thank you, {details.name.trim().split(/\s+/)[0]}. Your request has been sent to Maroon Oak Brokerage. We’ll follow up by {details.preferredContactMethod.toLowerCase()} during business hours.</p>
    {requestId && <p className="mt-4 text-xs text-[#70675f]">Reference: {requestId}</p>}
    <p className="mt-6 text-sm text-[#55504a]">Need help sooner? <a className="font-bold text-maroon underline underline-offset-4" href="tel:+17374778228">Call 737-477-8228</a></p>
    <Link href="/" className={`${secondary} mt-7`}>Back to home</Link>
  </div>;

  return <form onSubmit={submit} noValidate className="overflow-hidden rounded-2xl border border-maroon/10 bg-white shadow-[0_16px_60px_-28px_rgba(58,10,24,0.28)]">
    <div className="border-b border-maroon/10 bg-stone/60 px-5 py-6 sm:px-8">
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-dim">Understanding first. Insurance second.</p>
      <h3 ref={titleRef} tabIndex={-1} className="font-serif text-[28px] font-semibold leading-tight text-maroon outline-none">{["Let’s find your coverage.", "A few details. A real conversation.", "Make sure everything looks right."][step - 1]}</h3>
      <p className="mt-3 text-sm leading-6 text-[#655b52]">{["Tell us what matters to you. We’ll help with the rest.", "Just the essentials so an advisor can get in touch.", "Review your request before sending it to our advisors."][step - 1]}</p>
      <ol aria-label="Quote request progress" className="mt-6 grid grid-cols-3 gap-2">
        {steps.map((label, i) => <li key={label} aria-current={step === i + 1 ? "step" : undefined} className={`border-t-[3px] pt-3 text-[11px] font-semibold sm:text-xs ${step >= i + 1 ? "border-maroon text-maroon" : "border-maroon/10 text-[#70675f]"}`}><span className="mr-1.5">{i + 1 < step ? "✓" : `0${i + 1}`}</span>{label}</li>)}
      </ol>
    </div>
    <div className="p-5 sm:p-8">
      <div className="absolute h-0 w-0 overflow-hidden" aria-hidden="true"><label htmlFor="company_website">Leave blank</label><input id="company_website" name="company_website" tabIndex={-1} autoComplete="off" value={details.company_website} onChange={(e) => update("company_website", e.target.value)} /></div>
      {step === 1 && <div>
        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-maroon">Who are we protecting?</legend>
          <div className="grid grid-cols-2 gap-3">{(["personal", "business"] as Kind[]).map((item) => <button key={item} type="button" aria-pressed={kind === item} onClick={() => selectKind(item)} className={`min-h-24 rounded-xl border-2 p-4 text-left transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-maroon ${kind === item ? "border-maroon bg-maroon text-white" : "border-maroon/10 bg-white text-maroon hover:border-maroon/40"}`}><span className="block font-serif text-xl font-semibold">{item === "personal" ? "Personal" : "Business"}</span><span className={`mt-1 block text-xs leading-5 ${kind === item ? "text-white/80" : "text-[#70675f]"}`}>{item === "personal" ? "Your home, auto & life" : "Your company & employees"}</span></button>)}</div>
        </fieldset>
        <fieldset id="quote-coverage" tabIndex={-1} aria-describedby={errors.coverage ? "error-coverage" : undefined} className="mt-7 outline-none">
          <legend className="mb-1 text-sm font-semibold text-maroon">What coverage do you need?</legend>
          <p className="mb-4 text-xs leading-5 text-[#70675f]">Choose all that apply. Unsure? We can help you decide.</p>
          <div className="grid grid-cols-1 gap-2 min-[380px]:grid-cols-2">{[...options, "Help me decide"].map((option) => <label key={option} className={`flex min-h-14 cursor-pointer items-start gap-3 rounded-xl border p-3 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-maroon ${coverage.includes(option) ? "border-maroon/60 bg-maroon/5" : "border-maroon/10 hover:border-maroon/30"}`}><input type="checkbox" name="coverageNeeded" value={option} checked={coverage.includes(option)} onChange={() => { setCoverage((old) => old.includes(option) ? old.filter((x) => x !== option) : [...old, option]); setErrors((old) => ({ ...old, coverage: "" })); }} className="mt-0.5 h-4 w-4 shrink-0 accent-maroon" /><span className="min-w-0 text-sm font-semibold text-maroon">{option}{hints[option] && <span className="mt-1 block text-[11px] font-normal leading-4 text-[#70675f]">{hints[option]}</span>}</span></label>)}</div>
          {errors.coverage && <p id="error-coverage" className="mt-2 text-sm text-red-800">{errors.coverage}</p>}
        </fieldset>
        <div className="mt-7 max-w-xs">{field("zip", "ZIP code", "text", true, "postal-code")}</div>
        <p className="mt-2 text-xs text-[#70675f]">We serve individuals and businesses throughout Texas.</p>
      </div>}
      {step === 2 && <div className="space-y-6">
        <p className="text-xs text-[#70675f]">* Required fields</p>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {field("name", "Full name", "text", true, "name")}
          {kind === "business" && field("businessName", "Business name", "text", true, "organization")}
          {field("email", "Email address", "email", true, "email")}
          {field("phone", "Phone number", "tel", true, "tel")}
          {kind === "business" && field("industry", "Industry / type of business")}
        </div>
        <fieldset><legend className="mb-3 text-sm font-semibold text-maroon">How should we reach you?</legend><div className="flex gap-2">{["Phone", "Email"].map((method) => <label key={method} className={`flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border text-sm font-semibold ${details.preferredContactMethod === method ? "border-maroon bg-maroon/5 text-maroon" : "border-maroon/15 text-[#70675f]"}`}><input type="radio" name="preferredContactMethod" value={method} checked={details.preferredContactMethod === method} onChange={() => update("preferredContactMethod", method)} className="accent-maroon" />{method}</label>)}</div></fieldset>
        <details className="rounded-xl border border-maroon/10 bg-stone/50 p-4"><summary className="cursor-pointer text-sm font-semibold text-maroon">Already insured? Add your current policy details <span className="font-normal text-[#70675f]">(optional)</span></summary><div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">{field("currentCarrier", "Current insurance company")}{field("renewalDate", "Renewal / desired start date", "date")}</div></details>
        <div><label htmlFor="quote-notes" className="mb-2 block text-sm font-semibold text-maroon">Anything we should know? <span className="font-normal text-[#70675f]">(optional)</span></label><textarea id="quote-notes" name="notes" rows={3} maxLength={2000} value={details.notes} onChange={(e) => update("notes", e.target.value)} placeholder={kind === "business" ? "Tell us briefly what your business does and what you’d like help protecting." : "Tell us what you’d like help protecting, or ask a question."} className={`${fieldClass} resize-y`} /><p className="mt-2 text-xs leading-5 text-[#70675f]">Please leave out Social Security numbers, driver’s license numbers and payment details.</p></div>
      </div>}
      {step === 3 && <div>
        <div className="rounded-xl border border-maroon/10 bg-stone/60 p-5">
          <div className="mb-4 flex items-center justify-between gap-3"><h4 className="text-sm font-bold text-maroon">Your request</h4><button type="button" disabled={status === "sending"} onClick={() => setStep(1)} className="min-h-11 text-xs font-bold text-maroon underline underline-offset-4">Edit coverage</button></div>
          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-gold-dim">{kind === "personal" ? "Personal insurance" : "Business insurance"} · {details.zip}</p>
          <div className="flex flex-wrap gap-2">{coverage.map((item) => <span key={item} className="rounded-full border border-maroon/15 bg-white px-3 py-1.5 text-xs font-semibold text-maroon">{item}</span>)}</div>
          <dl className="mt-5 space-y-3 border-t border-maroon/10 pt-5 text-sm">{[["Name", details.name], ...(kind === "business" ? [["Business", details.businessName], ["Industry", details.industry]] : []), ["Email", details.email], ["Phone", details.phone], ["Contact by", details.preferredContactMethod], ["Current insurer", details.currentCarrier], ["Start / renewal", details.renewalDate], ["Your notes", details.notes]].filter(([, value]) => value).map(([label, value]) => <div key={label} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-4"><dt className="text-[#70675f]">{label}</dt><dd className="min-w-0 whitespace-pre-wrap break-words text-right font-medium text-charcoal [overflow-wrap:anywhere]">{value}</dd></div>)}</dl>
        </div>
        <label className="mt-5 flex cursor-pointer items-start gap-3 text-xs leading-6 text-[#655b52]"><input id="quote-consent" type="checkbox" required checked={details.consent} onChange={(e) => update("consent", e.target.checked)} aria-invalid={Boolean(errors.consent)} aria-describedby={errors.consent ? "error-consent" : undefined} className="mt-1 h-4 w-4 shrink-0 accent-maroon" /><span>I agree that Maroon Oak Brokerage may contact me by phone or email about this request. I have read the <Link href="/privacy" target="_blank" rel="noopener noreferrer" className="font-semibold text-maroon underline">Privacy Policy</Link>.</span></label>
        {errors.consent && <p id="error-consent" role="alert" className="mt-2 text-sm text-red-800">{errors.consent}</p>}
        <p className="mt-3 text-xs leading-5 text-[#70675f]">A quote request does not bind coverage or change an existing policy.</p>
      </div>}
      {message && <div role="alert" className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-900">{message}<p className="mt-2"><a className="font-bold underline" href="tel:+17374778228">Call 737-477-8228</a> or <a className="font-bold underline" href={emailFallback}>email this request instead</a>.</p><p className="mt-2 text-xs">The email option opens a draft in your email app. Review it and press Send to deliver it.</p></div>}
      <div className="mt-7 flex gap-3 border-t border-maroon/10 pt-6">
        {step > 1 && <button type="button" disabled={status === "sending"} onClick={() => { setStep((step - 1) as Step); setErrors({}); setMessage(""); }} className={secondary}>{step === 3 ? "Edit details" : "Back"}</button>}
        <button type="submit" disabled={status === "sending"} className={`${primary} flex-1`}>{status === "sending" ? "Sending your request…" : step === 1 ? "Continue to your details →" : step === 2 ? "Review your request →" : "Send my quote request →"}</button>
      </div>
      <p className="mt-4 text-center text-xs leading-5 text-[#70675f]">Free to request. No obligation. Guidance from a real advisor.</p>
    </div>
  </form>;
}
