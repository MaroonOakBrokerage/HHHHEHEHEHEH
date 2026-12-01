import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-gold/30 bg-[linear-gradient(110deg,#090e14,#1d0910_65%,#3a0a18)] text-[#e7ded2] pt-[70px] pb-6">
      <div className="mx-auto max-w-[1200px] px-8">
        <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2.5">
              <Image
                src="/logo-icon-white.png"
                alt="Maroon Oak Brokerage"
                width={140}
                height={112}
                className="h-9 w-auto"
              />
            </div>
            <p className="mb-4 font-serif italic text-[14.5px] text-gold">{siteConfig.tagline}</p>
            <p className="mb-3 max-w-[280px] text-[13px] leading-relaxed">
              Maroon Oak Brokerage is an Aggie-founded independent insurance brokerage built on relationships,
              not transactions. We protect what matters most by understanding our clients first.
            </p>
            <p className="max-w-[280px] text-[13px] leading-relaxed text-[#e7ded2]">{siteConfig.serviceAreaShort}</p>
            <div className="mt-5 space-y-2 text-sm">
              <a href={`tel:${siteConfig.phoneTel}`} className="block text-white hover:text-gold">{siteConfig.phoneDisplay}</a>
              <a href={`mailto:${siteConfig.email}`} className="block break-all text-white hover:text-gold">{siteConfig.email}</a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-stone">Explore</h4>
            <ul className="space-y-3 text-[13.5px]">
              <li><Link href="/personal-insurance" className="transition-colors duration-200 hover:text-gold">Personal Insurance</Link></li>
              <li><Link href="/business-insurance" className="transition-colors duration-200 hover:text-gold">Business Insurance</Link></li>
              <li><Link href="/about" className="transition-colors duration-200 hover:text-gold">About Us</Link></li>
              <li><Link href="/contact" className="transition-colors duration-200 hover:text-gold">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-stone">Company</h4>
            <ul className="space-y-3 text-[13.5px]">
              <li><Link href="/claims" className="transition-colors duration-200 hover:text-gold">Claims</Link></li>
              <li><Link href="/resources" className="transition-colors duration-200 hover:text-gold">Resources</Link></li>
              <li><Link href="/privacy" className="transition-colors duration-200 hover:text-gold">Privacy Policy</Link></li>
              <li><Link href="/terms" className="transition-colors duration-200 hover:text-gold">Terms of Use</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-bold uppercase tracking-wider text-stone">Business Hours</h4>
            {siteConfig.hours.map((h) => (
              <div key={h.day} className="mb-2 flex justify-between text-[13px]">
                <span className="text-[#e7ded2]">{h.day}</span>
                <span>{h.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-stone/10 pt-6 text-xs text-[#e7ded2]">
          <span>&copy; {new Date().getFullYear()} Maroon Oak Brokerage. Founded 2026 • Independent Insurance Brokerage. All rights reserved.</span>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="transition-colors duration-200 hover:text-gold">Privacy</Link>
            <Link href="/terms" className="transition-colors duration-200 hover:text-gold">Terms</Link>
            <Link href="/contact" className="transition-colors duration-200 hover:text-gold">Licensing Questions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
