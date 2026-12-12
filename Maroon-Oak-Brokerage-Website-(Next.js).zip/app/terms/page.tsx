import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = { title: "Terms of Use", description: "Information about using the Maroon Oak Brokerage website and requesting coverage.", alternates: { canonical: "/terms" } };
export default function TermsPage() {
  return <><PageHero breadcrumb="Terms" title="Terms of Use" subtitle="Information about using the Maroon Oak Brokerage website and requesting coverage." />
    <section className="bg-white py-14 md:py-20"><div className="mx-auto max-w-[820px] px-5 font-sans text-[15px] leading-7 text-[#55504a] md:px-8">
      <p className="mb-8 text-xs text-[#70675f]">Updated December 12, 2026</p>
      <h2 className="mb-3 font-serif text-xl font-semibold text-maroon">Website information</h2><p className="mb-7">This website provides general information about insurance coverage and Maroon Oak Brokerage. Coverage summaries and educational guides are not a substitute for the language, conditions, exclusions, and limits in an actual insurance policy.</p>
      <h2 className="mb-3 font-serif text-xl font-semibold text-maroon">Quote requests and coverage</h2><p className="mb-7">Submitting a form, sending an email, or leaving a message does not bind insurance, change a policy, or guarantee a quote. Coverage, pricing, eligibility, and effective dates depend on the applicable carrier, underwriting, and any required confirmation.</p>
      <h2 className="mb-3 font-serif text-xl font-semibold text-maroon">Available services</h2><p className="mb-7">The website is intended for individuals and businesses seeking insurance services in Texas. Available insurance products and markets vary. Contact us for licensing details and to confirm whether we can assist with your specific request.</p>
      <h2 className="mb-3 font-serif text-xl font-semibold text-maroon">Claims and urgent needs</h2><p className="mb-7">Do not use the quote form to report an emergency or a claim requiring immediate attention. Report claims through the carrier&rsquo;s official claims process using the information on your policy or insurance card. Our Claims page provides general guidance.</p>
      <h2 className="mb-3 font-serif text-xl font-semibold text-maroon">Responsible use</h2><p className="mb-7">Provide accurate contact details and information you are authorized to share. Do not use the website to submit spam, impersonate someone else, transmit harmful code, or attempt unauthorized access.</p>
      <h2 className="mb-3 font-serif text-xl font-semibold text-maroon">External links</h2><p className="mb-7">The site may link to information or services operated by other organizations. Their content, availability, and privacy practices are managed by those organizations.</p>
      <h2 className="mb-3 font-serif text-xl font-semibold text-maroon">Contact us</h2>
      <p>Questions? Email <a className="break-words font-semibold text-maroon underline decoration-gold underline-offset-4" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or call <a className="font-semibold text-maroon underline decoration-gold underline-offset-4" href={`tel:${siteConfig.phoneTel}`}>{siteConfig.phoneDisplay}</a>.</p>
    </div></section></>;
}
