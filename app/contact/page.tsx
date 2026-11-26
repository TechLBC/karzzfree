"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  Globe,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  HeartHandshake,
} from "lucide-react";

const loanTypes = [
  "Credit Card",
  "Personal Loan",
  "Business Loan",
  "Home Loan",
  "Vehicle Loan",
  "Multiple Loans",
  "Other",
];

const loanCategories = ["Secured Loan", "Unsecured Loan", "Not Sure"];

const outstandingAmounts = [
  "Below ₹50,000",
  "₹50,000 – ₹1 lakh",
  "₹1 lakh – ₹3 lakhs",
  "₹3 lakhs – ₹5 lakhs",
  "₹5 lakhs – ₹10 lakhs",
  "Above ₹10 lakhs",
  "Not sure",
];

const missedEmis = [
  "No missed EMIs",
  "1 EMI",
  "2–3 EMIs",
  "4–6 EMIs",
  "7–12 EMIs",
  "More than 12 EMIs",
  "Not sure",
];

const inputClass =
  "w-full rounded-xl border border-[#dbe5f1] bg-[#f8faff] px-3.5 py-2.5 text-sm text-[#172650] outline-none transition-all duration-300 placeholder:text-[#8b9ab3] focus:border-[#0054a6] focus:bg-white focus:ring-4 focus:ring-[#0054a6]/10";

const labelClass = "mb-1.5 block text-sm font-semibold text-[#172650]";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    mobile: "",
    email: "",
    city: "",
    loanType: "",
    loanCategory: "",
    outstandingAmount: "",
    missedEmis: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();

  setSubmitting(true);

  try {
    const response = await fetch("/api/submit-enquiry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Submission failed");
    }

    // Show the success state only after Google Sheets confirms success
    setSubmitted(true);
  } catch (error) {
    console.error("Form submission error:", error);
    alert("Unable to submit your enquiry. Please try again.");
  } finally {
    setSubmitting(false);
  }
};

  return (
    <main className="bg-[#f7f9fd] text-[#172650]">

      {/* HERO */}
      <section className="relative overflow-hidden px-5 pb-8 pt-12 sm:px-8 sm:pb-10 sm:pt-14 lg:pb-9 lg:pt-14">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[350px] w-[350px] rounded-full bg-[#0054a6]/8 blur-[100px]" />
        <div className="pointer-events-none absolute -bottom-28 -left-28 h-[300px] w-[300px] rounded-full bg-[#4da8ff]/10 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl">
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
            className="mx-auto max-w-4xl text-center"
          >
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 15 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-[#0054a6]/15 bg-[#0054a6]/5 px-3.5 py-1.5 text-[11px] font-bold tracking-[0.18em] text-[#0054a6] sm:px-4 sm:py-2 sm:text-xs">
                <MessageCircle size={14} />
                CONTACT US
              </span>
            </motion.div>

            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: { opacity: 1, y: 0 },
              }}
              className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:mt-5 sm:text-4xl lg:text-5xl"
            >
              Let's Connect.
              <span className="block text-[#0054a6]">
                We're Here to Help.
              </span>
            </motion.h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: { opacity: 1, y: 0 },
              }}
              className="mx-auto mt-4 max-w-3xl text-sm leading-6 text-[#61718b] sm:mt-5 sm:text-base sm:leading-7"
            >
              Facing difficulties with loan repayments or credit card dues? You
              don't have to figure everything out on your own. Connect with
              KarzzFree to understand your options and get the guidance you need
              to take the next step towards debt resolution.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* CONTACT INFORMATION + FORM */}
      <section className="relative px-5 pb-10 sm:px-8 sm:pb-12">
        <div className="mx-auto grid max-w-7xl items-start gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-8">

          {/* LEFT COLUMN */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.55 }}
            className="space-y-5"
          >
            <div>
              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0054a6]">
                <span className="h-1 w-7 rounded-full bg-[#0054a6]" />
                Get in Touch
              </div>

              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Let's talk about
                <span className="text-[#0054a6]"> your situation.</span>
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#61718b] sm:text-[15px] sm:leading-7">
                Whether you have questions about loan settlement, are dealing
                with repayment challenges, or simply want to understand how our
                services work, we're here to help. Our team is ready to listen,
                understand your concerns and guide you through the process in a
                clear and supportive manner.
              </p>
            </div>

            {/* CONTACT CARDS */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">

              {/* PHONE */}
              <motion.a
                href="tel:8356055468"
                whileHover={{ y: -3 }}
                className="group flex items-center gap-3.5 rounded-2xl border border-[#e1eaf5] bg-white p-3.5 shadow-sm transition-all hover:border-[#0054a6]/30 hover:shadow-lg hover:shadow-[#0054a6]/5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0054a6]/8 text-[#0054a6] transition-all group-hover:bg-[#0054a6] group-hover:text-white">
                  <Phone size={20} />
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#8190a8]">Call Us</p>
                  <p className="mt-0.5 font-bold text-[#172650]">
                    +91 83560 55468
                  </p>
                </div>

                <ArrowRight
                  size={16}
                  className="ml-auto text-[#9aa9bd] transition-transform group-hover:translate-x-1 group-hover:text-[#0054a6]"
                />
              </motion.a>

              {/* EMAIL */}
              <motion.a
                href="mailto:info@karzzfree.com"
                whileHover={{ y: -3 }}
                className="group flex items-center gap-3.5 rounded-2xl border border-[#e1eaf5] bg-white p-3.5 shadow-sm transition-all hover:border-[#0054a6]/30 hover:shadow-lg hover:shadow-[#0054a6]/5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0054a6]/8 text-[#0054a6] transition-all group-hover:bg-[#0054a6] group-hover:text-white">
                  <Mail size={20} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#8190a8]">Email Us</p>
                  <p className="mt-0.5 break-all font-bold text-[#172650]">
                    info@karzzfree.com
                  </p>
                </div>

                <ArrowRight
                  size={16}
                  className="ml-auto shrink-0 text-[#9aa9bd] transition-transform group-hover:translate-x-1 group-hover:text-[#0054a6]"
                />
              </motion.a>

              {/* WEBSITE */}
              <motion.a
                href="https://www.karzzfree.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3 }}
                className="group flex items-center gap-3.5 rounded-2xl border border-[#e1eaf5] bg-white p-3.5 shadow-sm transition-all hover:border-[#0054a6]/30 hover:shadow-lg hover:shadow-[#0054a6]/5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0054a6]/8 text-[#0054a6] transition-all group-hover:bg-[#0054a6] group-hover:text-white">
                  <Globe size={20} />
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#8190a8]">
                    Visit Our Website
                  </p>
                  <p className="mt-0.5 font-bold text-[#172650]">
                    www.karzzfree.com
                  </p>
                </div>

                <ArrowRight
                  size={16}
                  className="ml-auto text-[#9aa9bd] transition-transform group-hover:translate-x-1 group-hover:text-[#0054a6]"
                />
              </motion.a>
            </div>

            {/* TRUST CARD */}
            <div className="flex items-start gap-3.5 rounded-2xl border border-[#dceaf8] bg-[#edf5ff] p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0054a6] shadow-sm">
                <HeartHandshake size={21} />
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#172650]">
                  A conversation without judgment.
                </h3>

                <p className="mt-1 text-xs leading-5 text-[#61718b]">
                  Every financial situation is different. We're here to listen,
                  understand and help you explore possible options.
                </p>
              </div>
            </div>
          </motion.div>

            {/* RIGHT COLUMN — FORM */}
            <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.55 }}
            className="relative"
            >
            <div className="pointer-events-none absolute -inset-2 rounded-[30px] bg-[#0054a6]/5 blur-2xl" />

            <div className="relative rounded-[22px] border border-[#e2eaf4] bg-white p-4 shadow-[0_16px_45px_rgba(15,43,87,0.07)] sm:p-5">

                {!submitted ? (
                <>
                    {/* FORM HEADER */}
                    <div className="mb-3">
                    <div className="mb-1.5 flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0054a6]">
                        <span className="h-1 w-6 rounded-full bg-[#0054a6]" />
                        Reach Out to Us
                    </div>

                    <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
                        Tell us how we can
                        <span className="text-[#0054a6]"> help.</span>
                    </h2>

                    <p className="mt-1 text-xs leading-5 text-[#7a8aa2]">
                        Have a question or need assistance? Fill out the form below,
                        and our team will get in touch with you.
                    </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-2">

                    {/* FULL NAME */}
                    <div>
                        <label
                        htmlFor="fullName"
                        className={`${labelClass} !mb-1 !text-xs`}
                        >
                        Full Name <span className="text-[#0054a6]">*</span>
                        </label>

                        <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                        className={`${inputClass} !rounded-lg !px-3 !py-2 !text-sm`}
                        />
                    </div>

                    {/* MOBILE + EMAIL */}
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <div>
                        <label
                            htmlFor="mobile"
                            className={`${labelClass} !mb-1 !text-xs`}
                        >
                            Mobile Number <span className="text-[#0054a6]">*</span>
                        </label>

                        <input
                            id="mobile"
                            name="mobile"
                            type="tel"
                            inputMode="numeric"
                            placeholder="10-digit mobile number"
                            value={formData.mobile}
                            onChange={handleChange}
                            required
                            pattern="[0-9]{10}"
                            maxLength={10}
                            title="Please enter a valid 10-digit mobile number"
                            className={`${inputClass} !rounded-lg !px-3 !py-2 !text-sm`}
                        />
                        </div>

                        <div>
                        <label
                            htmlFor="email"
                            className={`${labelClass} !mb-1 !text-xs`}
                        >
                            Email Address
                        </label>

                        <input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="Enter your email"
                            value={formData.email}
                            onChange={handleChange}
                            className={`${inputClass} !rounded-lg !px-3 !py-2 !text-sm`}
                        />
                        </div>
                    </div>

                    {/* CITY + LOAN TYPE */}
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <div>
                        <label
                            htmlFor="city"
                            className={`${labelClass} !mb-1 !text-xs`}
                        >
                            City <span className="text-[#0054a6]">*</span>
                        </label>

                        <input
                            id="city"
                            name="city"
                            type="text"
                            placeholder="Enter your city"
                            value={formData.city}
                            onChange={handleChange}
                            required
                            className={`${inputClass} !rounded-lg !px-3 !py-2 !text-sm`}
                        />
                        </div>

                        <div>
                        <label
                            htmlFor="loanType"
                            className={`${labelClass} !mb-1 !text-xs`}
                        >
                            Type of Loan <span className="text-[#0054a6]">*</span>
                        </label>

                        <select
                            id="loanType"
                            name="loanType"
                            value={formData.loanType}
                            onChange={handleChange}
                            required
                            className={`${inputClass} !rounded-lg !px-3 !py-2 !text-sm`}
                        >
                            <option value="">Select loan type</option>
                            {loanTypes.map((loan) => (
                            <option key={loan} value={loan}>
                                {loan}
                            </option>
                            ))}
                        </select>
                        </div>
                    </div>

                    {/* LOAN CATEGORY + OUTSTANDING AMOUNT */}
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <div>
                        <label
                            htmlFor="loanCategory"
                            className={`${labelClass} !mb-1 !text-xs`}
                        >
                            Loan Category <span className="text-[#0054a6]">*</span>
                        </label>

                        <select
                            id="loanCategory"
                            name="loanCategory"
                            value={formData.loanCategory}
                            onChange={handleChange}
                            required
                            className={`${inputClass} !rounded-lg !px-3 !py-2 !text-sm`}
                        >
                            <option value="">Secured / Unsecured</option>
                            {loanCategories.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                            ))}
                        </select>
                        </div>

                        <div>
                        <label
                            htmlFor="outstandingAmount"
                            className={`${labelClass} !mb-1 !text-xs`}
                        >
                            Approx. Outstanding Amount{" "}
                            <span className="text-[#0054a6]">*</span>
                        </label>

                        <select
                            id="outstandingAmount"
                            name="outstandingAmount"
                            value={formData.outstandingAmount}
                            onChange={handleChange}
                            required
                            className={`${inputClass} !rounded-lg !px-3 !py-2 !text-sm`}
                        >
                            <option value="">Select amount</option>
                            {outstandingAmounts.map((amount) => (
                            <option key={amount} value={amount}>
                                {amount}
                            </option>
                            ))}
                        </select>
                        </div>
                    </div>

                    {/* MISSED EMIS + MESSAGE */}
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <div>
                        <label
                            htmlFor="missedEmis"
                            className={`${labelClass} !mb-1 !text-xs`}
                        >
                            Number of Missed EMIs{" "}
                            <span className="text-[#0054a6]">*</span>
                        </label>

                        <select
                            id="missedEmis"
                            name="missedEmis"
                            value={formData.missedEmis}
                            onChange={handleChange}
                            required
                            className={`${inputClass} !rounded-lg !px-3 !py-2 !text-sm`}
                        >
                            <option value="">Select missed EMIs</option>
                            {missedEmis.map((emi) => (
                            <option key={emi} value={emi}>
                                {emi}
                            </option>
                            ))}
                        </select>
                        </div>

                        <div>
                        <label
                            htmlFor="message"
                            className={`${labelClass} !mb-1 !text-xs`}
                        >
                            Message
                        </label>

                        <textarea
                            id="message"
                            name="message"
                            rows={2}
                            placeholder="Tell us about your situation..."
                            value={formData.message}
                            onChange={handleChange}
                            className={`${inputClass} !rounded-lg !px-3 !py-2 !text-sm resize-none`}
                        />
                        </div>
                    </div>

                    {/* SUBMIT */}
                        <button
                        type="submit"
                        disabled={submitting}
                        className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#0054a6] px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-[#0054a6]/15 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#003b75] hover:shadow-xl hover:shadow-[#0054a6]/20 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
                        >
                        {submitting ? "Submitting..." : "Submit Your Enquiry"}

                        {!submitting && (
                            <ArrowRight
                            size={16}
                            className="transition-transform group-hover:translate-x-1"
                            />
                        )}
                        </button>

                    {/* CONFIDENTIALITY */}
                    <p className="text-center text-[10px] leading-4 text-[#94a1b5]">
                        Your information will be handled with care and confidentiality.
                    </p>
                    </form>
                </>
                ) : (
                /* SUCCESS STATE */
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex min-h-[350px] flex-col items-center justify-center text-center"
                >
                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf4ff] text-[#0054a6]">
                    <ShieldCheck size={30} />
                    </div>

                    <h2 className="text-2xl font-bold">Thank You!</h2>

                    <p className="mt-3 max-w-md text-sm leading-6 text-[#61718b]">
                    Your enquiry details have been entered successfully.
                    Once the form is connected to our backend, your details
                    will be sent to the KarzzFree team.
                    </p>

                    <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-5 rounded-xl bg-[#0054a6] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#003b75]"
                    >
                    Submit Another Enquiry
                    </button>
                </motion.div>
                )}
            </div>
            </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-8 sm:px-8 sm:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-[24px] bg-[#102650] px-6 py-7 text-white sm:px-9 sm:py-8 lg:px-12"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#1684ef]/20 blur-[80px]" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#00a8ff]/10 blur-[80px]" />

          <div className="relative flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <div className="max-w-3xl">
              <span className="mb-2 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7cc4ff]">
                <span className="h-1 w-6 rounded-full bg-[#7cc4ff]" />
                Your Next Step
              </span>

              <h2 className="text-xl font-bold leading-tight sm:text-2xl lg:text-3xl">
                A Step Towards a Better
                <span className="text-[#7cc4ff]"> Financial Future.</span>
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-6 text-blue-100/75">
                Getting the right guidance can help you understand your options
                and make more informed decisions. Reach out to KarzzFree today
                and take the first step towards exploring a possible way forward.
              </p>

              <p className="mt-3 text-sm font-semibold text-white">
                KarzzFree – Bridge to Settlement.
              </p>
            </div>

            <a
            href="tel:8356055468"
            className="group inline-flex shrink-0 items-center gap-2.5 rounded-xl bg-white px-5 py-3 font-bold !text-[#102650] transition-all hover:-translate-y-0.5 hover:bg-[#eaf4ff]"
            >
            <Phone size={17} />
            Call Us Today
            <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
            />
            </a>
          </div>
        </motion.div>
      </section>

      {/* DISCLAIMER */}
      <section className="px-5 pb-7 sm:px-8">
        <div className="mx-auto max-w-7xl rounded-xl border border-[#e4eaf2] bg-white px-4 py-3.5 sm:px-6">
          <div className="flex items-start gap-3">
            <ShieldCheck
              size={17}
              className="mt-0.5 shrink-0 text-[#0054a6]"
            />

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0054a6]">
                Important Disclaimer
              </p>

              <p className="mt-1 text-xs leading-5 text-[#74839a] sm:text-sm">
                We are not loan providers. Settlement options are subject to
                lender approval and applicable terms and conditions. Loan
                settlement may impact your credit profile.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}