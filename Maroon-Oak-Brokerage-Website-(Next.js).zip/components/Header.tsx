import Image from "next/image";
import Link from "next/link";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <>
      <div className="border-b border-gold/30 bg-[#5B0B1F] text-white">
        <div className="mx-auto flex min-h-10 max-w-[1600px] items-center justify-between px-5 text-[11px] font-semibold uppercase tracking-[0.08em] md:tracking-[0.24em] lg:px-8">
          <span>Texas-Rooted • Client-Focused</span>

          <span className="hidden md:block">
            Independent Insurance Brokerage
          </span>
        </div>
      </div>

      <header className="border-b border-maroon/10 bg-[#F8F4EB] text-maroon">
        <div className="mx-auto flex min-h-[76px] max-w-[1600px] items-center gap-2 px-4 lg:gap-5 lg:min-h-[112px] lg:px-8">
          <Link href="/" className="shrink-0">
            <Image
              src="/logo-primary.png"
              alt="Maroon Oak Brokerage"
              width={768}
              height={512}
              priority
              className="h-auto w-[96px] object-contain sm:w-[120px] lg:w-[144px]"
            />
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-4 xl:flex xl:gap-6">
            <Link
              href="/"
              className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.11em] text-maroon/85 transition hover:text-gold xl:text-xs"
            >
              Home
            </Link>

            <Link
              href="/personal-insurance"
              className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.11em] text-maroon/85 transition hover:text-gold xl:text-xs"
            >
              Personal
            </Link>

            <Link
              href="/business-insurance"
              className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.11em] text-maroon/85 transition hover:text-gold xl:text-xs"
            >
              Commercial
            </Link>

            <Link
              href="/about"
              className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.11em] text-maroon/85 transition hover:text-gold xl:text-xs"
            >
              About
            </Link>

            <Link
              href="/claims"
              className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.11em] text-maroon/85 transition hover:text-gold xl:text-xs"
            >
              Claims
            </Link>

            <Link
              href="/resources"
              className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.11em] text-maroon/85 transition hover:text-gold xl:text-xs"
            >
              Resources
            </Link>

            <Link
              href="/contact"
              className="whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.11em] text-maroon/85 transition hover:text-gold xl:text-xs"
            >
              Contact
            </Link>
          </nav>

          <div className="ml-auto hidden shrink-0 items-center gap-4 xl:flex">
            <a
              href="tel:+17374778228"
              className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-maroon transition hover:text-gold-dim xl:text-base"
            >
              <span className="text-gold">☎</span>
              737-477-8228
            </a>

            <Link
              href="/contact"
              className="whitespace-nowrap rounded-xl border border-gold bg-[#5B0B1F] px-4 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white transition hover:-translate-y-0.5 hover:bg-[#6D1027] xl:px-6 xl:py-4 xl:text-sm"
            >
              Get a Quote →
            </Link>
          </div>

          <div className="ml-auto xl:hidden">
            <MobileMenu />
          </div>
        </div>
      </header>
    </>
  );
}
