"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Hero from "./Hero";
import {
  ArrowRight,
  ShieldCheck,
  Handshake,
  CreditCard,
  Phone,
  MessageCircle,
  CheckCircle2,
  Wallet,
  FileText,
  TrendingUp,
  Users,
  Heart,
  PhoneCall,
  BellRing,
  Sparkles,
} from "lucide-react";

const services = [
  {
    icon: ShieldCheck,
    title: "Anti-Harassment Support",
    text: "Understand your rights, appropriate recovery practices and available complaint options.",
    link: "Get Guidance",
    href: "#recovery",
  },
  {
    icon: Handshake,
    title: "Loan Settlement Assistance",
    text: "Explore possible settlement options based on your financial circumstances and lender terms.",
    link: "Explore Settlement",
    href: "#settlement",
  },
  {
    icon: CreditCard,
    title: "Credit Score Guidance",
    text: "Understand your credit profile and learn about responsible credit management.",
    link: "Understand Your Credit",
    href: "#credit-score",
  },
];

const concerns = [
  {
    icon: Wallet,
    title: "Loan / EMI Stress",
    text: "Payments becoming difficult?",
    href: "/services#our-services",
  },
  {
    icon: Phone,
    title: "Recovery Pressure",
    text: "Facing recovery-related concerns?",
    href: "/services#our-services",
  },
  {
    icon: CreditCard,
    title: "Credit Card Dues",
    text: "Outstanding balances piling up?",
    href: "/services#our-services",
  },
  {
    icon: TrendingUp,
    title: "Credit Score Concerns",
    text: "Worried about your credit profile?",
    href: "/services#our-services",
  },
];

const benefits = [
  "Support tailored to your financial concerns",
  "Guidance to understand the settlement process",
  "Awareness of borrower rights",
  "Understanding credit score implications",
  "Support towards informed financial decisions",
];

const steps = [
  {
    number: "01",
    icon: MessageCircle,
    title: "Connect",
    text: "Share your financial concerns with us.",
  },
  {
    number: "02",
    icon: FileText,
    title: "Understand",
    text: "We understand your financial situation.",
  },
  {
    number: "03",
    icon: Wallet,
    title: "Explore",
    text: "Learn about possible options and processes.",
  },
  {
    number: "04",
    icon: CheckCircle2,
    title: "Decide",
    text: "Make an informed decision based on your circumstances.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

const beforePoints = [
  {
    icon: PhoneCall,
    text: "Constant calls and recovery-related pressure",
  },
  {
    icon: BellRing,
    text: "Uncertainty about overdue payments and notices",
  },
  {
    icon: Wallet,
    text: "Difficulty managing multiple EMIs and dues",
  },
  {
    icon: Heart,
    text: "Stress affecting peace of mind and family life",
  },
];

const afterPoints = [
  {
    icon: CheckCircle2,
    text: "A clearer understanding of your financial situation",
  },
  {
    icon: ShieldCheck,
    text: "Better awareness of your rights and available options",
  },
  {
    icon: FileText,
    text: "Guidance to understand processes and possible next steps",
  },
  {
    icon: Heart,
    text: "More clarity, confidence and peace of mind",
  },
];

function BeforeAfterSection() {
  const [selected, setSelected] = useState<"before" | "after">("before");

  const stories = {
    before: {
      title: "When debt feels overwhelming",
      description:
        "Unpaid dues, constant calls and uncertainty can make it difficult to know what to do next.",
      label: "Before",
      image: "/images/debt-before.jpg",
    },
    after: {
      title: "When you understand your options",
      description:
        "With the right guidance, you can better understand your circumstances and make informed decisions.",
      label: "After",
      image: "/images/debt-after.jpg",
    },
  };

  const active = stories[selected];

  return (
    <div className="grid items-center gap-4 lg:grid-cols-[1.15fr_0.85fr]">
      {/* IMAGE CARDS */}
      <div className="grid grid-cols-2 gap-3">
        {(["before", "after"] as const).map((type) => {
          const story = stories[type];
          const isActive = selected === type;

          return (
            <motion.button
              key={type}
              type="button"
              onClick={() => setSelected(type)}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className={`group relative overflow-hidden rounded-2xl text-left transition-all duration-300 ${
                isActive
                  ? "ring-2 ring-[#293684] ring-offset-2"
                  : "ring-1 ring-[#e5e9f2] hover:ring-[#293684]/30"
              }`}
            >
              {/* IMAGE */}
              <div className="relative h-[180px] overflow-hidden sm:h-[220px] lg:h-[240px]">
                <div
                  className={`absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105 ${
                    isActive ? "scale-100" : "scale-100"
                  }`}
                  style={{
                    backgroundImage: `url('${story.image}')`,
                  }}
                />

                {/* IMAGE OVERLAY */}
                <div
                  className={`absolute inset-0 transition-all duration-300 ${
                    isActive
                      ? type === "before"
                        ? "bg-gradient-to-t from-[#17213f]/70 via-transparent to-transparent"
                        : "bg-gradient-to-t from-[#173c2b]/50 via-transparent to-transparent"
                      : "bg-black/10"
                  }`}
                />

                {/* LABEL */}
                <div className="absolute left-3 top-3">
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md ${
                      type === "before"
                        ? "bg-white/90 text-[#475467]"
                        : "bg-white/90 text-[#14734a]"
                    }`}
                  >
                    {type === "before" ? "Before" : "With guidance"}
                  </span>
                </div>

                {/* SELECTION INDICATOR */}
                <div
                  className={`absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full transition-all ${
                    isActive
                      ? "bg-white text-[#293684]"
                      : "bg-white/30 text-white backdrop-blur-md"
                  }`}
                >
                  {isActive ? (
                    <CheckCircle2 size={16} />
                  ) : (
                    <ArrowRight size={14} />
                  )}
                </div>

                {/* IMAGE CAPTION */}
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-xs font-bold text-white sm:text-sm">
                    {type === "before"
                      ? "Feeling overwhelmed"
                      : "Finding clarity"}
                  </p>
                </div>
              </div>

              {/* CARD FOOTER */}
              <div
                className={`p-3 transition-colors ${
                  isActive ? "bg-[#f1f4ff]" : "bg-white"
                }`}
              >
                <p className="text-xs font-semibold text-[#171b2d]">
                  {type === "before"
                    ? "Financial stress"
                    : "A clearer way forward"}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* INTERACTIVE TEXT */}
      <motion.div
        key={selected}
        initial={{ opacity: 0, x: 12 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.25 }}
        className="rounded-2xl border border-[#e5e9f2] bg-[#f7f9fd] p-5 sm:p-6"
      >
        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${
              selected === "before" ? "bg-[#d97706]" : "bg-[#16a34a]"
            }`}
          />

          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#667085]">
            {selected === "before" ? "The challenge" : "The possibility"}
          </p>
        </div>

        <h3 className="mt-3 text-xl font-bold leading-tight text-[#171b2d] sm:text-2xl">
          {active.title}
        </h3>

        <p className="mt-3 text-sm leading-6 text-[#667085]">
          {active.description}
        </p>

        {/* SWITCH */}
        <div className="mt-5 inline-flex rounded-full bg-[#e9eefb] p-1">
          <button
            type="button"
            onClick={() => setSelected("before")}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
              selected === "before"
                ? "bg-white text-[#293684] shadow-sm"
                : "text-[#667085] hover:text-[#293684]"
            }`}
          >
            Before
          </button>

          <button
            type="button"
            onClick={() => setSelected("after")}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
              selected === "after"
                ? "bg-white text-[#293684] shadow-sm"
                : "text-[#667085] hover:text-[#293684]"
            }`}
          >
            After
          </button>
        </div>

        <p className="mt-4 text-[11px] leading-5 text-[#98a2b3]">
          Every financial situation is different. Outcomes depend on individual
          circumstances and applicable lender terms.
        </p>
      </motion.div>
    </div>
  );
}

export default function Homepage() {
  const [journey, setJourney] = useState<"before" | "after">("before");

  return (
    <main className="overflow-hidden bg-white">
      {/* HERO */}
      <Hero />

      {/* CONCERN SELECTOR */}
      <section className="bg-gradient-to-b from-[#f4f7ff] to-white py-8 sm:py-10">
        <div className="container">
          <div className="mb-5 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#293684]">
              What brings you here today?
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#171b2d] sm:text-3xl">
              Tell us your concern.
              <span className="text-[#293684]">
                {" "}We'll guide you forward.
              </span>
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {concerns.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.a
                  key={item.title}
                  href={item.href}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ delay: index * 0.07 }}
                  whileHover={{ y: -5 }}
                  className="group rounded-2xl border border-[#dce5f8] bg-white p-4 shadow-sm transition-all duration-300 hover:border-[#293684]/40 hover:shadow-xl hover:shadow-[#293684]/10"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf2ff] text-[#293684] transition-all group-hover:bg-[#293684] group-hover:text-white">
                      <Icon size={21} />
                    </div>

                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#edf2ff] text-[#293684] transition-all group-hover:translate-x-1 group-hover:bg-[#293684] group-hover:text-white">
                      <ArrowRight size={15} />
                    </div>
                  </div>

                  <h3 className="mt-3 text-sm font-bold text-[#171b2d]">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs leading-5 text-[#667085]">
                    {item.text}
                  </p>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* EMPATHY SECTION */}
      <section className="py-10 sm:py-14">
        <div className="container grid items-center gap-7 lg:grid-cols-2 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -left-4 -top-4 h-full w-full rounded-[28px] bg-[#dce9ff]" />

            <div className="relative aspect-[5/3] overflow-hidden rounded-[28px] bg-[#e9eef9]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('/images/debt-empathy.jpg')",
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#14245c]/45 to-transparent" />

              <div className="absolute bottom-5 left-5 right-5">
                <div className="inline-flex rounded-xl border border-white/20 bg-white/15 px-4 py-3 backdrop-blur-lg">
                  <p className="text-sm font-semibold text-white">
                    When debt feels overwhelming,
                    <span className="block text-[#c5e2ff]">
                      there are options.
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
              visible: {
                transition: { staggerChildren: 0.1 },
              },
            }}
          >
            <motion.p
              variants={fadeUp}
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#293684]"
            >
              You're not alone
            </motion.p>

            <motion.h2
              variants={fadeUp}
              className="mt-3 text-2xl font-bold leading-tight tracking-tight text-[#171b2d] sm:text-3xl"
            >
              When Debt Becomes Overwhelming,
              <span className="block text-[#293684]">
                Know Your Options.
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-4 text-sm leading-6 text-[#667085]"
            >
              Increasing EMIs, unpaid credit card bills and recovery-related
              pressure can make financial decisions difficult.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-3 text-sm leading-6 text-[#667085]"
            >
              At KarzzFree, we help you understand your financial situation
              and explore possible ways forward.
            </motion.p>

            <motion.a
              variants={fadeUp}
              href="/contact"
              className="group mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#293684]"
            >
              Talk to our team
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* BEFORE & AFTER TRANSFORMATION */}
        <section id="transformation" className="bg-white py-8 sm:py-10 lg:py-12">
        <div className="container">
            <div className="mx-auto max-w-5xl">
            {/* HEADING */}
            <div className="mb-5 text-center">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#293684]">
                A journey towards clarity
                </p>

                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#171b2d] sm:text-3xl">
                From feeling overwhelmed
                <span className="text-[#293684]"> to finding a way forward.</span>
                </h2>

                <p className="mx-auto mt-2 max-w-2xl text-sm leading-5 text-[#667085]">
                Financial difficulties can feel isolating. Understanding your
                situation and exploring your options can be a step towards clarity.
                </p>
            </div>

            {/* INTERACTIVE BEFORE / AFTER */}
            <BeforeAfterSection />

            {/* CTA */}
            <div className="mt-5 text-center">
                <a
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#293684] px-5 py-2.5 text-sm font-bold !text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1d2766] hover:shadow-lg hover:shadow-[#293684]/20"
                >
                Explore Your Options
                <ArrowRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                />
                </a>
            </div>
            </div>
        </div>
        </section>

      {/* SERVICES */}
      <section id="services" className="bg-[#f5f7fc] py-10 sm:py-14">
        <div className="container">
          <div className="mb-6 flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#293684]">
                Our Services
              </p>

              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#171b2d] sm:text-3xl">
                Guidance for your
                <span className="text-[#293684]">
                  {" "}financial concerns.
                </span>
              </h2>
            </div>

            <p className="max-w-md text-sm leading-6 text-[#667085]">
              Understand your circumstances, learn about your options,
              and take your next step with clarity.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.a
                  key={service.title}
                  href={service.href}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ y: -6 }}
                  className="group relative flex min-h-[210px] flex-col overflow-hidden rounded-2xl border border-[#dce5f8] bg-white p-5 transition-all duration-300 hover:border-[#293684]/40 hover:shadow-xl hover:shadow-[#293684]/10"
                >
                  <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-[#dce9ff] opacity-0 transition-all duration-500 group-hover:opacity-100" />

                  <div className="relative flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf2ff] text-[#293684] transition-all duration-300 group-hover:scale-105 group-hover:bg-[#293684] group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <ArrowRight
                      size={18}
                      className="text-[#293684] transition-all duration-300 group-hover:translate-x-1"
                    />
                  </div>

                  <h3 className="relative mt-4 text-base font-bold text-[#171b2d]">
                    {service.title}
                  </h3>

                  <p className="relative mt-2 flex-1 text-sm leading-5 text-[#667085]">
                    {service.text}
                  </p>

                  <span className="relative mt-4 inline-flex items-center gap-2 text-xs font-bold text-[#293684]">
                    {service.link}
                    <ArrowRight size={14} />
                  </span>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY KARZZFREE */}
      <section id="why-karzzfree" className="py-10 sm:py-14">
        <div className="container grid items-center gap-7 lg:grid-cols-2 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -bottom-4 -left-4 h-full w-full rounded-[28px] bg-[#dce9ff]" />

            <div className="relative aspect-[5/3] overflow-hidden rounded-[28px] bg-[#e9eef9]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage:
                    "url('/images/why-karzzfree.jpg')",
                }}
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#14245c]/40 to-transparent" />

              <div className="absolute bottom-4 left-4 rounded-xl border border-white/20 bg-white/15 p-3 backdrop-blur-lg">
                <div className="flex items-center gap-2">
                  <Users size={19} className="text-white" />

                  <div>
                    <p className="text-[10px] text-white/65">
                      Our approach
                    </p>

                    <p className="text-xs font-bold text-white">
                      Understanding first
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#293684]">
              Why KarzzFree?
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#171b2d] sm:text-3xl">
              Guidance.
              <span className="text-[#293684]"> Clarity.</span>
              <span className="block">Understanding.</span>
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#667085]">
              Every financial situation is different. Our approach begins
              with understanding your concerns and helping you explore
              information relevant to your circumstances.
            </p>

            <div className="mt-5 space-y-3">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-start gap-3">
                  <CheckCircle2
                    size={17}
                    className="mt-0.5 shrink-0 text-[#293684]"
                  />

                  <p className="text-sm leading-5 text-[#475467]">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="process"
        className="relative overflow-hidden bg-[#172b76] py-10 sm:py-14"
      >
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[#8fc7ff]/10 blur-[100px]" />

        <div className="container relative">
          <div className="mb-7 text-center">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
              How It Works
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              A simple process.
              <span className="block text-[#a7d5ff]">
                One step at a time.
              </span>
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <motion.div
                  key={step.number}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ delay: index * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4 transition-all hover:bg-white/10"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-extrabold text-white/25">
                      {step.number}
                    </span>

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#a7d5ff]">
                      <Icon size={19} />
                    </div>
                  </div>

                  <h3 className="mt-4 text-base font-bold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-sm leading-5 text-white/65">
                    {step.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SETTLEMENT SECTION */}
      <section id="settlement" className="py-10 sm:py-14">
        <div className="container">
          <div className="grid items-center gap-6 rounded-[28px] bg-gradient-to-br from-[#eff4ff] to-[#f8faff] p-5 sm:p-7 lg:grid-cols-2 lg:p-9">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#293684]">
                Understand Loan Settlement
              </p>

              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#171b2d] sm:text-3xl">
                Understand before
                <span className="text-[#293684]"> you decide.</span>
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#667085]">
                Loan settlement may be an option for borrowers experiencing
                financial hardship, subject to lender approval and applicable
                terms.
              </p>

              <p className="mt-2 text-sm leading-6 text-[#667085]">
                Understand the process, its implications and what to consider
                before making a decision.
              </p>

              <a
                href="/services#loan-settlement"
                className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#293684] px-5 py-3 text-sm font-bold !text-white transition-all hover:-translate-y-1 hover:bg-[#1d2766]"
              >
                Explore Loan Settlement
                <ArrowRight
                  size={16}
                  className="!text-white transition-transform group-hover:translate-x-1"
                />
              </a>
            </div>

            <div className="relative flex min-h-[240px] items-center justify-center">
              <div className="absolute h-56 w-56 rounded-full bg-[#dce9ff]" />
              <div className="absolute h-40 w-40 rounded-full border border-[#293684]/15" />

              <motion.div
                whileHover={{ y: -5, rotate: 1 }}
                className="relative max-w-sm rounded-2xl border border-white bg-white p-5 shadow-xl"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#edf2ff] text-[#293684]">
                  <Handshake size={25} />
                </div>

                <h3 className="mt-4 text-base font-bold text-[#171b2d]">
                  Explore your options
                </h3>

                <p className="mt-2 text-sm leading-5 text-[#667085]">
                  Understand possible approaches based on your circumstances
                  and lender terms.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* RECOVERY SUPPORT */}
      <section id="recovery" className="bg-[#f5f7fc] py-10 sm:py-14">
        <div className="container grid items-center gap-7 lg:grid-cols-2 lg:gap-12">
          <div className="relative overflow-hidden rounded-[28px] bg-[#172b76] p-6 sm:p-8">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full border border-white/10" />

            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-[#293684]">
                <ShieldCheck size={25} />
              </div>

              <h3 className="mt-5 text-2xl font-bold leading-tight text-white sm:text-3xl">
                You deserve
                <span className="block text-[#a7d5ff]">
                  respectful communication.
                </span>
              </h3>

              <p className="mt-3 max-w-md text-sm leading-6 text-white/70">
                Understanding your rights can help you approach recovery-related
                concerns with greater clarity.
              </p>
            </div>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#293684]">
              Facing Recovery Pressure?
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#171b2d] sm:text-3xl">
              Understand your
              <span className="text-[#293684]"> rights.</span>
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#667085]">
              Understand borrower rights, appropriate recovery practices
              and possible avenues to address recovery-related concerns.
            </p>

            <a
              href="/contact"
              className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#293684] px-5 py-3 text-sm font-bold !text-white transition-all hover:-translate-y-1 hover:bg-[#1d2766]"
            >
              Get Guidance
              <ArrowRight
                size={16}
                className="!text-white transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
      </section>

      {/* CREDIT SCORE */}
      <section id="credit-score" className="py-10 sm:py-14">
        <div className="container grid items-center gap-7 lg:grid-cols-2 lg:gap-12">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#293684]">
              Credit Score Guidance
            </p>

            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#171b2d] sm:text-3xl">
              Your Credit Score
              <span className="text-[#293684]"> Matters.</span>
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#667085]">
              Understand how missed payments or loan settlement may affect
              your credit profile. Learn about credit awareness and
              responsible financial practices.
            </p>

            <a
              href="/contact"
              className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#293684] px-5 py-3 text-sm font-bold !text-white transition-all hover:-translate-y-1 hover:bg-[#1d2766]"
            >
              Explore Credit Score Guidance
              <ArrowRight
                size={16}
                className="!text-white transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>

          <div className="rounded-[28px] bg-[#eff4ff] p-5 sm:p-7">
            <div className="rounded-2xl border border-white bg-white p-5 shadow-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#667085]">
                    Credit awareness
                  </p>

                  <h3 className="mt-1 text-base font-bold text-[#171b2d]">
                    Your financial profile
                  </h3>
                </div>

                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf2ff] text-[#293684]">
                  <TrendingUp size={21} />
                </div>
              </div>

              <div className="mt-5">
                <div className="h-3 overflow-hidden rounded-full bg-[#e7edfa]">
                  <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: "72%" }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#293684] to-[#6c9aff]"
                  />
                </div>

                <div className="mt-2 flex justify-between text-[10px] text-[#667085]">
                  <span>Understand</span>
                  <span>Monitor</span>
                  <span>Manage</span>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-3 rounded-xl bg-[#f5f7fc] p-3">
                <ShieldCheck
                  size={17}
                  className="mt-0.5 shrink-0 text-[#293684]"
                />

                <p className="text-xs leading-5 text-[#667085]">
                  Learn about the potential impact of financial decisions
                  on your credit profile.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="contact" className="bg-[#172b76] py-10 sm:py-14">
        <div className="container">
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-[#203b92] to-[#101e54] px-5 py-9 text-center sm:px-8 sm:py-12">
            <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full border border-white/10" />
            <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full border border-white/10" />

            <div className="relative mx-auto max-w-3xl">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">
                A better-informed decision begins here
              </p>

              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-4xl">
                Every Financial Situation
                <span className="block text-[#a7d5ff]">
                  Is Different.
                </span>
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-white/70">
                At KarzzFree, we believe the first step towards a better-informed
                financial decision begins with understanding.
              </p>

              <p className="mt-2 text-sm font-semibold text-white">
                Let us help you understand your options.
              </p>

              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href="https://wa.me/918356055468"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#172b76] transition-all hover:-translate-y-1 hover:bg-[#eaf4ff]"
                >
                  <MessageCircle size={17} />
                  Connect With KarzzFree
                </a>

                <a
                  href="tel:+918356055468"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold !text-white transition-all hover:-translate-y-1 hover:bg-white/10"
                >
                  <Phone size={17} />
                  Call Us
                </a>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="text-xs font-semibold text-white/60">
                  KARZZFREE — BRIDGE TO SETTLEMENT
                </p>

                <p className="mt-2 text-sm text-white">
                  +91 83560 55468
                </p>

                <p className="mt-1 text-sm text-white/70">
                  www.karzzfree.com
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DISCLAIMER */}
      <section className="bg-[#f5f7fc] py-4">
        <div className="container">
          <div className="flex items-start gap-3">
            <ShieldCheck
              size={16}
              className="mt-0.5 shrink-0 text-[#293684]"
            />

            <div>
              <h3 className="text-xs font-bold text-[#171b2d]">
                Important Disclaimer
              </h3>

              <p className="mt-1 text-xs leading-5 text-[#667085]">
                Loan settlement is subject to lender approval and applicable
                terms. Settlement may negatively affect your credit profile.
                No settlement outcome or credit score improvement is guaranteed.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}