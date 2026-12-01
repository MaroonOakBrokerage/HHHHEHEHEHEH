"use client";
import { useId, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { personalCoverageOptions, businessCoverageOptions } from "@/lib/data";
type Protecting = "personal" | "business";
export default function QuoteCard({ protecting, onProtectingChange }: { protecting: Protecting; onProtectingChange: (value: Protecting) => void }) {
  const router = useRouter();
  const headingId = useId();
  const [coverage, setCoverage] = useState("");
  const options = protecting === "personal" ? personalCoverageOptions : businessCoverageOptions;
  function changeType(value: Protecting) { if (protecting !== value) { onProtectingChange(value); setCoverage(""); } }
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const params = new URLSearchParams({ protecting });
    if (coverage) params.set("coverage", coverage);
    router.push(`/contact?${params.toString()}#quote`);
  }
  return (
    <div role="group" aria-labelledby={headingId} className="w-full border border-white/25 bg-[#151417] p-4 shadow-xl sm:p-8">
      <div className="mb-7 grid grid-cols-2 overflow-hidden border border-white/25" aria-label="Select insurance type">
        {(["personal", "business"] as const).map((value) => (
          <button key={value} type="button" aria-pressed={protecting === value} onClick={() => changeType(value)}
            className={`min-h-12 px-3 py-3 text-[11px] font-bold uppercase tracking-wide transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold ${protecting === value ? "bg-gold text-maroon" : "bg-transparent text-white hover:bg-white/15"}`}>
            {value === "personal" ? "Personal" : "Commercial"}
          </button>
        ))}
      </div>
      <h2 id={headingId} className="mb-2 font-serif text-2xl font-semibold text-white">{protecting === "personal" ? "Protect What Matters at Home" : "Protect Your Business"}</h2>
      <p className="mb-7 text-sm leading-6 text-white">{protecting === "personal" ? "Tell us the coverage you are exploring and we'll take it from there." : "Tell us what kind of business coverage you need to get started."}</p>
      <form onSubmit={handleSubmit}>
        <label htmlFor="hero-coverage" className="mb-2 block text-xs font-bold uppercase tracking-wide text-white">Insurance Coverage</label>
        <select id="hero-coverage" value={coverage} onChange={(event) => setCoverage(event.target.value)}
          className="mb-5 min-h-12 w-full border border-white/30 [color-scheme:dark] bg-[#28252a] px-3 text-base text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold">
          <option value="">Not sure yet / Let us talk</option>
          {options.map((item) => <option key={item} value={item}>{item}</option>)}
        </select>
        <button type="submit" className="min-h-12 w-full bg-maroon px-5 py-3 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#7b1835] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">Continue to Quote Request</button>
      </form>
      <p className="mt-5 text-center text-xs text-white">No obligation. No sensitive financial details requested.</p>
    </div>
  );
}
