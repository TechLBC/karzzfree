
"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import {
  Search,
  Plus,
  Minus,
  MessageCircle,
  ArrowRight,
  X,
} from "lucide-react";

type FAQ = {
  question: string;
  answer: string;
  category: string;
};

const categories = [
  "All Questions",
  "About KarzzFree",
  "Loan Settlement",
  "Recovery & Harassment",
  "Legal Matters",
  "Fees & Payments",
  "Credit Score",
  "Getting Started",
];

const faqs: FAQ[] = [
  // ABOUT KARZZFREE
  {
    category: "About KarzzFree",
    question: "What is KarzzFree?",
    answer:
      "KarzzFree helps individuals facing financial difficulties by providing guidance on loan settlement options, loan-related concerns, and recovery harassment. We help clients understand their situation and explore possible debt-resolution options.",
  },
  {
    category: "About KarzzFree",
    question: "Who can approach KarzzFree?",
    answer:
      "Salaried individuals, self-employed professionals, business owners, proprietors, partnership firms and companies facing difficulties managing outstanding loan obligations can approach us for an initial assessment.",
  },
  {
    category: "About KarzzFree",
    question: "Is KarzzFree a bank, NBFC or lending institution?",
    answer:
      "No. KarzzFree is not a bank, NBFC or lending institution. We do not represent ourselves as the lender or creditor. Our role is to assist clients in exploring debt-resolution options and coordinating relevant professional assistance.",
  },

  // LOAN SETTLEMENT
  {
    category: "Loan Settlement",
    question: "What is loan settlement?",
    answer:
      "Loan settlement is an arrangement between a borrower and a lender to close a loan by paying an agreed amount, which may be less than the total outstanding balance. It is subject to the lender's approval.",
  },
  {
    category: "Loan Settlement",
    question: "Can KarzzFree help me if my EMIs are higher than my income?",
    answer:
      "Yes. We understand that managing multiple EMIs can be difficult. Our team reviews your financial situation and explains the available options based on your circumstances.",
  },
  {
    category: "Loan Settlement",
    question: "Can all types of loans be considered for settlement?",
    answer:
      "Different types of financial liabilities may be assessed, including personal loans, business loans, credit card outstanding dues, unsecured loans, certain secured loans and other eligible financial obligations. Available resolution options depend on the loan agreement, security, creditor policies and applicable laws.",
  },
  {
    category: "Loan Settlement",
    question: "Can I settle multiple loans at the same time?",
    answer:
      "Yes. Multiple outstanding liabilities can be assessed together. A resolution strategy may be developed for each creditor separately, depending on the outstanding amount, financial circumstances and available options.",
  },
  {
    category: "Loan Settlement",
    question: "Can KarzzFree guarantee loan settlement?",
    answer:
      "No. Loan settlement depends on the lender's approval and your financial circumstances. We provide guidance and assistance throughout the agreed process, but the final decision rests with the lender.",
  },
  {
    category: "Loan Settlement",
    question: "What happens if the bank rejects my settlement proposal?",
    answer:
      "If a proposal is rejected, we can review the response, reassess your financial position and explore alternative approaches, including revised negotiations or appropriate legal remedies, wherever available.",
  },
  {
    category: "Loan Settlement",
    question: "Do I need to stop paying my EMIs to use KarzzFree's services?",
    answer:
      "No. Taking our services does not automatically mean you should stop paying your EMIs. Any repayment decision should be made after understanding your financial situation and the possible consequences.",
  },

  // RECOVERY & HARASSMENT
  {
    category: "Recovery & Harassment",
    question: "What is KarzzFree's Anti-Harassment Service?",
    answer:
      "Our Anti-Harassment Service provides guidance and assistance to individuals facing inappropriate recovery practices, including complaint-related support and information about their rights.",
  },
  {
    category: "Recovery & Harassment",
    question: "What should I do if recovery agents are continuously calling me?",
    answer:
      "You should maintain records of calls, messages and communications. You may request the lender to communicate through appropriate channels and raise a formal grievance if recovery practices appear improper. KarzzFree can help assess the circumstances and guide you regarding available remedies.",
  },
  {
    category: "Recovery & Harassment",
    question: "Can recovery agents visit my home or office?",
    answer:
      "Recovery visits may be permitted in accordance with applicable law and regulatory requirements. However, regulated lenders and their recovery agents must follow applicable conduct requirements and cannot resort to intimidation, harassment or unlawful recovery practices.",
  },
  {
    category: "Recovery & Harassment",
    question: "Can KarzzFree stop recovery calls immediately?",
    answer:
      "No service provider can independently guarantee that a bank or NBFC will stop recovery calls. We can assist in preparing appropriate communications and exploring available grievance-redressal or legal remedies, depending on the circumstances.",
  },

  // LEGAL MATTERS
  {
    category: "Legal Matters",
    question: "What if I receive a legal notice from a bank or NBFC?",
    answer:
      "Do not ignore the notice. Preserve the envelope, notice and supporting documents, and pay attention to any response deadline. KarzzFree can help arrange an assessment and coordinate appropriate legal assistance through empanelled advocates, subject to the engagement.",
  },
  {
    category: "Legal Matters",
    question:
      "Can KarzzFree assist if a bank has initiated arbitration or recovery proceedings?",
    answer:
      "Yes. We can help arrange an assessment of the relevant documents and coordinate assistance through empanelled advocates for appropriate legal proceedings, subject to the scope of engagement.",
  },

  // FEES & PAYMENTS
  {
    category: "Fees & Payments",
    question: "How much does KarzzFree charge for its services?",
    answer:
      "Our professional charges depend on the nature of the matter, number of accounts, outstanding liabilities, complexity and scope of services. The applicable charges are communicated to the client before engagement.",
  },
  {
    category: "Fees & Payments",
    question: "Are there any hidden charges?",
    answer:
      "We believe in transparent pricing. All applicable service fees and additional charges, if any, are explained to you before you proceed with our services.",
  },
  {
    category: "Fees & Payments",
    question: "Do I have to pay the entire service fee upfront?",
    answer:
      "Payment arrangements depend on the agreed engagement and the nature of the services. The applicable payment schedule will be communicated in the engagement documentation.",
  },
  {
    category: "Fees & Payments",
    question: "Is the service fee refundable?",
    answer:
      "Refund eligibility depends on the service terms agreed upon at the time of enrollment. Please review the applicable terms before making a payment.",
  },
  {
    category: "Fees & Payments",
    question: "Are KarzzFree's service fees the same as my loan settlement amount?",
    answer:
      "No. Professional service charges payable to KarzzFree are separate from amounts payable to banks, NBFCs or other creditors. Any settlement payment must be made in accordance with the creditor's authorised written settlement terms and through the designated payment channel.",
  },
  {
    category: "Fees & Payments",
    question: "Can I cancel my engagement with KarzzFree?",
    answer:
      "Cancellation and termination are governed by the terms of the executed engagement agreement. Clients should review the applicable conditions, outstanding obligations and consequences before requesting cancellation.",
  },

  // CREDIT SCORE
  {
    category: "Credit Score",
    question: "Will loan settlement affect my credit score?",
    answer:
      "Loan settlement may negatively affect your credit score and future borrowing eligibility. The impact depends on how the lender reports the settlement to credit bureaus.",
  },

  // GETTING STARTED
  {
    category: "Getting Started",
    question: "What documents are required to get started?",
    answer:
      "You may need to provide basic loan details, outstanding balances, income information, and relevant loan statements or repayment records. Our team will explain which documents are required for your case.",
  },
  {
    category: "Getting Started",
    question: "Is my financial information kept confidential?",
    answer:
      "We treat client information and financial documents as confidential and handle them in accordance with our applicable confidentiality and privacy policies, subject to lawful disclosures and other exceptions specified therein.",
  },
  {
    category: "Getting Started",
    question: "How can I get started or contact KarzzFree?",
    answer:
      "You can contact our team through our website, telephone, email or WhatsApp. Share your basic concerns and relevant loan details so that our team can understand your requirements and guide you regarding the next steps.",
  },
];

export default function FAQsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [openFAQs, setOpenFAQs] = useState<number[]>([]);

  const filteredFAQs = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return faqs.filter((faq) => {
      const matchesCategory =
        activeCategory === "All Questions" ||
        faq.category === activeCategory;

      const matchesSearch =
        !query ||
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query) ||
        faq.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, activeCategory]);

  const toggleFAQ = (index: number) => {
    setOpenFAQs((current) =>
      current.includes(index)
        ? current.filter((item) => item !== index)
        : [...current, index]
    );
  };

  const clearSearch = () => {
    setSearchQuery("");
    setActiveCategory("All Questions");
    setOpenFAQs([]);
  };

  return (
    <main className="min-h-screen bg-[#f8faff]">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-[#e8edf5] bg-white">
        <div className="absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full bg-[#eaf3fb] blur-3xl opacity-70" />
        <div className="absolute -left-32 bottom-[-180px] h-[350px] w-[350px] rounded-full bg-[#f0f4ff] blur-3xl opacity-70" />

        <div className="container relative py-16 sm:py-20 lg:py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="inline-flex rounded-full border border-[#dbe8f7] bg-[#f3f8fd] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#0054a6]">
              KarzzFree Help Centre
            </span>

            <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#171b2d] sm:text-4xl lg:text-5xl">
              Questions?{" "}
              <span className="text-[#0054a6]">We've got answers.</span>
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#636b80] sm:text-base">
              Find clear answers about loan settlement, recovery concerns,
              our services, fees and how we can help you move forward.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ CONTENT */}
      <section className="container py-10 sm:py-14">
        <div className="mx-auto max-w-4xl">
          {/* SEARCH */}
          <div className="relative">
            <Search
              size={20}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-[#8a91a3]"
            />

            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setOpenFAQs([]);
              }}
              placeholder="Search questions, answers or topics..."
              className="h-14 w-full rounded-2xl border border-[#e2e8f0] bg-white pl-14 pr-12 text-sm text-[#171b2d] shadow-sm outline-none transition-all placeholder:text-[#9aa2b2] focus:border-[#0054a6] focus:ring-4 focus:ring-[#0054a6]/10 sm:h-16 sm:text-base"
            />

            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-2 text-[#8a91a3] transition-colors hover:bg-[#f1f5f9] hover:text-[#171b2d]"
              >
                <X size={18} />
              </button>
            )}
          </div>

          {/* CATEGORY FILTERS */}
          <div className="mt-7">
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#8a91a3]">
              Browse by topic
            </p>

            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {categories.map((category) => {
                const isActive = activeCategory === category;

                return (
                  <button
                    key={category}
                    onClick={() => {
                      setActiveCategory(category);
                      setOpenFAQs([]);
                    }}
                    className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-medium transition-all sm:text-sm ${
                      isActive
                        ? "border-[#0054a6] bg-[#0054a6] text-white shadow-sm"
                        : "border-[#e2e8f0] bg-white text-[#636b80] hover:border-[#b7cce4] hover:bg-[#f3f8fd] hover:text-[#0054a6]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* RESULTS */}
          <div className="mt-8">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-[#171b2d] sm:text-xl">
                Frequently Asked Questions
              </h2>

              <span className="shrink-0 rounded-full bg-[#eaf3fb] px-3 py-1.5 text-xs font-medium text-[#0054a6]">
                {filteredFAQs.length}{" "}
                {filteredFAQs.length === 1 ? "question" : "questions"}
              </span>
            </div>

            {/* FAQ LIST */}
            <div className="space-y-3">
              {filteredFAQs.map((faq, index) => {
                const isOpen = openFAQs.includes(index);

                return (
                  <motion.div
                    key={`${faq.category}-${faq.question}`}
                    layout
                    className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                      isOpen
                        ? "border-[#b9d2ec] shadow-sm"
                        : "border-[#e6eaf1] hover:border-[#cbd9e8]"
                    }`}
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                    >
                      <span className="flex-1 text-sm font-semibold leading-6 text-[#171b2d] sm:text-base">
                        {faq.question}
                      </span>

                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all ${
                          isOpen
                            ? "bg-[#0054a6] text-white"
                            : "bg-[#f1f5f9] text-[#0054a6]"
                        }`}
                      >
                        {isOpen ? <Minus size={17} /> : <Plus size={17} />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <div className="border-t border-[#eef1f6] px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
                            <p className="text-sm leading-7 text-[#636b80] sm:text-[15px]">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>

            {/* EMPTY STATE */}
            {filteredFAQs.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-[#e6eaf1] bg-white px-6 py-12 text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf3fb] text-[#0054a6]">
                  <Search size={24} />
                </div>

                <h3 className="mt-4 text-lg font-bold text-[#171b2d]">
                  No matching questions found
                </h3>

                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#636b80]">
                  We couldn't find an answer matching your search. Try a
                  different keyword or get in touch with our team.
                </p>

                <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                  <button
                    onClick={clearSearch}
                    className="rounded-xl border border-[#dce3ed] px-5 py-3 text-sm font-medium text-[#636b80] transition-colors hover:bg-[#f8faff]"
                  >
                    Clear Filters
                  </button>

                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0054a6] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#003b75]"
                  >
                    Contact Us
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="container pb-14 sm:pb-20">
        <div className="relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-[#003b75] px-6 py-10 sm:px-10 sm:py-12">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#0054a6] opacity-50 blur-3xl" />
          <div className="absolute -bottom-32 -left-20 h-64 w-64 rounded-full bg-[#176ab2] opacity-30 blur-3xl" />

          <div className="relative flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
            <div className="max-w-xl">
              <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white">
                <MessageCircle size={21} />
              </div>

              <h2 className="text-2xl font-bold text-white sm:text-3xl">
                Still have questions?
              </h2>

              <p className="mt-3 text-sm leading-6 text-blue-100 sm:text-base">
                Our team is here to help you understand your situation
                and explore the next steps.
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-[#003b75] transition-colors hover:bg-[#eaf3fb]"
              >
                Contact Us
                <ArrowRight size={16} />
              </Link>

              <a
                href="https://wa.me/918356055468"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 px-6 py-3.5 text-sm font-semibold !text-white transition-colors hover:bg-white/10"
              >
                <MessageCircle size={17} />
                WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
