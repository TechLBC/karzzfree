import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  Mail,
  Phone,
} from "lucide-react";

type PolicySection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

const sections: PolicySection[] = [
  {
    title: "Introduction",
    paragraphs: [
      `This Refund Policy governs refunds, cancellations and payment-related requests concerning services provided by KARZZFREE SOLUTIONS ("Company", "we", "us" or "our"). It applies to prospective clients, existing clients and persons making payments to the Company in connection with its services.`,
      `The Company provides debt-management, debt-resolution and settlement-support services, including review and organisation of financial information, creditor communication, negotiation support, facilitation of settlement or restructuring discussions and related administrative coordination, as agreed in writing with the client.`,
    ],
  },
  {
    title: "Strict No-Refund Policy",
    paragraphs: [
      `ALL FEES, CHARGES, ADVANCE PAYMENTS, INSTALMENTS, SERVICE FEES AND OTHER AMOUNTS PAID TO KARZZFREE SOLUTIONS ARE NON-REFUNDABLE, EXCEPT WHERE THE COMPANY EXPRESSLY AGREES OTHERWISE IN WRITING.`,
      `No refund, reimbursement, reversal or repayment of any amount paid to the Company shall be due or payable, whether in whole or in part, unless the Company expressly agrees to such refund in writing.`,
      `Any exception shall be valid only if specifically recorded in a written document issued or expressly accepted by the Company and signed or otherwise formally approved by an authorised representative of the Company. Verbal assurances, informal discussions, expectations or communications by persons without authority shall not constitute approval of a refund.`,
      `This Policy is subject to mandatory rights or remedies that cannot lawfully be excluded, restricted or waived under applicable law. Nothing in this Policy is intended to exclude such non-excludable rights.`,
    ],
  },
  {
    title: "No Refund Due to Outcome or Creditor Decisions",
    paragraphs: [
      `The Company provides assistance, coordination and settlement-support services on the basis of the agreed scope and reasonable efforts. The Company does not guarantee that any bank, NBFC, creditor, financial institution or collection agency will accept a settlement proposal, waive any amount, reduce outstanding dues, restructure a facility, suspend recovery action or provide any particular result or timeline.`,
      `A refusal, delay, counter-proposal, change of creditor policy, continuation of recovery activity, initiation of legal proceedings or other decision made independently by a creditor shall not, by itself, entitle the client to a refund.`,
      `The fact that a desired settlement, waiver, reduction, restructuring or other outcome has not been achieved does not automatically create a right to a refund of fees paid to the Company.`,
    ],
  },
  {
    title: "No Refund for Change of Mind or Client Circumstances",
    paragraphs: [
      `Subject to applicable law and any specific written agreement, no refund shall be payable merely because:`,
    ],
    bullets: [
      `The client changes their mind after engaging the Company;`,
      `The client no longer wishes to continue with the services;`,
      `The client independently communicates or negotiates with a creditor;`,
      `The client obtains assistance from another service provider;`,
      `The client's financial circumstances, priorities or repayment capacity change;`,
      `The client does not agree with a creditor's proposal or available options;`,
      `The client fails to provide instructions, documents, approvals or cooperation;`,
      `The client becomes unavailable or unresponsive; or`,
      `The engagement is suspended or terminated in accordance with the applicable Client Agreement.`,
    ],
  },
  {
    title: "Client Non-Cooperation or Failure to Provide Information",
    paragraphs: [
      `The services may depend upon the client providing accurate information, relevant documents, timely instructions, approvals and reasonable cooperation. If the client fails to cooperate, delays the process, provides incomplete or inaccurate information, or does not respond to reasonable requests, the Company may be unable to progress the engagement.`,
      `Where the applicable Client Agreement permits suspension or termination due to non-cooperation, the Company may exercise those rights in accordance with that agreement. Such suspension or termination shall not, by itself, create an entitlement to a refund, subject to applicable law and any express written refund agreement.`,
    ],
  },
  {
    title: "Cancellation and Termination",
    paragraphs: [
      `A client may request cancellation or termination in accordance with the applicable Client Agreement. A cancellation request should be submitted in writing to the Company using the official contact details communicated to the client.`,
      `Termination of an engagement does not automatically result in a refund. The treatment of fees, amounts already paid, work undertaken, expenses and outstanding obligations shall be governed by the applicable Client Agreement and any separate written fee arrangement.`,
      `Where the Company agrees to a refund as an exception, the amount, conditions, method and expected processing period shall be recorded in writing. No refund shall be presumed merely because an engagement has been cancelled or terminated.`,
    ],
  },
  {
    title: "Fees, Milestones and Services Undertaken",
    paragraphs: [
      `The fees payable to the Company, including any advance, instalment, milestone-based payment, service charge or other amount, shall be as specified in the applicable quotation, invoice, Client Agreement or other written fee arrangement.`,
      `The client acknowledges that the Company may allocate personnel, review documents, undertake account analysis, communicate with creditors, prepare proposals, coordinate information and perform other activities from the commencement of the engagement. Payment obligations and the treatment of fees upon completion, early closure, suspension or termination shall be determined by the applicable written fee arrangement and Client Agreement.`,
      `This Refund Policy does not independently create, modify or replace any payment milestone or early-closure obligation agreed in a signed Client Agreement or other accepted written document.`,
    ],
  },
  {
    title: "Duplicate or Erroneous Payments",
    paragraphs: [
      `If a client believes that a payment has been made twice or that an amount has been transferred to the Company in error, the client should notify the Company promptly and provide the relevant transaction references and supporting proof.`,
      `The Company may review the transaction and verify the payment records. Any correction, reversal or repayment in such circumstances shall be subject to verification, the payment channel's procedures, applicable law and the Company's written confirmation. This section does not create an automatic refund entitlement.`,
    ],
  },
  {
    title: "Payment Disputes and Chargebacks",
    paragraphs: [
      `Clients are requested to contact the Company in writing before raising a payment dispute with a payment provider, where reasonably practicable. The Company may provide relevant invoices, payment records, engagement documents and service records to the payment provider or other competent authority in response to a disputed transaction, subject to applicable law.`,
      `Nothing in this Policy restricts a client from exercising rights available under applicable law or the rules of the relevant payment provider.`,
    ],
  },
  {
    title: "How to Submit a Refund or Payment-Related Request",
    paragraphs: [
      `Any request relating to a refund, duplicate payment, payment error or transaction discrepancy must be submitted in writing and should include:`,
    ],
    bullets: [
      `Client's full name and registered contact details;`,
      `Client or engagement reference, if available;`,
      `Payment date and amount;`,
      `Transaction reference or payment receipt;`,
      `Reason for the request; and`,
      `Supporting documents relevant to the request.`,
      `The Company may seek further information to verify the request. Submission or acknowledgement of a request does not mean that a refund has been approved.`,
    ],
  },
  {
    title: "Refund Approval and Processing",
    paragraphs: [
      `Where, as an exception, the Company expressly agrees in writing to provide a refund, the written approval shall specify the approved amount and any applicable conditions. The refund, if approved, shall ordinarily be made through the original payment method or another method agreed in writing, subject to payment-channel requirements.`,
      `The time required for funds to reflect in the client's account may depend on the bank, payment gateway or payment service provider. The Company shall not be responsible for delays caused solely by such third parties, subject to applicable law.`,
      `No employee, representative, consultant or third party is authorised to promise or confirm a refund on behalf of the Company unless that person has express authority and the approval is recorded in writing.`,
    ],
  },
  {
    title: "No Waiver of Statutory Rights",
    paragraphs: [
      `Nothing in this Policy shall be interpreted as excluding, restricting or waiving any right, remedy or protection that cannot lawfully be excluded, restricted or waived under applicable Indian law. Where a mandatory legal requirement conflicts with this Policy, the mandatory legal requirement shall prevail to the extent of the conflict.`,
    ],
  },
  {
    title: "Relationship with Client Agreement",
    paragraphs: [
      `This Policy must be read together with the Master Client Engagement & Authorisation Agreement, the applicable quotation, invoice, fee schedule and any written amendment or special arrangement accepted by the Company.`,
      `If there is an inconsistency between this Policy and a specific written refund arrangement expressly agreed by the Company and the client, that specific written arrangement shall prevail only to the extent of the express exception. In all other cases, this No-Refund Policy shall apply, subject to applicable law.`,
    ],
  },
  {
    title: "Changes to this Refund Policy",
    paragraphs: [
      `The Company may update this Refund Policy to reflect changes in its services, payment processes, business practices or applicable law. The updated Policy shall be published on the Website with the revised effective or updated date. Changes shall not retrospectively remove rights that have already accrued under applicable law or an express written agreement.`,
    ],
  },
  {
    title: "Governing Law",
    paragraphs: [
      `This Refund Policy shall be governed by and interpreted in accordance with the laws of India. Any dispute shall be subject to the jurisdiction of competent courts and authorities in accordance with applicable law.`,
    ],
  },
  {
    title: "Contact Details and Grievance Redressal",
    paragraphs: [
      `For questions or requests relating to this Refund Policy, contact KARZZFREE SOLUTIONS using the details below:`,
      `304, Ghanshyam Enclave Premises Co-Op. Society Ltd., Near Laljipada Police Chowky, New Link Road, Kandivali West, Mumbai – 400067, Maharashtra, India.`,
      `Email: info@karzzfree.com`,
      `Telephone: +91 83560 55468`,
      `Please include relevant payment and engagement details so that the Company can identify and review your request.`,
    ],
  },
  {
    title: "Final Declaration",
    paragraphs: [
      `KARZZFREE SOLUTIONS follows a strict No-Refund Policy. No amount paid to the Company shall be refundable unless the Company expressly agrees to the refund in writing, subject always to mandatory rights and remedies under applicable law.`,
      `By proceeding with an engagement and making payment, the client should review the applicable Client Agreement, quotation, invoice and this Refund Policy carefully before making payment.`,
      `© KARZZFREE SOLUTIONS. All Rights Reserved.`,
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <main className="min-h-screen bg-[#f7f9fc]">
      {/* HERO */}
      <section className="border-b border-[#e6e8f0] bg-white">
        <div className="container py-12 sm:py-16">
          <Link
            href="/"
            className="mb-7 inline-flex items-center gap-2 text-sm font-medium text-[#293684] transition hover:gap-3"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <div className="flex items-start gap-4">
            <div className="hidden rounded-2xl bg-[#edf1ff] p-3 text-[#293684] sm:block">
              <ShieldCheck size={28} />
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#293684]">
                Legal Information
              </p>

              <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#171b2d] sm:text-4xl lg:text-5xl">
                Refund Policy
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-7 text-[#636b80] sm:text-lg">
                Please carefully review our refund, cancellation and
                payment-related terms before engaging our services or making a
                payment.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-full border border-[#e6e8f0] bg-[#f7f9fc] px-4 py-2 text-sm text-[#636b80]">
                  Effective: 25 November 2026
                </span>

                <span className="rounded-full border border-[#e6e8f0] bg-[#f7f9fc] px-4 py-2 text-sm text-[#636b80]">
                  Last Updated: 25 November 2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* POLICY CONTENT */}
      <section className="container py-10 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-[#e6e8f0] bg-white p-5 shadow-sm sm:p-8 lg:p-10">
            {/* NO REFUND NOTICE */}
            <div className="mb-8 rounded-xl border border-[#d9e1ff] bg-[#f5f7ff] p-5 sm:p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  size={22}
                  className="mt-0.5 shrink-0 text-[#293684]"
                />

                <div>
                  <h2 className="font-bold text-[#293684]">
                    Strict No-Refund Policy
                  </h2>

                  <p className="mt-2 text-sm leading-6 text-[#4d5873]">
                    All fees, charges, advance payments, instalments, service
                    fees and other amounts paid to KarzzFree are non-refundable,
                    except where the Company expressly agrees otherwise in
                    writing, subject to mandatory rights under applicable law.
                  </p>
                </div>
              </div>
            </div>

            {/* POLICY SECTIONS */}
            <div className="space-y-10">
              {sections.map((section, index) => (
                <section
                  key={section.title}
                  id={`section-${index + 1}`}
                  className="scroll-mt-28"
                >
                  <h2 className="text-xl font-bold text-[#293684] sm:text-2xl">
                    {index + 1}. {section.title}
                  </h2>

                  {section.paragraphs && (
                    <div className="mt-4 space-y-4 text-sm leading-7 text-[#505b72] sm:text-base">
                      {section.paragraphs.map((paragraph, paragraphIndex) => (
                        <p
                          key={paragraphIndex}
                          className={
                            index === 1 && paragraphIndex === 0
                              ? "font-bold text-[#293684]"
                              : ""
                          }
                        >
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  )}

                  {section.bullets && (
                    <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-7 text-[#505b72] sm:text-base">
                      {section.bullets.map((bullet, bulletIndex) => (
                        <li key={bulletIndex}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </div>

          {/* CONTACT CTA */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#e6e8f0] bg-white p-5 sm:flex-row sm:p-6">
            <div>
              <h3 className="font-bold text-[#171b2d]">
                Have a payment-related question?
              </h3>

              <p className="mt-1 text-sm text-[#636b80]">
                Contact our team for questions regarding payments or this policy.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#293684] px-6 py-3 text-sm font-semibold !text-white transition hover:-translate-y-0.5 hover:bg-[#1d2766]"
            >
              Contact Us
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* OTHER LEGAL PAGES */}
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
            <Link
              href="/terms-of-use"
              className="text-[#636b80] transition hover:text-[#293684]"
            >
              Terms of Use
            </Link>

            <Link
              href="/privacy-policy"
              className="text-[#636b80] transition hover:text-[#293684]"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}