
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about-us" },
  { label: "Why KarzzFree", href: "/why-karzzfree" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollableHeight <= 0) {
        setScrollProgress(0);
        return;
      }

      const progress = (window.scrollY / scrollableHeight) * 100;

      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    updateScrollProgress();

    window.addEventListener("scroll", updateScrollProgress, {
      passive: true,
    });

    window.addEventListener("resize", updateScrollProgress);

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
    };
  }, []);

  return (
    <header className="sticky top-0 z-[100] w-full bg-white shadow-sm">
      {/* SCROLL PROGRESS LINE */}
      <div className="absolute left-0 top-0 z-[110] h-[3px] w-full bg-white">
        <div
          className="h-full transition-[width] duration-100 ease-out"
          style={{
            width: `${scrollProgress}%`,
            background:
              "linear-gradient(90deg, #0054a6 0%, #00b4d8 50%, #7c3aed 100%)",
            boxShadow: "0 0 10px rgba(0, 180, 216, 0.35)",
          }}
        />
      </div>

      {/* DESKTOP / MAIN NAVBAR */}
      <nav className="mx-auto flex h-[76px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-12 xl:px-16">
        {/* LOGO */}
        <Link
          href="/"
          aria-label="KarzzFree Home"
          onClick={() => setMobileMenuOpen(false)}
          className="flex shrink-0 items-center"
        >
          <Image
            src="/images/karzzfree-logo.png"
            alt="KarzzFree"
            width={500}
            height={70}
            priority
            className="block h-auto max-h-[48px] w-[140px] object-contain sm:w-[160px] lg:w-[180px]"
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden flex-1 items-center justify-center lg:flex">
          <div className="flex items-center gap-5 xl:gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="whitespace-nowrap text-[14px] font-medium text-[#20243a] transition-colors duration-200 hover:text-[#293684] xl:text-[15px]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* DESKTOP CTA */}
        <div className="hidden shrink-0 items-center lg:flex">
          <Link
            href="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#293684] px-6 py-3 text-sm font-semibold !text-white transition-all duration-300 hover:bg-[#1d2766] hover:shadow-lg hover:shadow-[#293684]/20"
          >
            <span className="!text-white">Get Help Now</span>

            <ArrowUpRight
              size={17}
              className="!text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e5e9f4] text-[#293684] transition-colors hover:bg-[#f4f6fc] lg:hidden"
        >
          {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`absolute left-0 right-0 top-full z-[100] overflow-hidden bg-white transition-all duration-300 lg:hidden ${
          mobileMenuOpen
            ? "max-h-[500px] border-t border-[#e8ecf5] shadow-xl"
            : "max-h-0"
        }`}
      >
        <div className="px-5 py-4 sm:px-8">
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="border-b border-[#eef1f7] py-3 text-sm font-medium text-[#20243a] transition-colors hover:text-[#293684]"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[#293684] px-5 py-3 text-sm font-semibold !text-white"
          >
            <span className="!text-white">Get Help Now</span>
            <ArrowUpRight size={17} className="!text-white" />
          </Link>
        </div>
      </div>
    </header>
  );
}
