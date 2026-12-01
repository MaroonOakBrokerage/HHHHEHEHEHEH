import CoverageGuide from "@/components/CoverageGuide";
import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";
import TrustStrip from "@/components/TrustStrip";
import PersonalCommercialCards from "@/components/PersonalCommercialCards";
import Button from "@/components/Button";
import { Card } from "@/components/Card";
import ExplorerTiles from "@/components/ExplorerTiles";
import ProcessSteps from "@/components/ProcessSteps";
import FAQAccordion from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import ContinueExploring from "@/components/ContinueExploring";
import ImageSplit from "@/components/ImageSplit";
import Reveal from "@/components/Reveal";
import {
  CheckCircleIcon,
  HandshakeIcon,
  ShieldIcon,
  ClockIcon,
  PinIcon,
  DocumentIcon,
} from "@/components/Icons";
import { OakRingAccent } from "@/components/SectionDivider";
import {
  homeFaqs,
  resourceArticles,
  heroImages,
  whatYouCanExpect,
  explorerTiles,
  processSteps,
  lifeEvents,
  industries,
  team,
  siteConfig,
} from "@/lib/data";

export default function HomePage() {
  return (
    <>
        {/* Hero */}
      <Hero />

      {/* Quiet credibility band */}
      <TrustStrip />

      {/* Mobile Only - Get visitors to coverage quickly */}
      <div className="lg:hidden">
        <PersonalCommercialCards />
      </div>

      {/* Why Clients Choose Maroon Oak */}
      <section className="bg-stone py-12 md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-[3px] text-gold-dim md:mb-4 md:text-xs">
            Why Maroon Oak
          </p>

          <h2 className="mx-auto mb-4 max-w-[720px] text-center font-serif text-[28px] font-semibold leading-tight text-maroon md:mb-5 md:text-[38px]">
            Why Clients Choose Maroon Oak
          </h2>

          <p className="mx-auto mb-9 max-w-[640px] text-center font-sans text-[15px] leading-7 text-[#55504a] md:mb-14 md:text-[17px]">
            Independent advice, clear explanations, and one team that takes the
            time to understand what matters to you.
          </p>

          {/* Mobile Only - Three most important reasons */}
          <Reveal className="grid grid-cols-1 gap-5 md:hidden">
            <Card
              icon={<CheckCircleIcon className="h-6 w-6 stroke-maroon" />}
              title="Understanding First"
            >
              We listen before making recommendations and build coverage around
              your actual needs.
            </Card>

            <Card
              icon={<ShieldIcon className="h-6 w-6 stroke-maroon" />}
              title="Independent Advice"
            >
              We explain available coverage options with your needs in mind.
            </Card>

            <Card
              icon={<HandshakeIcon className="h-6 w-6 stroke-maroon" />}
              title="A Dedicated Advisor"
            >
              Work with a real advisor who knows your account, not a rotating
              call-center queue.
            </Card>
          </Reveal>

          {/* Tablet and Desktop - Full six-card section */}
          <Reveal className="hidden grid-cols-1 gap-8 md:grid md:grid-cols-3">
            <Card
              icon={<CheckCircleIcon className="h-6 w-6 stroke-maroon" />}
              title="Understanding First"
            >
              We never recommend before we&rsquo;ve listened. Every relationship
              starts with your goals — not our product list.
            </Card>

            <Card
              icon={<ShieldIcon className="h-6 w-6 stroke-maroon" />}
              title="Real Education"
            >
              Plain-language answers about your coverage, before we ever discuss
              premiums or push a policy.
            </Card>

            <Card
              icon={<HandshakeIcon className="h-6 w-6 stroke-maroon" />}
              title="Genuine Relationships"
            >
              One advisor who actually knows your account — not a call center or
              a rotating queue.
            </Card>

            <Card
              icon={<ClockIcon className="h-6 w-6 stroke-maroon" />}
              title="Long-Term Partnership"
            >
              Our goal isn&rsquo;t to become one of the largest brokerages.
              It&rsquo;s to become one of the most trusted.
            </Card>

            <Card
              icon={<PinIcon className="h-6 w-6 stroke-maroon" />}
              title="No Pressure, Ever"
            >
              We give you the facts and the time to decide. No scripts, no
              quotas, no rushed decisions.
            </Card>

            <Card
              icon={<HandshakeIcon className="h-6 w-6 stroke-maroon" />}
              title="Independent Advice"
            >
              We focus on your interests and the coverage options available for your situation.
            </Card>
          </Reveal>
        </div>
      </section>

          {/* Guided explorer - desktop only */}
      <div className="hidden lg:block">
        <section className="bg-white py-24">
          <div className="mx-auto max-w-[1200px] px-8">
            <p className="mb-4 text-center text-xs font-bold uppercase tracking-[3px] text-gold-dim">
              Find Your Coverage
            </p>

            <h2 className="mx-auto mb-5 max-w-[720px] text-center font-serif text-3xl font-semibold text-maroon md:text-[38px]">
              What Are You Looking to Protect?
            </h2>

            <p className="mx-auto mb-14 max-w-[640px] text-center font-sans text-[17px] text-[#55504a]">
              Choose what matters most to you, and we&rsquo;ll point you to the
              coverage that fits.
            </p>

            <ExplorerTiles tiles={explorerTiles} />
          </div>
        </section>
      </div>

      {/* How it works */}
      <section
        id="how-it-works"
        className="scroll-mt-24 bg-stone py-12 md:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-[3px] text-gold-dim md:mb-4 md:text-xs">
            How It Works
          </p>

          <h2 className="mx-auto mb-4 max-w-[720px] text-center font-serif text-[28px] font-semibold leading-tight text-maroon md:mb-5 md:text-[38px]">
            A Simple, Honest Process
          </h2>

          <p className="mx-auto mb-9 max-w-[640px] text-center font-sans text-[15px] leading-7 text-[#55504a] md:mb-14 md:text-[17px]">
            Tell us what you need protected, review clear options, and choose the
            coverage that fits.
          </p>

          <ProcessSteps steps={processSteps} />
        </div>
      </section>

      {/* Personal and commercial cards - desktop only here */}
      <div className="hidden lg:block">
        <PersonalCommercialCards />
      </div>


      {/* Life Events - desktop only */}
      <div className="hidden lg:block">
        <ImageSplit
          image={heroImages.livingRoomAlt}
          eyebrow="Life Events We Help Protect"
          title="Coverage That Moves With Your Life"
          ctaLabel="Explore Personal Insurance"
          ctaHref="/personal-insurance"
        >
          <p className="mb-5">
            Buying a home, getting married, growing a family, sending a kid to
            college &mdash; every milestone changes what you need to protect.
          </p>

          <div className="flex flex-wrap gap-2">
            {lifeEvents.slice(0, 6).map((event) => (
              <Link
                key={event.label}
                href={event.href}
                className="rounded-full border border-maroon/20 px-3.5 py-1.5 text-[12px] font-semibold text-maroon transition-colors duration-200 hover:border-maroon hover:bg-maroon/5"
              >
                {event.label}
              </Link>
            ))}
          </div>
        </ImageSplit>
      </div>

      {/* Industries - desktop only */}
      <div className="hidden lg:block">
        <ImageSplit
          image={heroImages.contractorSite}
          eyebrow="Industries We Help"
          title="Built Around How Your Business Actually Runs"
          reverse
          ctaLabel="Explore Business Insurance"
          ctaHref="/business-insurance"
        >
          <p className="mb-5">
            From contractors and trades to restaurants, retail, and professional
            offices, we build coverage around the real risks of your industry
            &mdash; not a generic package.
          </p>

          <div className="flex flex-wrap gap-2">
            {industries.slice(0, 6).map((industry) => (
              <Link
                key={industry.label}
                href={industry.href}
                className="rounded-full border border-maroon/20 px-3.5 py-1.5 text-[12px] font-semibold text-maroon transition-colors duration-200 hover:border-maroon hover:bg-maroon/5"
              >
                {industry.label}
              </Link>
            ))}
          </div>
        </ImageSplit>
      </div>

      <CoverageGuide />

      {/* Photo-free leadership, preserving existing roles and biographies */}
      <section className="bg-white py-14 md:py-20" aria-labelledby="leadership-title">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-gold-dim">Our Leadership</p>
          <h2 id="leadership-title" className="mb-5 font-serif text-3xl font-semibold text-maroon md:text-[38px]">The People Behind Maroon Oak</h2>
          <p className="mb-9 max-w-2xl text-sm leading-7 text-[#55504a]">A Texas-rooted team focused on understanding your needs and building lasting relationships.</p>
          <div className="grid grid-cols-1 gap-x-6 gap-y-6 border-t border-maroon/15 pt-7 sm:grid-cols-2 lg:grid-cols-5">
            {team.map((member) => (
              <div key={member.name} className="border-l-2 border-gold/70 pl-4">
                <h3 className="font-serif text-lg font-semibold text-maroon">{member.name}</h3>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-wide text-gold-dim">{member.role}</p>
                <p className="mt-3 text-sm leading-6 text-[#55504a]">{member.description}</p>
              </div>
            ))}
          </div>
          <Link href="/about" className="mt-8 inline-block text-xs font-bold uppercase tracking-wide text-maroon underline decoration-gold underline-offset-8">Meet the Team</Link>
        </div>
      </section>
           {/* Our Story - desktop only */}
      <div className="hidden lg:block">
        <section className="relative overflow-hidden py-24 text-stone">
          <Image
            src={heroImages.office.url}
            alt={heroImages.office.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-[linear-gradient(100deg,rgba(58,10,24,0.94)_0%,rgba(14,12,11,0.90)_55%,rgba(14,12,11,0.75)_100%)]" />

          <span className="absolute bottom-3 right-4 z-10 text-[10px] text-stone/30">
            Photo: {heroImages.office.credit}
          </span>

          <div className="relative z-10 mx-auto max-w-[1200px] px-8">
            <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2">
              <div>
                <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-gold">
                  Our Story
                </p>

                <h2 className="mb-5 font-serif text-3xl font-semibold md:text-[38px]">
                  Rooted in Texas. Built on Trust.
                </h2>

                <p className="mb-6 font-sans text-stone/82">
                  Maroon Oak Brokerage was founded on the belief that insurance
                  should be built on relationships, not transactions. Our mission
                  is to protect what matters most by first understanding the
                  people we serve.
                </p>

                <p className="mb-8 font-serif text-[15px] italic text-gold">
                  {siteConfig.heritage.line}
                </p>

                <Button href="/about" variant="outline-dark">
                  Read Our Story
                </Button>
              </div>

              <div className="border-l-2 border-gold pl-6">
                <p className="mb-4 font-serif text-xl leading-relaxed text-white">Our work begins with listening, not selling.</p>
                <p className="text-sm leading-7 text-white/80">Based in Texas, serving clients remotely across the state.</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* What You Can Expect */}
      <section className="bg-stone py-12 md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-[3px] text-gold-dim md:mb-4 md:text-xs">
            Our Standard
          </p>

          <h2 className="mx-auto mb-4 max-w-[720px] text-center font-serif text-[28px] font-semibold leading-tight text-maroon md:mb-5 md:text-[38px]">
            What You Can Expect
          </h2>

          <p className="mx-auto mb-9 max-w-[640px] text-center font-sans text-[15px] leading-7 text-[#55504a] md:mb-14 md:text-[17px]">
            Clear communication, honest guidance, and service from people who
            know your account.
          </p>

          {/* Mobile - first three standards only */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {whatYouCanExpect.slice(0, 3).map((item) => (
              <div
                key={item.title}
                className="flex gap-4 rounded-xl border border-charcoal/10 bg-white p-5 shadow-sm"
              >
                <CheckCircleIcon className="mt-0.5 h-5 w-5 flex-shrink-0 stroke-gold-dim" />

                <div>
                  <h3 className="mb-1.5 font-serif text-[15px] font-semibold text-maroon">
                    {item.title}
                  </h3>

                  <p className="font-sans text-[13.5px] leading-6 text-[#55504a]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Tablet and desktop - all standards */}
          <div className="hidden grid-cols-1 gap-6 md:grid md:grid-cols-3">
            {whatYouCanExpect.map((item) => (
              <div
                key={item.title}
                className="flex gap-4 rounded-lg border border-charcoal/10 bg-white p-6"
              >
                <CheckCircleIcon className="mt-0.5 h-5 w-5 flex-shrink-0 stroke-gold-dim" />

                <div>
                  <h3 className="mb-1.5 font-serif text-[15px] font-semibold text-maroon">
                    {item.title}
                  </h3>

                  <p className="font-sans text-[13.5px] text-[#55504a]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Educational resources - desktop only */}
      <div className="hidden lg:block">
        <section className="bg-stone py-24">
          <div className="mx-auto max-w-[1200px] px-8">
            <p className="mb-4 text-center text-xs font-bold uppercase tracking-[3px] text-gold-dim">
              Learn Before You Buy
            </p>

            <h2 className="mx-auto mb-5 max-w-[720px] text-center font-serif text-3xl font-semibold text-maroon md:text-[38px]">
              Educational Resources
            </h2>

            <p className="mx-auto mb-14 max-w-[640px] text-center font-sans text-[17px] text-[#55504a]">
              Understanding First isn&rsquo;t a tagline &mdash; it&rsquo;s why
              we publish plain-language guides before we ever talk price.
            </p>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {resourceArticles.slice(0, 3).map((article) => (
                <div
                  key={article.title}
                  className="group overflow-hidden rounded-lg border border-charcoal/10 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-md"
                >
                  <div className="relative flex h-[154px] items-center justify-center overflow-hidden bg-gradient-to-br from-maroon-deep to-maroon">
                    <OakRingAccent className="pointer-events-none absolute -bottom-8 -right-8 h-32 w-32 text-gold/10" />

                    <DocumentIcon className="relative h-10 w-10 stroke-gold/80 transition-transform duration-300 group-hover:scale-110" />
                  </div>

                  <div className="p-6">
                    <div className="mb-2.5 text-[10.5px] font-bold uppercase tracking-wide text-gold-dim">
                      {article.category}
                    </div>

                    <h3 className="mb-2.5 font-serif text-[17px] font-semibold text-maroon">
                      {article.title}
                    </h3>

                    <p className="mb-4 font-sans text-[13.5px] text-[#55504a]">
                      {article.description}
                    </p>

                    <Link
                      href={`/resources/${article.slug}`}
                      className="text-xs font-bold uppercase tracking-wide text-gold-dim transition-colors duration-200 hover:text-maroon"
                    >
                      Read the Guide &rarr;
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Button href="/resources" variant="outline">
                Visit the Resource Library
              </Button>
            </div>
          </div>
        </section>
      </div>

            {/* FAQ */}
      <section className="bg-white py-12 md:py-24">
        <div className="mx-auto max-w-[1200px] px-5 md:px-8">
          <p className="mb-3 text-center text-[11px] font-bold uppercase tracking-[3px] text-gold-dim md:mb-4 md:text-xs">
            Common Questions
          </p>

          <h2 className="mx-auto mb-9 max-w-[720px] text-center font-serif text-[28px] font-semibold leading-tight text-maroon md:mb-14 md:text-[38px]">
            Frequently Asked Questions
          </h2>

          {/* Mobile - first four questions */}
          <div className="md:hidden">
            <FAQAccordion
              items={homeFaqs.slice(0, 4).map((faq) => ({
                q: faq.q,
                a: faq.a,
              }))}
            />
          </div>

          {/* Tablet and desktop - all questions */}
          <div className="hidden md:block">
            <FAQAccordion
              items={homeFaqs.map((faq) => ({
                q: faq.q,
                a: faq.a,
              }))}
            />
          </div>
        </div>
      </section>

      {/* Continue Exploring - desktop only */}
      <div className="hidden lg:block">
        <ContinueExploring
          items={[
            {
              label: "Personal Insurance",
              description:
                "Auto, home, life, and more — matched to your household.",
              href: "/personal-insurance",
            },
            {
              label: "Business Insurance",
              description:
                "Coverage built around how your business actually operates.",
              href: "/business-insurance",
            },
            {
              label: "Claims",
              description: "See how claims work and what to do first.",
              href: "/claims",
            },
          ]}
        />
      </div>

      <CTASection
        title="Ready to Protect What Matters Most?"
        description="Tell us what matters to you. We will help you understand available coverage options and next steps."
      />
    </>
  );
}
