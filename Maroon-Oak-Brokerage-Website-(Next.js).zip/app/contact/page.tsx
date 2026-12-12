import type { Metadata } from "next";
import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import FAQAccordion from "@/components/FAQAccordion";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Request personal or business insurance guidance from Maroon Oak Brokerage. Tell us what you need and connect with an independent Texas advisor.",
  alternates: { canonical: "/contact" },
};
const faqs = [
  { q: "What happens after I send my request?", a: "An advisor reviews your needs and contacts you by your preferred method during business hours. We may ask a few follow-up questions before preparing coverage options." },
  { q: "Do I need my current policy details?", a: "No. Your current insurer and renewal date are helpful, but optional. We can start with what you know." },
  { q: "Is requesting a quote free?", a: "Yes. There is no cost or obligation to request a quote. Submitting a request does not bind coverage or change an existing policy." },
  { q: "Can you help if I’m not sure what coverage I need?", a: "Absolutely. Choose ‘Help me decide’ in the form, and an advisor will talk through your situation with you." },
];
export default function ContactPage() {
  return <>
    <section className="border-b border-gold/20 bg-maroon-deep py-12 text-stone md:py-16">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs text-stone/70"><Link href="/" className="hover:text-gold">Home</Link><span className="mx-3" aria-hidden="true">/</span><span aria-current="page">Request a quote</span></nav>
        <p className="mb-4 text-[11px] font-bold uppercase tracking-[0.24em] text-gold">Your next chapter. Thoughtfully protected.</p>
        <h1 className="max-w-3xl font-serif text-4xl font-semibold leading-[1.1] sm:text-5xl md:text-[56px]">Good coverage starts<br className="hidden sm:block" /> with understanding.</h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-stone/80">Tell us what you need protected. We’ll listen, answer your questions, and help you explore the right options.</p>
      </div>
    </section>
    <section id="quote" className="scroll-mt-6 bg-stone py-10 md:py-16">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-10 px-5 md:px-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <aside className="order-2 lg:order-1 lg:sticky lg:top-8">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.22em] text-gold-dim">A more personal approach</p>
          <h2 className="max-w-sm font-serif text-3xl font-semibold leading-tight text-maroon">An advisor in your corner.</h2>
          <p className="mt-4 max-w-sm text-sm leading-7 text-[#655b52]">Insurance is a conversation, not a guessing game. We take the time to understand your life or business before making recommendations.</p>
          <ol className="my-7 space-y-5">{[
            ["We listen", "Tell us what matters and where you need help."],
            ["We explore", "We review available options around your needs."],
            ["You decide", "Get clear explanations, without pressure."],
          ].map(([title, copy], i) => <li key={title} className="flex gap-4"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/60 text-xs font-semibold text-maroon">0{i + 1}</span><div><h3 className="text-sm font-bold text-maroon">{title}</h3><p className="mt-1 text-sm leading-6 text-[#655b52]">{copy}</p></div></li>)}</ol>
          <div className="rounded-2xl border border-maroon/10 bg-white p-6">
            <h3 className="font-serif text-xl font-semibold text-maroon">Prefer to talk?</h3>
            <a href={`tel:${siteConfig.phoneTel}`} className="mt-4 block text-xl font-semibold text-maroon hover:underline">{siteConfig.phoneDisplay}</a>
            <a href={`mailto:${siteConfig.email}`} className="mt-2 block break-words text-sm text-[#655b52] underline decoration-gold underline-offset-4">{siteConfig.email}</a>
            <dl className="mt-5 space-y-2 border-t border-maroon/10 pt-5 text-xs leading-5 text-[#655b52]">{siteConfig.hours.map((item) => <div key={item.day} className="flex flex-wrap justify-between gap-x-3"><dt>{item.day}</dt><dd>{item.time}</dd></div>)}</dl>
            <p className="mt-4 text-xs leading-5 text-[#70675f]">Texas-rooted. Serving clients remotely across the state.</p>
          </div>
        </aside>
        <div className="order-1 min-w-0 lg:order-2"><QuoteForm /></div>
      </div>
    </section>
    <section className="bg-white py-14 md:py-20"><div className="mx-auto max-w-[820px] px-5 md:px-8"><p className="mb-3 text-center text-[11px] font-bold uppercase tracking-[0.22em] text-gold-dim">Before you begin</p><h2 className="mb-8 text-center font-serif text-3xl font-semibold text-maroon">A few helpful answers.</h2><FAQAccordion items={faqs} /><p className="mt-7 text-center text-sm text-[#655b52]">Need help with an existing claim? <Link href="/claims" className="font-semibold text-maroon underline decoration-gold underline-offset-4">Visit our claims guide</Link>.</p></div></section>
  </>;
}
