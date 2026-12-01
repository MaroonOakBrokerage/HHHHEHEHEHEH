"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import QuoteCard from "@/components/QuoteCard";
import { heroImages, siteConfig } from "@/lib/data";
type Protecting = "personal" | "business";
export default function Hero() {
  const [protecting, setProtecting] = useState<Protecting>("personal");
  const business = protecting === "business";
  return (
    <section className="relative isolate flex min-h-[630px] items-center overflow-hidden py-8 sm:py-16 lg:min-h-[680px] lg:py-20">
      <div className="absolute inset-0 -z-20">
        <Image src={heroImages.homeExterior.url} alt="" fill priority sizes="100vw" className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${business ? "opacity-0" : "opacity-100"}`} />
        <Image src={heroImages.contractorSite.url} alt="" fill sizes="100vw" className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${business ? "opacity-100" : "opacity-0"}`} />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(24,10,17,0.96),rgba(24,10,17,0.86))] lg:bg-[linear-gradient(100deg,rgba(24,10,17,0.95)_0%,rgba(50,10,24,0.87)_48%,rgba(10,14,19,0.64)_100%)]" />
      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-7 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 lg:px-8">
        <div>
          <p className="mb-6 inline-flex border border-gold/60 px-3 py-2 text-[11px] font-bold uppercase tracking-[0.15em] text-gold">{siteConfig.heritage.badge}</p>
          <h1 className="max-w-[700px] font-serif text-[clamp(32px,9vw,43px)] font-medium leading-[1.08] text-white sm:text-[58px] lg:text-[70px]">Understanding First.<br /><span>Insurance Second.</span></h1>
          <div className="my-7 h-0.5 w-16 bg-gold" aria-hidden="true" />
          <p aria-live="polite" className="max-w-[580px] text-[16px] leading-8 text-white/95 sm:text-[18px]">
            {business ? "Texas business insurance for contractors, restaurants, retail, professional services, and growing operations. Start with a conversation about your risks." : "Texas personal insurance for your home, vehicles, family, and future. Clear guidance begins with understanding what matters to you."}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link className="inline-flex min-h-12 items-center justify-center bg-gold px-6 py-3 text-xs font-bold uppercase tracking-wider text-maroon transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold" href={`/contact?protecting=${protecting}#quote`}>Request a Quote</Link>
            <Link className="text-sm font-semibold text-white underline decoration-gold underline-offset-8 transition hover:text-gold" href={business ? "/business-insurance" : "/personal-insurance"}>{business ? "Explore Business Coverage" : "Explore Personal Coverage"}</Link>
          </div>
        </div>
        <div className="w-full max-w-[460px] justify-self-center lg:justify-self-end">
          <QuoteCard protecting={protecting} onProtectingChange={setProtecting} />
        </div>
      </div>
    </section>
  );
}
