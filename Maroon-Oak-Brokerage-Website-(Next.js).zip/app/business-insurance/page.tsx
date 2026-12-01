import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import CoverageBlock from "@/components/CoverageBlock";
import CTASection from "@/components/CTASection";
import ContinueExploring from "@/components/ContinueExploring";
import IndustryCards from "@/components/IndustryCards";
import ImageSplit from "@/components/ImageSplit";
import { businessProducts, heroImages } from "@/lib/data";

export const metadata: Metadata = {
  title: "Texas Business Insurance | Commercial & Contractor Coverage",
  description:
    "Commercial insurance for Texas businesses from Maroon Oak Brokerage: general liability, workers' comp, commercial auto, BOP, cyber liability, D&O, EPLI, bonds, and contractor insurance in Texas.",
  alternates: { canonical: "/business-insurance" },
};

export default function BusinessInsurancePage() {
  return (
    <>
      <PageHero
        image="dataCenterAerial"
        breadcrumb="Business Insurance"
        title="Business Insurance Built Around How You Actually Operate."
        subtitle="From a first-year LLC to an established commercial operation, we match coverage to your real risk — not a one-size-fits-all package."
      />

     <ImageSplit
  image={heroImages.businessTeamMeeting}
  eyebrow="Coverage Built Around Your Business"
  title="Insurance That Matches How You Actually Operate"
>
  <p>
    Every business carries different risks. We take time to understand your
    employees, vehicles, property, contracts, equipment, and day-to-day
    operations before recommending coverage.
  </p>

  <p>
    Whether you run a contracting company, restaurant, retail store,
    professional office, or growing commercial operation, we build an
    insurance program around the way your business truly works.
  </p>
</ImageSplit>
      <section className="bg-stone py-16 md:py-20">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <div className="relative min-h-[280px] overflow-hidden border border-maroon/10 sm:min-h-[380px]">
              <Image src={heroImages.plumberWorking.url} alt={heroImages.plumberWorking.alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
            </div>
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-gold-dim">Trade Specialty</p>
              <h2 className="mb-5 font-serif text-3xl font-semibold text-maroon">Insurance for Texas Plumbing Contractors</h2>
              <p className="mb-5 leading-7 text-[#55504a]">From service calls to larger installations, plumbing contractors face exposures involving property damage, completed operations, work vehicles, tools, and employees. We will discuss how your contracts and operations affect the protection you may need.</p>
              <p className="mb-6 text-sm leading-6 text-[#55504a]">Potential options include general liability, commercial auto, workers&apos; compensation, inland marine, and umbrella liability. Availability, terms, exclusions, and limits depend on the insurer and underwriting.</p>
              <a href="/contact?protecting=business&coverage=General+Liability#quote" className="inline-flex min-h-12 items-center bg-maroon px-6 py-3 text-xs font-bold uppercase tracking-wide text-white hover:bg-maroon-light">Request a Plumbing Insurance Quote</a>
              <p className="mt-3 text-xs text-[#77716b]">Image: Sergei Starostin / Pexels</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-[1200px] px-8">
          <p className="mb-4 text-center text-xs font-bold uppercase tracking-[3px] text-gold-dim">Find Your Industry</p>
          <h2 className="mx-auto mb-5 max-w-[720px] text-center font-serif text-3xl font-semibold text-maroon md:text-[38px]">
            Built Around Your Industry
          </h2>
          <p className="mx-auto mb-14 max-w-[640px] text-center font-sans text-[17px] text-[#55504a]">
            From plumbing and construction to restaurants, retail, and professional services, explore coverage considerations relevant to your operation.
          </p>
          <IndustryCards />
        </div>
      </section>

      <section className="bg-stone py-14">
        <div className="mx-auto max-w-[1200px] px-8 text-center">
          <p className="mb-5 text-xs font-bold uppercase tracking-[3px] text-gold-dim">Jump to a Coverage Line</p>
          <div className="flex flex-wrap justify-center gap-2">
            {businessProducts.map((p) => (
              <a
                key={p.id}
                href={`#${p.id}`}
                className="rounded border border-maroon/30 px-4 py-2.5 text-xs font-bold uppercase tracking-wide text-maroon transition-colors duration-200 hover:border-maroon hover:bg-maroon/5"
              >
                {p.name}
              </a>
            ))}
          </div>
        </div>
      </section>

      {businessProducts.map((product, i) => (
        <CoverageBlock key={product.id} product={product} reverse={i % 2 === 1} />
      ))}

      <ImageSplit
        image={heroImages.warehouseBoxes}
        eyebrow="How We Help"
        title="From First Policy to Full Program"
        reverse
      >
        <p>
          As your business grows &mdash; more employees, more vehicles, more property &mdash; your coverage needs to
          grow with it. We revisit your program at every renewal so it always matches how you actually operate
          today, not how you operated when you first signed on.
        </p>
      </ImageSplit>

      <CTASection
        title="Not Sure What Your Business Needs?"
        description="We'll walk through your actual operations with you before recommending a single policy — that's Understanding First, applied to business coverage."
      />

      <ContinueExploring
        items={[
          { label: "Personal Insurance", description: "See coverage for your auto, home, family, and more.", href: "/personal-insurance" },
          { label: "About Us", description: "Learn the philosophy behind how we serve clients.", href: "/about" },
          { label: "Claims", description: "Understand how claims work and what to do first.", href: "/claims" },
        ]}
      />
    </>
  );
}
