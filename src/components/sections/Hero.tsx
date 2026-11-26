"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Handshake,
  MessageCircle,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";

const heroItems = [
  {
    icon: Handshake,
    text: "Explore Loan Settlement",
  },
  {
    icon: ShieldCheck,
    text: "Understand Your Rights",
  },
  {
    icon: TrendingUp,
    text: "Take an Informed Step",
  },
];

const checklist = [
  "Understand Your Options",
  "Know Your Rights",
  "Make an Informed Decision",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate z-0 w-full overflow-hidden bg-[#101c4b]"
    >
      {/* BACKGROUND IMAGE */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=2000&q=85')",
        }}
      />

      {/* CINEMATIC BLUE OVERLAY */}
      <div className="absolute inset-0 z-0 bg-gradient-to-r from-[#101c4b]/98 via-[#101c4b]/92 to-[#101c4b]/48" />

      {/* SECONDARY OVERLAY */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#101c4b]/10 via-transparent to-[#101c4b]/35" />

      {/* DECORATIVE LIGHT */}
      <div className="pointer-events-none absolute -right-40 top-0 z-0 h-[420px] w-[420px] rounded-full bg-[#8fc7ff]/10 blur-[110px]" />

      {/* HERO CONTENT */}
      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-82px)] w-full max-w-[1600px] items-center px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-8 xl:px-14">
        <div className="grid w-full items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:gap-10 xl:gap-14">

          {/* LEFT CONTENT */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
            className="relative z-10 max-w-[760px]"
          >
            {/* BRAND PILL */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0 },
              }}
              className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-2 backdrop-blur-md"
            >
              <span className="h-2 w-2 rounded-full bg-[#9bd1ff]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.16em] !text-white sm:text-xs">
                KarzzFree — Bridge to Settlement
              </span>
            </motion.div>

            {/* HEADLINE */}
            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              className="max-w-[720px] text-[clamp(2.35rem,4.1vw,4.15rem)] font-extrabold leading-[1.06] tracking-[-0.045em] !text-white"
            >
              Struggling with Debt?

              <span className="mt-2 block max-w-[690px] bg-gradient-to-r from-white via-[#c7e4ff] to-[#8ec5ff] bg-clip-text text-transparent">
                Let's Find a Way Forward.
              </span>
            </motion.h1>

            {/* DESCRIPTION */}
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0 },
              }}
              className="mt-4 max-w-[620px] text-sm leading-6 !text-white/75 sm:text-base sm:leading-7"
            >
              Managing loans, rising credit card dues and repayment pressure
              can be overwhelming. KarzzFree helps you understand your options
              and navigate your financial challenges with clarity and guidance.
            </motion.p>

            {/* VALUE POINTS */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 12 },
                visible: { opacity: 1, y: 0 },
              }}
              className="mt-5 grid max-w-[680px] grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4"
            >
              {heroItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.text}
                    className="flex min-w-0 items-center gap-2.5 text-xs font-medium !text-white/85 sm:text-[13px]"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/10 backdrop-blur-sm">
                      <Icon size={16} className="!text-[#a7d5ff]" />
                    </div>

                    <span className="leading-5 !text-white/85">
                      {item.text}
                    </span>
                  </div>
                );
              })}
            </motion.div>

            {/* CTA BUTTONS */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0 },
              }}
              className="mt-6 flex flex-wrap gap-3"
            >
              {/* PRIMARY CTA */}
              <a
                href="/contact"
                className="group inline-flex items-center justify-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-bold !text-[#172b76] shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#eaf4ff] sm:px-6 sm:py-3.5"
              >
                <span className="!text-[#172b76]">
                  Get Settlement Assistance
                </span>

                <ArrowRight
                  size={17}
                  className="!text-[#172b76] transition-transform duration-300 group-hover:translate-x-1"
                />
              </a>

              {/* WHATSAPP CTA */}
              <a
                href="https://wa.me/918356055468"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold !text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15 sm:px-6 sm:py-3.5"
              >
                <MessageCircle
                  size={17}
                  className="!text-[#a7d5ff]"
                />

                <span className="!text-white">WhatsApp Us</span>
              </a>
            </motion.div>

            {/* TRUST LINE */}
            <motion.div
              variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1 },
              }}
              className="mt-5 flex items-center gap-2 text-xs !text-white/60"
            >
              <ShieldCheck
                size={15}
                className="shrink-0 !text-[#a7d5ff]"
              />

              <span className="!text-white/60">
                Clarity. Guidance. Informed decisions.
              </span>
            </motion.div>
          </motion.div>

          {/* RIGHT INFORMATION CARD */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="relative mx-auto hidden w-full max-w-[340px] lg:block xl:max-w-[360px]"
          >
            {/* MAIN CARD */}
            <div className="relative overflow-hidden rounded-[26px] border border-white/20 bg-white/10 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl">
              {/* CARD GLOW */}
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#8ec5ff]/20 blur-3xl" />

              <div className="relative">
                {/* CARD HEADER */}
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-xs font-medium !text-white/60">
                      Your next step
                    </p>

                    <h3 className="mt-1 text-xl font-bold !text-white">
                      Starts Here.
                    </h3>
                  </div>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                    <TrendingUp size={21} className="!text-[#a7d5ff]" />
                  </div>
                </div>

                <div className="my-4 h-px bg-white/15" />

                {/* CHECKLIST */}
                <div className="space-y-3">
                  {checklist.map((text, index) => (
                    <motion.div
                      key={text}
                      initial={{ opacity: 0, x: 8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + index * 0.12 }}
                      className="flex items-center gap-3"
                    >
                      <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-500/20">
                        <CheckCircle2
                          size={14}
                          className="!text-emerald-300"
                        />
                      </div>

                      <span className="text-sm font-medium !text-white/90">
                        {text}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* JOURNEY PROGRESS */}
                <div className="mt-4 rounded-xl border border-white/10 bg-black/10 p-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[10px] font-semibold uppercase tracking-wider !text-white/55">
                      Your journey
                    </span>

                    <span className="text-[10px] font-semibold !text-[#a7d5ff]">
                      One step at a time
                    </span>
                  </div>

                  <div className="flex gap-1.5">
                    {[1, 2, 3, 4].map((step) => (
                      <div
                        key={step}
                        className={`h-1.5 flex-1 rounded-full ${
                          step === 1
                            ? "bg-[#a7d5ff]"
                            : "bg-white/15"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* FLOATING BADGE */}
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -left-4 -top-4 rounded-2xl border border-white/20 bg-white/15 px-3.5 py-2.5 shadow-xl backdrop-blur-xl xl:-left-5"
            >
              <div className="flex items-center gap-2">
                <ShieldCheck
                  size={17}
                  className="!text-[#b9dcff]"
                />

                <div>
                  <p className="text-[10px] font-semibold !text-white/60">
                    Guidance
                  </p>

                  <p className="text-xs font-bold !text-white">
                    Without pressure
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* BOTTOM DECORATIVE CURVE */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 h-6 overflow-hidden">
        <div className="absolute -bottom-10 left-[-5%] h-16 w-[110%] rounded-[50%] border-t border-[#a7d5ff]/25" />
      </div>

      {/* SCROLL INDICATOR */}
      <motion.div
        animate={{ y: [0, 5, 0] }}
        transition={{
          duration: 1.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-4 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-1 lg:flex"
      >
        <span className="text-[9px] font-semibold uppercase tracking-[0.2em] !text-white/45">
          Scroll to explore
        </span>

        <div className="h-4 w-px bg-gradient-to-b from-white/40 to-transparent" />
      </motion.div>
    </section>
  );
}