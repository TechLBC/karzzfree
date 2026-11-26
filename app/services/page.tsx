
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CreditCard,
  Wallet,
  Layers3,
  ShieldCheck,
  TrendingUp,
  Handshake,
  CheckCircle2,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const services = [
  {
    number: "01",
    icon: CreditCard,
    title: "Credit Card Settlement Assistance",
    description:
      "Understand possible settlement options for outstanding credit card dues, growing interest and repayment difficulties.",
    points: ["Outstanding card dues", "Settlement process", "Important considerations"],
    color: "blue",
  },
  {
    number: "02",
    icon: Wallet,
    title: "Personal Loan Settlement Assistance",
    description:
      "Explore possible settlement pathways when personal loan repayments become difficult to manage.",
    points: ["Repayment challenges", "Lender-related terms", "Available options"],
    color: "cyan",
  },
  {
    number: "03",
    icon: Layers3,
    title: "Multiple Loan & Debt Assistance",
    description:
      "Get a clearer understanding of multiple outstanding loans and explore possible approaches to debt resolution.",
    points: ["Multiple EMIs", "Outstanding obligations", "Debt overview"],
    color: "indigo",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Anti-Harassment & Recovery Guidance",
    description:
      "Understand borrower rights, appropriate recovery practices and possible channels for addressing recovery-related concerns.",
    points: ["Borrower rights", "Recovery practices", "Complaint channels"],
    color: "cyan",
  },
  {
    number: "05",
    icon: TrendingUp,
    title: "Credit Score & Profile Guidance",
    description:
      "Understand how settlement and repayment decisions may affect your credit report and future borrowing opportunities.",
    points: ["Credit score implications", "Credit report awareness", "Responsible credit habits"],
    color: "blue",
  },
  {
    number: "06",
    icon: Handshake,
    title: "Debt Resolution Guidance",
    description:
      "Explore your options, understand potential risks and consider informed next steps based on your circumstances.",
    points: ["Understanding your options", "Terms and implications", "Next-step guidance"],
    color: "indigo",
  },
];

const colorStyles = {
  blue: {
    icon: "bg-[#edf2ff] text-[#293684] group-hover:bg-[#293684] group-hover:text-white",
    number: "text-[#293684]",
    glow: "bg-[#dce7ff]",
  },
  cyan: {
    icon: "bg-[#e9f9fc] text-[#008eae] group-hover:bg-[#008eae] group-hover:text-white",
    number: "text-[#008eae]",
    glow: "bg-[#d9f5fa]",
  },
  indigo: {
    icon: "bg-[#f0efff] text-[#6153b8] group-hover:bg-[#6153b8] group-hover:text-white",
    number: "text-[#6153b8]",
    glow: "bg-[#e7e4ff]",
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function ServicesPage() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = shouldReduceMotion
    ? {
        initial: false as const,
        whileInView: undefined,
        viewport: undefined,
        variants: undefined,
      }
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, amount: 0.15 },
        variants: fadeUp,
      };

  return (
    <main className="overflow-hidden bg-white text-[#20243a]">

      {/* =========================================
          01. SERVICES HERO
      ========================================= */}
      <section className="relative isolate overflow-hidden bg-[#17245f]">

        {/* ANIMATED BACKGROUND */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#17245f] via-[#202f78] to-[#142052]" />

          {!shouldReduceMotion && (
            <>
              <motion.div
                animate={{
                  x: [0, 35, -15, 0],
                  y: [0, -25, 15, 0],
                  scale: [1, 1.15, 0.95, 1],
                }}
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -right-20 -top-32 h-96 w-96 rounded-full bg-[#5266d6]/25 blur-3xl"
              />

              <motion.div
                animate={{
                  x: [0, -30, 20, 0],
                  y: [0, 20, -15, 0],
                  scale: [1, 0.9, 1.15, 1],
                }}
                transition={{
                  duration: 21,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-[#00a6c8]/15 blur-3xl"
              />
            </>
          )}
        </div>

        <div className="mx-auto grid min-h-[390px] max-w-[1500px] items-center gap-8 px-5 py-11 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-12 lg:py-12 xl:px-16">

          {/* LEFT CONTENT */}
          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            animate="visible"
            variants={stagger}
            className="max-w-[720px]"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-blue-100 backdrop-blur-sm"
            >
              <motion.span
                animate={shouldReduceMotion ? undefined : { opacity: [1, 0.45, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-2 w-2 rounded-full bg-cyan-300"
              />
              Our Services
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-5 text-[38px] font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]"
            >
              Explore the Support{" "}
              <span className="text-[#8edcf1]">You Need.</span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-[630px] text-sm leading-7 text-blue-100/85 sm:text-base"
            >
              Financial challenges can take many forms. Whether you're dealing
              with credit card dues, personal loan repayments or multiple
              outstanding obligations, KarzzFree helps you understand possible
              options and navigate the process with guidance.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#293684] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#eaf5ff] hover:shadow-xl"
              >
                Explore Your Options
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <a
                href="https://wa.me/918356055468"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold !text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#8edcf1] hover:bg-white/10"
              >
                <MessageCircle size={17} className="transition-transform group-hover:scale-110" />
                WhatsApp Us
              </a>
            </motion.div>
          </motion.div>

          {/* RIGHT VISUAL */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: 35, scale: 0.96 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.25, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : { y: [0, -7, 0], rotate: [0, 0.3, 0] }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative ml-auto max-w-[390px] rounded-[26px] border border-white/20 bg-white/[0.09] p-6 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15 text-[#8edcf1]">
                  <Sparkles size={25} />
                </div>

                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-100/70">
                  Your Journey
                </span>
              </div>

              <h2 className="mt-6 text-[25px] font-bold leading-tight text-white">
                One situation.
                <span className="block text-[#8edcf1]">
                  Different possibilities.
                </span>
              </h2>

              <p className="mt-3 text-sm leading-6 text-blue-100/75">
                The right starting point is understanding your financial
                circumstances and available options.
              </p>

              <div className="my-5 h-px bg-white/15" />

              <div className="grid grid-cols-2 gap-3">
                {[
                  "Credit Card Dues",
                  "Personal Loans",
                  "Recovery Concerns",
                  "Credit Profile",
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.65 + index * 0.12 }}
                    className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-3"
                  >
                    <CheckCircle2 size={15} className="shrink-0 text-[#8edcf1]" />
                    <span className="text-[11px] font-medium text-white/85">
                      {item}
                    </span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                animate={shouldReduceMotion ? undefined : { rotate: [0, 8, -5, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-4 -top-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#8edcf1] text-[#17245f] shadow-xl"
              >
                <ArrowUpRight size={22} />
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* =========================================
          02. OUR SIX SERVICES
      ========================================= */}
      <section id="our-services" className="relative bg-[#f6f8fd] px-5 py-10 sm:px-8 lg:px-12 lg:py-12 xl:px-16">
        <div className="mx-auto max-w-[1500px]">

          {/* SECTION HEADING */}
          <motion.div
            {...reveal}
            className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5265c4]">
                How We Can Help
              </span>

              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17245f] sm:text-3xl">
                Support for Different Financial Needs.
              </h2>
            </div>

            <p className="max-w-[380px] text-xs leading-5 text-slate-500 sm:text-right">
              Explore the areas where we can help you understand your
              circumstances and possible next steps.
            </p>
          </motion.div>

          {/* SERVICE CARDS */}
          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            variants={stagger}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((service) => {
              const Icon = service.icon;
              const styles =
                colorStyles[service.color as keyof typeof colorStyles];

              return (
                <motion.article
                  key={service.number}
                  variants={fadeUp}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : {
                          y: -6,
                          transition: { duration: 0.25 },
                        }
                  }
                  className="group relative flex min-h-[220px] flex-col overflow-hidden rounded-[19px] border border-[#e5eaf4] bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-[#cbd6f4] hover:shadow-xl hover:shadow-[#293684]/[0.08]"
                >
                  {/* CARD HOVER GLOW */}
                  <div
                    className={`pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full ${styles.glow} opacity-0 blur-2xl transition-all duration-500 group-hover:opacity-80 group-hover:scale-125`}
                  />

                  <div className="relative flex items-center justify-between">
                    <motion.div
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : { rotate: 8, scale: 1.1 }
                      }
                      transition={{ duration: 0.25 }}
                      className={`flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 ${styles.icon}`}
                    >
                      <Icon size={22} />
                    </motion.div>

                    <span className={`text-xs font-extrabold tracking-widest ${styles.number}`}>
                      {service.number}
                    </span>
                  </div>

                  <h3 className="relative mt-4 text-[15px] font-bold leading-snug text-[#17245f] transition-colors duration-300 group-hover:text-[#293684]">
                    {service.title}
                  </h3>

                  <p className="relative mt-2 text-[12px] leading-[1.65] text-slate-500">
                    {service.description}
                  </p>

                  <div className="relative mt-4 flex flex-wrap gap-x-3 gap-y-1 border-t border-[#edf0f6] pt-3">
                    {service.points.map((point) => (
                      <span
                        key={point}
                        className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-500"
                      >
                        <span className="h-1 w-1 rounded-full bg-[#00a6c8]" />
                        {point}
                      </span>
                    ))}
                  </div>

                  {/* BOTTOM ACCENT */}
                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#293684] to-[#00b4d8] transition-all duration-500 group-hover:w-full" />
                </motion.article>
              );
            })}
          </motion.div>

          <motion.p
            {...reveal}
            className="mt-4 text-center text-[10px] leading-5 text-slate-400"
          >
            Assistance and available options depend on individual circumstances,
            lender policies and applicable terms.
          </motion.p>
        </div>
      </section>

      {/* =========================================
          03. FINAL CTA
      ========================================= */}
      <section className="relative isolate overflow-hidden bg-[#17245f] px-5 py-10 sm:px-8 lg:px-12 lg:py-12 xl:px-16">

        {!shouldReduceMotion && (
          <>
            <motion.div
              animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.35, 0.2] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full bg-[#5266d6]/30 blur-3xl"
            />

            <motion.div
              animate={{ scale: [1, 0.9, 1.15, 1], opacity: [0.15, 0.3, 0.15] }}
              transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-32 -left-20 -z-10 h-72 w-72 rounded-full bg-[#00a6c8]/20 blur-3xl"
            />
          </>
        )}

        <motion.div
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          variants={stagger}
          className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-7 text-center lg:flex-row lg:text-left"
        >
          <div className="max-w-[650px]">
            <motion.span
              variants={fadeUp}
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8edcf1]"
            >
              Take Your First Step
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className="mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-[36px]"
            >
              Need Help Understanding Your Options?
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-3 text-sm leading-6 text-blue-100/80"
            >
              You don't have to navigate financial challenges alone. Share your
              situation with KarzzFree and take the first step towards
              understanding the options available to you.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-3 text-xs font-semibold text-[#8edcf1]"
            >
              KarzzFree — Bridge to Settlement.
            </motion.p>
          </div>

          <motion.div
            variants={fadeUp}
            className="flex shrink-0 flex-col gap-3 sm:flex-row"
          >
            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#293684] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#eaf5ff] hover:shadow-xl"
            >
              Get Settlement Assistance
              <ArrowRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <a
              href="https://wa.me/918356055468"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold !text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#8edcf1] hover:bg-white/10"
            >
              <MessageCircle size={17} />
              WhatsApp Us
            </a>
          </motion.div>
        </motion.div>
      </section>

    </main>
  );
}
