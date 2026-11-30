
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Our Services", href: "/services" },
  { name: "About Us", href: "/about-us" },
  { name: "Why Karzzfree", href: "/why-karzzfree" },
  { name: "Contact Us", href: "/contact" },
];

const services = [
  { name: "Loan Settlement Assistance", href: "/services#loan-settlement" },
  { name: "Anti-Harassment Support", href: "/services#recovery-support" },
  { name: "Credit Score Guidance", href: "/services#credit-score" },
];

const partners = [
  {
    title: "Our Consultant",
    name: "Law Bridge Capital",
    logo: "/images/partner-1-logo.png",
    website: "https://www.lawbridgecapital.com",
  },
  {
    title: "Our Legal Partner",
    name: "Law Bridge Legal",
    logo: "/images/partner-2-logo.png",
    website: "https://lawbridgelegal.com",
  },
];

const legalLinks = [
  { name: "Terms of Use", href: "/terms-of-use" },
  { name: "Privacy Policy", href: "/privacy-policy" },
  { name: "Refund Policy", href: "/refund-policy" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[#e6e8f0] bg-white">
      <div className="container py-5 sm:py-6">
        {/* MAIN FOOTER */}
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.2fr_0.9fr_1.3fr] lg:gap-6">

          {/* BRAND */}
          <div>
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/images/Karzzfree_Landscape_Blue_Transparent.png"
                alt="Karzzfree Logo"
                width={320}
                height={120}
                className="h-auto w-56 object-contain contrast-125 saturate-150 brightness-90"
              />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-[#8a91a3]">
              Helping you understand your financial situation, explore your
              options and take informed steps forward.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-sm font-bold text-[#171b2d]">
              Quick Links
            </h3>

            <div className="mt-4 flex flex-col gap-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-sm text-[#636b80] transition-colors hover:text-[#293684]"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-sm font-bold text-[#171b2d]">
              Our Services
            </h3>

            <div className="mt-4 flex flex-col gap-3">
              {services.map((service) => (
                <Link
                  key={service.name}
                  href={service.href}
                  className="text-sm leading-5 text-[#636b80] transition-colors hover:text-[#293684]"
                >
                  {service.name}
                </Link>
              ))}
            </div>
          </div>

          {/* CONSULTANT & LEGAL PARTNER */}
          <div>
            <div className="flex flex-col gap-5">
              {partners.map((partner) => (
                <div key={partner.name}>
                  <h3 className="text-sm font-bold text-[#171b2d]">
                    {partner.title}
                  </h3>

                  <div className="mt-3">
                    <a
                      href={partner.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${partner.name} website`}
                      className="group flex h-[60px] items-center gap-2"
                    >
                      <div className="flex h-[52px] w-[155px] items-center justify-start">
                        <Image
                          src={partner.logo}
                          alt={partner.name}
                          width={200}
                          height={100}
                          className="max-h-[48px] max-w-[150px] w-auto object-contain contrast-125 saturate-150 brightness-90"
                        />
                      </div>

                      <ArrowUpRight
                        size={14}
                        className="shrink-0 text-[#8a91a3] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-sm font-bold text-[#171b2d]">
              Get in Touch
            </h3>

            <div className="mt-4 flex flex-col gap-3">
              <a
                href="tel:+918356055468"
                className="text-sm text-[#636b80] transition-colors hover:text-[#293684]"
              >
                +91 83560 55468
              </a>

              <a
                href="mailto:info@karzzfree.com"
                className="inline-flex items-center gap-2 text-sm text-[#636b80] transition-colors hover:text-[#293684]"
              >
                <Mail size={15} className="shrink-0" />
                info@karzzfree.com
              </a>

              <a
                href="https://wa.me/918356055468"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-[#636b80] transition-colors hover:text-[#293684]"
              >
                WhatsApp Us
              </a>

              <a
                href="https://maps.app.goo.gl/UrvvvWfGERwXiVRy9"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-start gap-1 text-sm leading-6 text-[#636b80] transition-colors hover:text-[#293684]"
              >
                <span>
                  304, Ghanshyam Enclave Premises Co-Op. Society Ltd., Near
                  Laljipada Police Chowky, New Link Road, Kandivali West,
                  Mumbai – 400067
                </span>

                <ArrowUpRight
                  size={14}
                  className="mt-1 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="mt-7 border-t border-[#e6e8f0] pt-3">
          <div className="flex flex-col gap-3 text-[11px] text-[#8a91a3] lg:flex-row lg:items-center lg:justify-between">

            {/* COPYRIGHT */}
            <p className="shrink-0">
              © 2026 Karzzfree. All rights reserved.
            </p>

            {/* LEGAL LINKS */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {legalLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="transition-colors hover:text-[#293684]"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* TAGLINE */}
            <p className="text-[#a0a6b5] lg:shrink-0">
              Bridge to Settlement
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
