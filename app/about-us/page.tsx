
"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Eye,
  HeartHandshake,
  ShieldCheck,
  Lightbulb,
  Users,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  Target,
} from "lucide-react";

const beliefs = [
  {
    icon: Lightbulb,
    title: "Clarity Before Decisions",
    text: "Understand your options, terms and potential consequences before making financial decisions.",
  },
  {
    icon: Users,
    title: "Every Situation Is Different",
    text: "We recognise that financial circumstances and repayment challenges vary from person to person.",
  },
  {
    icon: ShieldCheck,
    title: "Guidance With Transparency",
    text: "We believe in clear communication, responsible guidance and realistic expectations.",
  },
  {
    icon: Compass,
    title: "Financial Awareness",
    text: "We encourage people to understand their financial situation and take informed steps forward.",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

export default function AboutPage() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = shouldReduceMotion
    ? {}
    : {
        initial: "hidden",
        whileInView: "visible",
        viewport: { once: true, amount: 0.15 },
        variants: fadeUp,
      };

  return (
    <main className="overflow-hidden bg-white text-[#20243a]">

      {/* =========================================
          01. ABOUT HERO
      ========================================= */}
      <section className="relative isolate overflow-hidden bg-[#17245f]">

        {/* Animated background */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#17245f] via-[#202f78] to-[#142052]" />

          {!shouldReduceMotion && (
            <>
              <motion.div
                animate={{
                  x: [0, 30, -15, 0],
                  y: [0, -25, 15, 0],
                  scale: [1, 1.15, 0.95, 1],
                }}
                transition={{
                  duration: 18,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -right-24 -top-32 h-96 w-96 rounded-full bg-[#5266d6]/25 blur-3xl"
              />

              <motion.div
                animate={{
                  x: [0, -25, 15, 0],
                  y: [0, 20, -15, 0],
                  scale: [1, 0.9, 1.1, 1],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-40 left-1/4 h-96 w-96 rounded-full bg-[#00a6c8]/15 blur-3xl"
              />
            </>
          )}
        </div>

        <div className="mx-auto grid min-h-[390px] max-w-[1500px] items-center gap-8 px-5 py-11 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:px-12 lg:py-12 xl:px-16">

          {/* LEFT */}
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
                animate={shouldReduceMotion ? undefined : { opacity: [1, 0.4, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="h-2 w-2 rounded-full bg-cyan-300"
              />
              About KarzzFree
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-5 text-[38px] font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[54px]"
            >
              A Smarter Approach to{" "}
              <span className="text-[#8edcf1]">
                Understanding Debt.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-5 max-w-[630px] text-sm leading-7 text-blue-100/85 sm:text-base"
            >
              Financial difficulties can affect more than your finances.
              They can impact your peace of mind, confidence and everyday
              life. We believe understanding your situation and available
              options is the first step towards informed decisions.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-7 flex flex-wrap gap-3"
            >
              <Link
                href="/contact"
                className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#293684] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#eaf5ff]"
              >
                Start a Conversation
                <ArrowRight
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-semibold !text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
              >
                Explore Our Services
              </Link>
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
                  <HeartHandshake size={25} />
                </div>

                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-blue-100/70">
                  Our Approach
                </span>
              </div>

              <h2 className="mt-6 text-[25px] font-bold leading-tight text-white">
                Understanding first.
                <span className="block text-[#8edcf1]">
                  Guidance always.
                </span>
              </h2>

              <p className="mt-3 text-sm leading-6 text-blue-100/75">
                We help individuals understand their circumstances and
                explore possible debt resolution options with clarity.
              </p>

              <div className="my-5 h-px bg-white/15" />

              <div className="space-y-3">
                {[
                  "Personalised understanding",
                  "Clear communication",
                  "Informed decisions",
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    initial={shouldReduceMotion ? false : { opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + index * 0.12 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 size={16} className="text-[#8edcf1]" />
                    <span className="text-sm text-white/85">{item}</span>
                  </motion.div>
                ))}
              </div>

              <motion.div
                animate={shouldReduceMotion ? undefined : { rotate: [0, 8, -5, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-4 -top-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#8edcf1] text-[#17245f] shadow-xl"
              >
                <Sparkles size={21} />
              </motion.div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      {/* =========================================
          02. WHO WE ARE / MISSION / VISION
      ========================================= */}
      <section className="bg-[#f6f8fd] px-5 py-10 sm:px-8 lg:px-12 lg:py-12 xl:px-16">
        <div className="mx-auto grid max-w-[1500px] gap-5 lg:grid-cols-[1.15fr_0.85fr]">

          {/* WHO WE ARE */}
          <motion.div
            {...reveal}
            className="relative overflow-hidden rounded-[24px] border border-[#e5eaf4] bg-white p-6 shadow-sm sm:p-7"
          >
            <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#dce7ff] opacity-50 blur-3xl" />

            <div className="relative">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf2ff] text-[#293684]">
                  <Users size={22} />
                </div>

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5265c4]">
                  Who We Are
                </span>
              </div>

              <h2 className="mt-4 text-2xl font-bold leading-tight text-[#17245f] sm:text-3xl">
                A bridge towards{" "}
                <span className="text-[#5265c4]">
                  informed decisions.
                </span>
              </h2>

              <p className="mt-4 text-sm leading-6 text-slate-500">
                KarzzFree is a debt resolution assistance platform focused
                on helping individuals understand and explore possible
                solutions to their outstanding financial obligations.
              </p>

              <p className="mt-3 text-sm leading-6 text-slate-500">
                From credit card dues and personal loans to multiple
                repayment challenges, we aim to make the journey easier
                to understand through personalised assistance and clear
                communication.
              </p>

              <div className="mt-5 flex items-center gap-2 border-t border-[#edf0f6] pt-4">
                <HeartHandshake size={17} className="text-[#00a6c8]" />
                <span className="text-xs font-semibold text-[#293684]">
                  Understanding. Respect. Transparency.
                </span>
              </div>
            </div>
          </motion.div>

          {/* MISSION + VISION */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">

            {/* MISSION */}
            <motion.div
              {...reveal}
              transition={{ duration: 0.6, delay: 0.1 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              className="group relative overflow-hidden rounded-[24px] bg-[#17245f] p-6 transition-shadow duration-300 hover:shadow-xl hover:shadow-[#17245f]/10"
            >
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#5266d6]/30 blur-2xl transition-all duration-500 group-hover:scale-125" />

              <div className="relative flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#8edcf1]">
                  <Target size={22} />
                </div>

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8edcf1]">
                  Our Mission
                </span>
              </div>

              <h3 className="relative mt-4 text-xl font-bold text-white">
                Making guidance accessible.
              </h3>

              <p className="relative mt-3 text-sm leading-6 text-blue-100/75">
                To guide individuals facing financial difficulties towards
                informed decisions by simplifying debt resolution processes
                and making assistance more accessible.
              </p>

              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#8edcf1] to-[#00b4d8] transition-all duration-500 group-hover:w-full" />
            </motion.div>

            {/* VISION */}
            <motion.div
              {...reveal}
              transition={{ duration: 0.6, delay: 0.2 }}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              className="group relative overflow-hidden rounded-[24px] border border-[#e5eaf4] bg-white p-6 transition-all duration-300 hover:shadow-xl hover:shadow-[#293684]/[0.06]"
            >
              <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#d9f5fa] opacity-50 blur-2xl transition-all duration-500 group-hover:scale-125" />

              <div className="relative flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e9f9fc] text-[#008eae]">
                  <Eye size={22} />
                </div>

                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#008eae]">
                  Our Vision
                </span>
              </div>

              <h3 className="relative mt-4 text-xl font-bold text-[#17245f]">
                Empowering financial awareness.
              </h3>

              <p className="relative mt-3 text-sm leading-6 text-slate-500">
                To create a more informed and empowered approach to debt
                resolution, helping individuals navigate financial challenges
                with greater clarity and confidence.
              </p>

              <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#293684] to-[#00b4d8] transition-all duration-500 group-hover:w-full" />
            </motion.div>

          </div>
        </div>
      </section>

      {/* =========================================
          03. WHAT WE BELIEVE
      ========================================= */}
      <section className="relative overflow-hidden bg-white px-5 py-10 sm:px-8 lg:px-12 lg:py-12 xl:px-16">
        <div className="mx-auto max-w-[1500px]">

          <motion.div
            {...reveal}
            className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end"
          >
            <div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5265c4]">
                Our Principles
              </span>

              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#17245f] sm:text-3xl">
                What We Believe.
              </h2>
            </div>

            <p className="max-w-[400px] text-xs leading-5 text-slate-500 sm:text-right">
              The values that shape every conversation, every interaction
              and every step of our approach.
            </p>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.12 }}
            variants={stagger}
            className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
          >
            {beliefs.map((belief, index) => {
              const Icon = belief.icon;

              return (
                <motion.article
                  key={belief.title}
                  variants={fadeUp}
                  whileHover={
                    shouldReduceMotion
                      ? undefined
                      : { y: -5, transition: { duration: 0.25 } }
                  }
                  className="group relative flex min-h-[190px] flex-col overflow-hidden rounded-[20px] border border-[#e5eaf4] bg-[#f8faff] p-5 transition-all duration-300 hover:border-[#cbd6f4] hover:bg-white hover:shadow-xl hover:shadow-[#293684]/[0.07]"
                >
                  <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#dce7ff] opacity-0 blur-2xl transition-all duration-500 group-hover:opacity-80" />

                  <div className="relative flex items-center justify-between">
                    <motion.div
                      whileHover={shouldReduceMotion ? undefined : { rotate: 8, scale: 1.1 }}
                      className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf2ff] text-[#293684] transition-colors duration-300 group-hover:bg-[#293684] group-hover:text-white"
                    >
                      <Icon size={21} />
                    </motion.div>

                    <span className="text-xs font-extrabold tracking-widest text-[#293684]/30">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="relative mt-4 text-sm font-bold leading-snug text-[#17245f]">
                    {belief.title}
                  </h3>

                  <p className="relative mt-2 text-xs leading-5 text-slate-500">
                    {belief.text}
                  </p>

                  <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-gradient-to-r from-[#293684] to-[#00b4d8] transition-all duration-500 group-hover:w-full" />
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* =========================================
          04. FOUNDER'S MESSAGE
      ========================================= */}
      <section className="relative isolate overflow-hidden bg-[#17245f] px-5 py-10 sm:px-8 lg:px-12 lg:py-12 xl:px-16">

        {/* Ambient glow */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          {!shouldReduceMotion && (
            <>
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#5266d6] blur-3xl"
              />

              <motion.div
                animate={{ scale: [1, 0.9, 1.1, 1], opacity: [0.12, 0.25, 0.12] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#00a6c8] blur-3xl"
              />
            </>
          )}
        </div>

        <div className="mx-auto grid max-w-[1500px] items-center gap-8 lg:grid-cols-[0.75fr_1.25fr]">

          {/* FOUNDER IMAGE */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-[340px]"
          >
            <div className="absolute -left-4 -top-4 h-full w-full rounded-[25px] border border-white/10 bg-white/5" />

            <div className="relative overflow-hidden rounded-[25px] border border-white/15 bg-white/10 p-2 backdrop-blur-sm">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[19px] bg-[#dce7ff]">

                {/* CHANGE THIS IMAGE PATH TO YOUR ACTUAL FOUNDER PHOTO */}
                <Image
                  src="/images/avinash-manik-bidre.jpg"
                  alt="Avinash Manik Bidre, Founder of KarzzFree"
                  fill
                  priority
                  className="object-cover object-center"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#17245f]/80 via-transparent to-transparent" />

                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#8edcf1]">
                    Founder
                  </p>

                  <h3 className="mt-1 text-lg font-bold text-white">
                    Avinash Manik Bidre
                  </h3>

                  <p className="mt-1 text-xs text-white/75">
                    KarzzFree — Bridge to Settlement
                  </p>
                </div>
              </div>
            </div>

            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -6, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-3 -top-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8edcf1] text-[#17245f] shadow-xl"
            >
              <HeartHandshake size={23} />
            </motion.div>
          </motion.div>

          {/* FOUNDER MESSAGE */}
          <motion.div
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
            className="relative"
          >
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-3"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-[#8edcf1]">
                <HeartHandshake size={22} />
              </div>

              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8edcf1]">
                A Message From Our Founder
              </span>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="mt-5 text-2xl font-bold leading-tight text-white sm:text-3xl"
            >
              Financial challenges deserve{" "}
              <span className="text-[#8edcf1]">
                understanding.
              </span>
            </motion.h2>

            <motion.div
              variants={fadeUp}
              className="mt-5 space-y-3 text-sm leading-6 text-blue-100/80"
            >
              <p>
                At KarzzFree, we understand the stress and challenges that
                come with financial difficulties. Our goal is to help people
                find the right solutions and move towards a better financial
                future.
              </p>

              <p>
                Whether someone is struggling with multiple EMIs, looking
                for loan settlement options, or facing recovery-related
                harassment, we are here to provide the right guidance and
                support.
              </p>

              <p>
                We understand that every financial situation is different.
                That's why we take the time to understand each client's
                circumstances and help them make informed decisions about
                their financial future.
              </p>

              <p>
                We believe in treating every client with honesty, respect
                and understanding. Your trust is our biggest strength,
                and your financial well-being is our priority.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-5 border-t border-white/15 pt-4"
            >
              <p className="text-sm font-semibold text-[#8edcf1]">
                Together, let's take a step towards a better financial future.
              </p>

              <p className="mt-3 text-xs font-bold text-white">
                Avinash Manik Bidre
              </p>

              <p className="mt-1 text-[10px] text-white/50">
                Founder, KarzzFree
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* =========================================
          05. COMMITMENT & CTA
      ========================================= */}
      <section className="relative overflow-hidden bg-[#f6f8fd] px-5 py-10 sm:px-8 lg:px-12 lg:py-12 xl:px-16">
        <div className="mx-auto max-w-[1500px]">

          <motion.div
            {...reveal}
            className="relative overflow-hidden rounded-[26px] border border-[#e5eaf4] bg-white p-6 shadow-sm sm:p-8"
          >
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#dce7ff] opacity-50 blur-3xl" />

            <div className="relative flex flex-col items-center justify-between gap-6 text-center lg:flex-row lg:text-left">
              <div className="max-w-[650px]">
                <div className="flex items-center justify-center gap-2 lg:justify-start">
                  <ShieldCheck size={17} className="text-[#293684]" />

                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#5265c4]">
                    Our Commitment
                  </span>
                </div>

                <h2 className="mt-3 text-2xl font-bold leading-tight text-[#17245f] sm:text-3xl">
                  The journey begins with{" "}
                  <span className="text-[#5265c4]">
                    understanding.
                  </span>
                </h2>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Our commitment is to help you understand your situation,
                  explore possible options and navigate the process with
                  greater clarity. We believe every individual deserves
                  to be approached with understanding, transparency and respect.
                </p>

                <p className="mt-3 text-xs font-bold text-[#293684]">
                  KarzzFree — Bridge to Settlement.
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <Link
                  href="/contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#293684] px-7 py-3.5 text-sm font-bold !text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#1d2766] hover:shadow-xl"
                >
                  Start a Conversation
                  <ArrowRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>

                <a
                  href="https://wa.me/918356055468"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#293684]/20 px-6 py-3.5 text-sm font-semibold text-[#293684] transition-all duration-300 hover:-translate-y-1 hover:bg-[#edf2ff]"
                >
                  <MessageCircle size={17} />
                  WhatsApp Us
                </a>
              </div>
            </div>

            {/* Animated bottom accent */}
            <motion.div
              initial={shouldReduceMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-gradient-to-r from-[#293684] via-[#00a6c8] to-[#8edcf1]"
            />
          </motion.div>
        </div>
      </section>

    </main>
  );
}
