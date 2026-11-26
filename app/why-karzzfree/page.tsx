"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  ClipboardCheck,
  CreditCard,
  HeartHandshake,
  LockKeyhole,
  MessageSquareText,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
  Wallet,
  CircleDollarSign,
} from "lucide-react";

const reasons = [
  {
    number: "01",
    title: "Personalised Debt Settlement Solutions",
    short: "Solutions based on your individual situation.",
    description:
      "Every financial situation is different. We take the time to understand your outstanding obligations, financial circumstances and repayment capacity before helping you explore possible settlement options.",
    detail:
      "Our approach is centred around understanding your circumstances and helping you make informed decisions.",
    icon: HeartHandshake,
  },
  {
    number: "02",
    title: "Experienced Professional Guidance",
    short: "Structured guidance throughout the process.",
    description:
      "Debt settlement can involve unfamiliar steps and important decisions. We provide structured guidance to help you understand the process and the considerations involved along the way.",
    detail:
      "Understand the process, the important considerations and the steps involved in your journey.",
    icon: BadgeCheck,
  },
  {
    number: "03",
    title: "Transparent Process",
    short: "Clarity at every stage.",
    description:
      "We believe you should understand what you're considering before making a decision. We aim to communicate clearly about the process, possible options, relevant terms and important risks.",
    detail:
      "Clarity and honest communication help you make decisions with greater confidence.",
    icon: ClipboardCheck,
  },
  {
    number: "04",
    title: "Multiple Loan Categories",
    short: "Assistance across eligible obligations.",
    description:
      "Depending on your circumstances, we may assist with personal loans, credit card dues, business loans and other eligible financial obligations.",
    detail:
      "We help you understand possible options across different types of financial obligations.",
    icon: BriefcaseBusiness,
  },
  {
    number: "05",
    title: "Structured Negotiation Support",
    short: "Support through settlement discussions.",
    description:
      "We provide support in facilitating settlement discussions with lenders where applicable. Any settlement remains subject to lender policies, circumstances and final acceptance.",
    detail:
      "Our role is to provide structured assistance while keeping lender acceptance and applicable terms in perspective.",
    icon: MessageSquareText,
  },
  {
    number: "06",
    title: "Customer-Focused Approach",
    short: "Your concerns come first.",
    description:
      "We listen to your concerns and focus on practical, relevant guidance. Our aim is to help you evaluate your situation and understand possible next steps without unnecessary pressure.",
    detail:
      "We believe financial guidance should begin by listening and understanding.",
    icon: Users,
  },
  {
    number: "07",
    title: "Confidentiality & Privacy",
    short: "Your information deserves care.",
    description:
      "Financial difficulties can be deeply personal. We approach every interaction with respect and handle your personal and financial information in accordance with our privacy practices.",
    detail:
      "Your financial situation is personal. We approach every conversation with respect and care.",
    icon: LockKeyhole,
  },
  {
    number: "08",
    title: "Dedicated Customer Assistance",
    short: "Guidance throughout your engagement.",
    description:
      "We aim to provide assistance throughout your engagement with KarzzFree, helping you understand updates, process-related questions and the steps involved in your journey.",
    detail:
      "You can reach out when you need help understanding the process or your next steps.",
    icon: Phone,
  },
  {
    number: "09",
    title: "Practical Financial Planning",
    short: "Understand obligations and possible options.",
    description:
      "We help you understand your outstanding obligations and evaluate possible settlement options in the context of your financial circumstances and repayment capacity.",
    detail:
      "Understanding your obligations can help you evaluate the options available to you.",
    icon: TrendingUp,
  },
  {
    number: "10",
    title: "A Step Towards Financial Freedom",
    short: "Work towards a more stable future.",
    description:
      "Our aim is to help you work towards resolving eligible outstanding debts and building a more stable financial future through greater understanding and informed decisions.",
    detail:
      "Our aim is to help you move forward with greater clarity, understanding and confidence.",
    icon: Sparkles,
  },
];

const loanTypes = [
  {
    title: "Personal Loans",
    description: "Explore possible options for outstanding personal loans.",
    icon: Wallet,
  },
  {
    title: "Credit Cards",
    description: "Understand options for outstanding credit card dues.",
    icon: CreditCard,
  },
  {
    title: "Business Loans",
    description: "Explore assistance for eligible business obligations.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Other Obligations",
    description: "Options based on your individual circumstances.",
    icon: CircleDollarSign,
  },
];

export default function WhyKarzzFreePage() {
  const [activeReason, setActiveReason] = useState(0);

  const currentReason = reasons[activeReason];
  const CurrentIcon = currentReason.icon;

  const previousReason = () => {
    setActiveReason((current) => (current === 0 ? reasons.length - 1 : current - 1));
  };

  const nextReason = () => {
    setActiveReason((current) => (current === reasons.length - 1 ? 0 : current + 1));
  };

  return (
    <main className="bg-[#f7f9fd] text-[#172650]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#14234f]">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-40 -top-40 h-[480px] w-[480px] rounded-full bg-blue-500/15 blur-[110px]" />
          <div className="absolute -bottom-40 left-0 h-[380px] w-[380px] rounded-full bg-cyan-400/10 blur-[100px]" />

          <div
            className="absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "radial-gradient(#ffffff 1px, transparent 1px)",
              backgroundSize: "26px 26px",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-[1500px] px-5 py-9 sm:px-8 sm:py-11 lg:px-12 lg:py-12">
          <div className="grid items-center gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            {/* Hero text */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.08] px-3.5 py-2">
                <span className="h-2 w-2 rounded-full bg-cyan-300" />

                <span className="text-[10px] font-bold tracking-[0.2em] text-white sm:text-xs">
                  WHY KARZZFREE?
                </span>
              </div>

              <h1 className="max-w-3xl text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-4xl lg:text-[48px]">
                Your Financial Challenges.
                <span className="mt-1 block text-white">
                  Our Structured Solutions.
                </span>
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-6 text-[#e0e9fb] sm:text-base sm:leading-7">
                At KarzzFree, we understand that managing outstanding loans and
                financial obligations can be challenging. We help you explore
                suitable loan settlement options based on your financial
                circumstances.
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#172650] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-50 hover:shadow-lg"
                >
                  Start a Conversation
                  <ArrowUpRight
                    size={17}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                <a
                  href="#reasons"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold !text-white transition-all duration-300 hover:bg-white/10"
                >
                  Explore 10 Reasons
                  <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>

            {/* Hero visual */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mx-auto w-full max-w-[430px]"
            >
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative overflow-hidden rounded-[24px] border border-white/15 bg-white/[0.08] p-5 shadow-2xl backdrop-blur-xl sm:p-6"
              >
                <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-blue-400/15 blur-3xl" />

                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-semibold tracking-[0.15em] text-[#c7d7f4]">
                        THE KARZZFREE DIFFERENCE
                      </p>

                      <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                        Built Around
                        <span className="block text-[#bce8ff]">
                          Your Journey.
                        </span>
                      </h2>
                    </div>

                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
                      <HeartHandshake size={25} className="text-cyan-200" />
                    </div>
                  </div>

                  <div className="my-5 h-px bg-gradient-to-r from-white/25 via-white/15 to-transparent" />

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      "Personalised Guidance",
                      "Clear Communication",
                      "Structured Support",
                      "Customer Focus",
                    ].map((item, index) => (
                      <motion.div
                        key={item}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + index * 0.07 }}
                        className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.06] p-3"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-300/15">
                          <ShieldCheck size={13} className="text-cyan-300" />
                        </span>

                        <span className="text-xs font-semibold text-white">
                          {item}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between rounded-xl border border-white/15 bg-[#0b1738]/60 px-4 py-3">
                    <div>
                      <p className="text-[10px] font-bold tracking-[0.15em] text-[#c5d6f2]">
                        OUR COMMITMENT
                      </p>

                      <p className="mt-1 text-sm font-semibold text-white">
                        Clarity. Care. Confidence.
                      </p>
                    </div>

                    <ShieldCheck size={24} className="text-cyan-200" />
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE REASONS SECTION */}
      <section
        id="reasons"
        className="scroll-mt-[120px] py-8 sm:py-10 lg:py-12"
      >
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
          {/* Section heading */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between"
          >
            <div>
              <div className="mb-2 flex items-center gap-2">
                <span className="h-1 w-7 rounded-full bg-[#293684]" />

                <span className="text-xs font-bold tracking-[0.18em] text-[#293684]">
                  WHY CHOOSE US
                </span>
              </div>

              <h2 className="text-2xl font-bold tracking-tight text-[#172650] sm:text-3xl">
                Support That Understands You.
              </h2>
            </div>

            <p className="max-w-md text-sm leading-6 text-[#52627d] sm:text-right">
              A thoughtful approach to understanding your financial challenges.
            </p>
          </motion.div>

          {/* Main interactive layout */}
          <div className="grid items-start gap-5 lg:grid-cols-[1.08fr_0.92fr] xl:gap-6">
            {/* LEFT: 10 reason cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {reasons.map((reason, index) => {
                const Icon = reason.icon;
                const isActive = activeReason === index;

                return (
                  <motion.button
                    type="button"
                    key={reason.number}
                    onMouseEnter={() => setActiveReason(index)}
                    onFocus={() => setActiveReason(index)}
                    onClick={() => setActiveReason(index)}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.18 }}
                    className={`relative flex min-h-[112px] items-start gap-3.5 overflow-hidden rounded-[20px] border p-4 text-left transition-all duration-250 sm:min-h-[120px] ${
                      isActive
                        ? "border-[#293684]/30 bg-[#f0f4ff] shadow-[0_8px_24px_rgba(41,54,132,0.08)]"
                        : "border-[#e2e9f4] bg-white hover:border-[#b9c9e7] hover:shadow-[0_8px_24px_rgba(25,45,90,0.06)]"
                    }`}
                  >
                    {/* Active accent */}
                    <div
                      className={`absolute left-0 top-0 h-full w-[3px] transition-all duration-300 ${
                        isActive
                          ? "bg-[#293684]"
                          : "bg-transparent"
                      }`}
                    />

                    {/* Icon */}
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-all duration-300 ${
                        isActive
                          ? "bg-[#293684] text-white"
                          : "bg-[#edf3ff] text-[#293684]"
                      }`}
                    >
                      <Icon size={20} strokeWidth={1.8} />
                    </div>

                    {/* Card content */}
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex items-center gap-2">
                        <span
                          className={`text-[9px] font-bold tracking-[0.16em] ${
                            isActive
                              ? "text-[#5368a8]"
                              : "text-[#94a3b8]"
                          }`}
                        >
                          REASON {reason.number}
                        </span>
                      </div>

                      <h3
                        className={`text-sm font-bold leading-5 transition-colors ${
                          isActive
                            ? "text-[#293684]"
                            : "text-[#172650]"
                        }`}
                      >
                        {reason.title}
                      </h3>

                      <p className="mt-1 text-xs leading-[1.55] text-[#64748b]">
                        {reason.short}
                      </p>
                    </div>

                    {/* Arrow */}
                    <ArrowRight
                      size={16}
                      className={`mt-1 shrink-0 transition-all duration-300 ${
                        isActive
                          ? "translate-x-0 text-[#293684]"
                          : "-translate-x-1 text-[#c5d2e5] opacity-0 group-hover:opacity-100"
                      }`}
                    />
                  </motion.button>
                );
              })}
            </div>

            {/* RIGHT: Details panel */}
            <motion.div
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4 }}
              className="relative overflow-hidden rounded-[24px] bg-[#14234f] p-5 text-white shadow-[0_15px_40px_rgba(20,35,79,0.12)] sm:p-6 lg:sticky lg:top-[100px] lg:self-start"
            >
              {/* Background decorative effects */}
              <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-blue-500/15 blur-3xl" />

              <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />

              <div className="relative flex min-h-[380px] flex-col sm:min-h-[400px]">
                {/* Top label */}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold tracking-[0.2em] text-[#a9c0e8]">
                    WHY KARZZFREE
                  </span>

                  <span className="rounded-full border border-white/15 bg-white/[0.07] px-3 py-1 text-[10px] font-bold tracking-wider text-[#d4e2f8]">
                    {currentReason.number} / 10
                  </span>
                </div>

                {/* Active content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeReason}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -7 }}
                    transition={{ duration: 0.2 }}
                    className="mt-5 flex-1"
                  >
                    {/* Icon */}
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.08]">
                      <CurrentIcon size={24} className="text-cyan-200" />
                    </div>

                    <p className="text-[10px] font-bold tracking-[0.18em] text-[#a9c0e8]">
                      REASON {currentReason.number}
                    </p>

                    <h3 className="mt-2 max-w-xl text-xl font-bold leading-tight text-white sm:text-2xl">
                      {currentReason.title}
                    </h3>

                    <p className="mt-3 max-w-xl text-sm leading-6 text-[#d8e4f8]">
                      {currentReason.description}
                    </p>

                    {/* Insight box */}
                    <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.06] p-4">
                      <div className="flex items-start gap-3">
                        <ShieldCheck
                          size={19}
                          className="mt-0.5 shrink-0 text-cyan-200"
                        />

                        <p className="text-xs leading-5 text-[#d8e4f8] sm:text-sm sm:leading-6">
                          {currentReason.detail}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Navigation */}
                <div className="relative mt-5 border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={previousReason}
                      className="inline-flex items-center gap-1.5 text-sm text-[#c6d7f2] transition-colors hover:text-white"
                    >
                      <ArrowLeft size={15} />
                      Previous
                    </button>

                    {/* Progress dots */}
                    <div className="flex items-center justify-center gap-1.5">
                      {reasons.map((reason, index) => (
                        <button
                          key={reason.number}
                          type="button"
                          aria-label={`View reason ${index + 1}`}
                          onClick={() => setActiveReason(index)}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            activeReason === index
                              ? "w-7 bg-cyan-300"
                              : "w-2 bg-white/25 hover:bg-white/50"
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={nextReason}
                      className="inline-flex items-center gap-1.5 text-sm text-[#c6d7f2] transition-colors hover:text-white"
                    >
                      Next
                      <ArrowRight size={15} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* LOAN CATEGORIES */}
      <section className="border-y border-[#e5eaf3] bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
          <div className="mb-5">
            <div className="mb-2 flex items-center gap-2">
              <span className="h-1 w-7 rounded-full bg-[#293684]" />

              <span className="text-xs font-bold tracking-[0.18em] text-[#293684]">
                FINANCIAL OBLIGATIONS
              </span>
            </div>

            <h2 className="text-2xl font-bold tracking-tight text-[#172650] sm:text-3xl">
              Assistance Across Different Loan Categories.
            </h2>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#52627d]">
              Depending on your circumstances, explore assistance for different
              types of outstanding financial obligations.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {loanTypes.map((type, index) => {
              const Icon = type.icon;

              return (
                <motion.div
                  key={type.title}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ y: -3 }}
                  className="group rounded-xl border border-[#e3e9f3] bg-[#f8faff] p-4 transition-all duration-300 hover:border-blue-300 hover:bg-white hover:shadow-lg"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf3ff] text-[#293684] transition-all duration-300 group-hover:bg-[#293684] group-hover:text-white">
                    <Icon size={20} />
                  </div>

                  <h3 className="mt-3 text-sm font-bold text-[#172650]">
                    {type.title}
                  </h3>

                  <p className="mt-1.5 text-xs leading-5 text-[#52627d]">
                    {type.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-8 sm:py-10">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#172650] via-[#293684] to-[#0054a6] px-6 py-7 sm:px-9 sm:py-9 lg:px-11"
          >
            <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full border border-white/10" />

            <div className="pointer-events-none absolute -right-14 -top-16 h-56 w-56 rounded-full border border-white/10" />

            <div className="pointer-events-none absolute -bottom-32 left-10 h-60 w-60 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.08] px-3 py-1.5">
                  <Sparkles size={13} className="text-cyan-200" />

                  <span className="text-[10px] font-bold tracking-[0.16em] text-white">
                    YOUR NEXT STEP
                  </span>
                </div>

                <h2 className="text-2xl font-bold leading-tight text-white sm:text-3xl lg:text-4xl">
                  Your Journey Towards a Debt-Free Life
                  <span className="block">Starts Here.</span>
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-6 text-[#e0eaff] sm:text-base">
                  You don't need to have all the answers right now. Sometimes,
                  having the right guidance can help you understand where to
                  begin.
                </p>

                <p className="mt-4 text-sm font-semibold text-white">
                  KarzzFree — Bridge to Settlement.
                </p>
              </div>

              <div className="shrink-0 lg:text-right">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#172650] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-blue-50 hover:shadow-xl"
                >
                  Talk to KarzzFree
                  <ArrowUpRight
                    size={18}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>

                <a
                  href="tel:8356055468"
                  className="mt-3 flex items-center justify-center gap-2 text-sm font-semibold !text-white transition hover:text-[#c9ecff] lg:justify-end"
                >
                  <Phone size={15} />
                  +91 83560 55468
                </a>
              </div>
            </div>
          </motion.div>

          {/* Disclaimer */}
          <p className="mx-auto mt-4 max-w-5xl text-center text-[11px] leading-5 text-[#64748b] sm:text-xs">
            <strong className="font-semibold text-[#475569]">Note:</strong>{" "}
            Loan settlement is subject to lender approval, applicable policies,
            individual circumstances and agreed terms. Settlement may affect your
            credit score and future borrowing eligibility.
          </p>
        </div>
      </section>
    </main>
  );
}