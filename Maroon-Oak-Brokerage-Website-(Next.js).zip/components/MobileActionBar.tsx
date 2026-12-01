"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PhoneIcon, HomeIcon, BuildingIcon } from "./Icons";
import { siteConfig } from "@/lib/data";

// Sticky mobile-only action bar. Hidden on lg+ screens where the header's
// phone number and "Get a Quote" button are already visible.
export default function MobileActionBar() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-[150] flex min-h-16 items-stretch pb-[env(safe-area-inset-bottom)] border-t border-charcoal/10 bg-white/97 shadow-[0_-4px_16px_rgba(14,12,11,0.08)] backdrop-blur lg:hidden"
    >
      <a
        href={`tel:${siteConfig.phoneTel}`}
        className="flex min-w-0 min-h-16 flex-1 flex-col items-center justify-center gap-1 border-r border-charcoal/10 text-[11px] font-bold uppercase tracking-wide text-maroon transition-colors duration-200 active:bg-maroon/5"
      >
        <PhoneIcon className="h-[18px] w-[18px] stroke-maroon" />
        Call
      </a>
      <Link
        href="/personal-insurance"
        className={`flex min-w-0 min-h-16 flex-1 flex-col items-center justify-center gap-1 border-r border-charcoal/10 text-[11px] font-bold uppercase tracking-wide transition-colors duration-200 active:bg-maroon/5 ${
          pathname === "/personal-insurance" ? "text-maroon" : "text-maroon/60"
        }`}
      >
        <HomeIcon className="h-[18px] w-[18px] stroke-current" />
        Personal
      </Link>
      <Link
        href="/business-insurance"
        className={`flex min-w-0 min-h-16 flex-1 flex-col items-center justify-center gap-1 border-r border-charcoal/10 text-[11px] font-bold uppercase tracking-wide transition-colors duration-200 active:bg-maroon/5 ${
          pathname === "/business-insurance" ? "text-maroon" : "text-maroon/60"
        }`}
      >
        <BuildingIcon className="h-[18px] w-[18px] stroke-current" />
        Business
      </Link>
      <Link
        href={pathname === "/business-insurance" ? "/contact?protecting=business#quote" : "/contact#quote"}
        className="flex min-w-0 min-h-16 flex-1 flex-col items-center justify-center gap-1 bg-gold text-[11px] font-bold uppercase tracking-wide text-maroon-deep transition-transform duration-200 active:scale-95"
      >
        Get a Quote
      </Link>
    </nav>
  );
}
