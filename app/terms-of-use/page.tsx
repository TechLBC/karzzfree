import Link from "next/link";
import { ArrowLeft, Mail, Phone, ShieldCheck } from "lucide-react";

const sections = [
  {
    title: "Acceptance and Scope",
    paragraphs: [
      `These Terms of Use (“Terms”) govern access to and use of the website operated for KARZZFREE SOLUTIONS (“Company”, “we”, “us” or “our”), including its pages, forms, content and features (“Website”). By accessing or using the Website, you agree to these Terms. If you do not agree, discontinue use of the Website.`,
      `These Terms govern Website use only. Any debt-management, debt-resolution, settlement-support or related service separately engaged by you will also be governed by the applicable Master Client Engagement & Authorisation Agreement, annexures, written scope, fee arrangement and other documents accepted by the parties (“Client Agreement”). For the actual services, authority, fees, payment, termination and client obligations, the applicable signed Client Agreement shall prevail to the extent of any inconsistency.`,
    ],
  },
  {
    title: "About the Company",
    paragraphs: [
      `KARZZFREE SOLUTIONS is a proprietorship concern having its principal place of business at 304, Ghanshyam Enclave Premises Co-Op. Society Ltd., Near Laljipada Police Chowky, New Link Road, Kandivali West, Mumbai – 400067, Maharashtra, India.`,
      `The Company provides debt-management and settlement-support services, which may include reviewing and organising information supplied by clients, creditor communication, negotiation support, facilitating discussions concerning possible settlement, restructuring or repayment arrangements, and related administrative coordination, subject to the relevant written engagement.`,
      `Unless separately agreed in writing and legally permissible, the Company is not a bank, NBFC, lender, credit bureau, debt purchaser or law firm, and does not act as an advocate or represent users before courts, tribunals or statutory authorities.`,
    ],
  },
  {
    title: "Eligibility and Accuracy",
    paragraphs: [
      `You may use the Website only if you are legally capable of entering into a binding agreement under applicable law. If you use the Website on behalf of another person or entity, you represent that you are authorised to do so and to provide the information submitted.`,
      `You must provide information that is accurate, current and not misleading, and promptly correct information that becomes inaccurate or outdated.`,
    ],
  },
  {
    title: "General Information; No Professional Advice",
    paragraphs: [
      `Website content about debt management, settlement support, creditor communications, financial matters and related topics is provided for general informational purposes only. It is not, by itself, financial advice, legal advice, investment advice or a guarantee of a particular result.`,
      `You should consider your individual circumstances and obtain independent professional advice where appropriate before making financial, legal or repayment decisions. You remain responsible for decisions concerning your liabilities and communications with creditors.`,
    ],
  },
  {
    title: "No Guarantee of Settlement or Outcome",
    paragraphs: [
      `The Company may assist with communications and facilitate discussions with creditors within the scope of a written engagement. Decisions concerning settlement, waiver, restructuring, repayment terms, interest, charges, account status and recovery action remain with the relevant creditor or competent authority.`,
      `The Company does not guarantee that a creditor will accept a proposal, reduce or waive any amount, suspend recovery activity, refrain from legal proceedings, improve a credit score, or provide any particular result or timeline. An estimate or indicative discussion is not a promise. A settlement or revised arrangement should be treated as confirmed only when the creditor issues written terms and the client accepts and complies with them.`,
    ],
  },
  {
    title: "No Access to Banking Credentials or Funds",
    paragraphs: [
      `The Company does not require or seek a user’s banking passwords, net-banking credentials, OTPs, UPI PINs, CVVs, debit-card PINs or other authentication credentials. You must not disclose such credentials to the Company or anyone claiming to represent it.`,
      `Unless a separate lawful written arrangement expressly provides otherwise, the Company is not authorised to operate your bank account, withdraw or transfer funds, use your payment instruments, or receive creditor payments on your behalf. Payments towards creditor liabilities should be made directly by you to the relevant creditor through authorised channels.`,
    ],
  },
  {
    title: "User Responsibilities",
    paragraphs: [
      `When using the Website, you agree to:`,
    ],
    bullets: [
      "Use the Website only for lawful purposes and in accordance with these Terms;",
      "Provide true, accurate and complete information in forms and communications;",
      "Not impersonate another person or misrepresent your identity, authority or circumstances;",
      "Not upload or transmit forged, misleading, unlawful, defamatory, infringing or malicious material;",
      "Not attempt to gain unauthorised access to the Website, its systems, data or accounts;",
      "Not interfere with Website operation, security or availability;",
      "Not introduce viruses, malware, harmful code, automated scraping tools or disruptive technologies; and",
      "Respect the rights, privacy and confidentiality of the Company and other persons.",
    ],
  },
  {
    title: "Enquiries and Communications",
    paragraphs: [
      `Submitting an enquiry, contact form or consultation request does not, by itself, create a client relationship or oblige the Company to accept an engagement. The Company may request additional information, decline an enquiry or determine that a requested service falls outside its scope.`,
      `Communications through the Website, email, telephone or messaging platforms may be used for enquiry handling and service administration. Do not submit highly sensitive documents through a public or unsecured channel unless the Company has directed you to an appropriate method.`,
    ],
  },
  {
    title: "Fees, Payments and Refunds",
    paragraphs: [
      `Fees, charges, payment milestones, taxes, expenses and payment conditions for services shall be communicated separately and, where applicable, recorded in the Client Agreement, quotation, invoice or other written document accepted by the client.`,
      `Refunds are governed by the Company’s separately published Refund Policy and the applicable Client Agreement. No refund shall be payable unless expressly agreed in writing by the Company, subject always to rights that cannot lawfully be excluded or restricted.`,
    ],
  },
  {
    title: "Intellectual Property",
    paragraphs: [
      `Unless otherwise stated, the Website and its content, including text, graphics, logos, layouts, design elements, illustrations, documents and downloadable materials, are owned by or lawfully used by the Company and are protected by applicable intellectual property laws.`,
      `You may view and use Website content for personal, non-commercial and informational purposes. You must not reproduce, modify, publish, distribute, commercially exploit or create derivative works from Website content without prior written permission, except where permitted by law.`,
    ],
  },
  {
    title: "Third-Party Links and Services",
    paragraphs: [
      `The Website may contain links to third-party websites, platforms or services. Such third parties operate independently and are responsible for their own content, availability, security, terms and privacy practices. The Company does not control or endorse a third-party website merely because a link is provided. Your use of third-party services is at your discretion and subject to their terms.`,
    ],
  },
  {
    title: "Privacy and Cookies",
    paragraphs: [
      `The collection and processing of personal information through the Website is described in the Company’s Privacy Policy. The use of cookies and similar technologies is described in the Company’s Cookie Policy. Those policies should be read together with these Terms.`,
    ],
  },
  {
    title: "Website Availability and Changes",
    paragraphs: [
      `The Company may modify, suspend, restrict or discontinue any part of the Website, temporarily or permanently, for maintenance, security, operational, legal or business reasons. We do not guarantee uninterrupted, error-free or continuous availability.`,
      `We may update Website content and these Terms from time to time. Updated Terms will be posted with a revised effective or updated date and will apply prospectively, subject to applicable law and any separate agreement.`,
    ],
  },
  {
    title: "Disclaimer of Warranties",
    paragraphs: [
      `To the maximum extent permitted by applicable law, the Website and its content are provided on an “as is” and “as available” basis. The Company does not warrant that the Website will always be available, secure, accurate, complete, current, error-free or compatible with every device or system.`,
      `Nothing in these Terms excludes any warranty, right or remedy that cannot lawfully be excluded.`,
    ],
  },
  {
    title: "Limitation of Liability",
    paragraphs: [
      `To the maximum extent permitted by applicable law, the Company shall not be liable for indirect, incidental, special, punitive or consequential loss, loss of profits, loss of opportunity, loss of data or business interruption arising from or connected with use of, or inability to use, the Website.`,
      `The Company shall not be responsible for independent decisions or acts of banks, NBFCs, creditors, collection agencies, payment providers, internet service providers or other third parties. This does not exclude liability to the extent directly caused by the Company’s breach, wilful misconduct or other conduct for which liability cannot lawfully be excluded or limited.`,
    ],
  },
  {
    title: "Indemnity",
    paragraphs: [
      `To the extent permitted by applicable law, you are responsible for losses, claims, liabilities and reasonable costs arising directly from your material breach of these Terms, unlawful use of the Website, infringement of third-party rights or submission of information that you were not authorised to provide. This clause does not apply to the extent a claim results from the Company’s own unlawful conduct or non-excludable liability.`,
    ],
  },
  {
    title: "Suspension or Restriction",
    paragraphs: [
      `The Company may restrict or suspend access to the Website where reasonably necessary to protect its systems, users, information or legal interests, investigate suspected misuse, comply with law or address a material breach of these Terms.`,
    ],
  },
  {
    title: "Governing Law and Jurisdiction",
    paragraphs: [
      `These Terms shall be governed by the laws of India. Disputes arising out of or relating to Website use shall be subject to competent courts and authorities in accordance with applicable law. Nothing in this clause restricts mandatory consumer, statutory or other rights available to a user.`,
    ],
  },
  {
    title: "Severability and Waiver",
    paragraphs: [
      `If any provision is held invalid or unenforceable, the remaining provisions shall continue to operate to the fullest extent permitted by law. A failure or delay by the Company to enforce a provision shall not constitute a waiver.`,
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      `For questions or concerns regarding these Terms, contact:`,
    ],
    contact: true,
  },
];

export default function TermsOfUsePage() {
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
                Terms of Use
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-7 text-[#636b80] sm:text-lg">
                Please read these Terms carefully before accessing or using the
                KarzzFree website.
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

      {/* CONTENT */}
      <section className="container py-10 sm:py-14">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-[#e6e8f0] bg-white p-5 shadow-sm sm:p-8 lg:p-10">
            <div className="mb-8 rounded-xl border-l-4 border-[#293684] bg-[#f5f7ff] p-5">
              <p className="text-sm leading-6 text-[#4d5873]">
                These Terms govern your use of the KarzzFree website. Separate
                agreements may apply to services that you engage with the Company.
              </p>
            </div>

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

                  <div className="mt-4 space-y-4 text-sm leading-7 text-[#505b72] sm:text-base">
                    {section.paragraphs.map((paragraph, paragraphIndex) => (
                      <p key={paragraphIndex}>{paragraph}</p>
                    ))}

                    {section.bullets && (
                      <ul className="list-disc space-y-2 pl-6">
                        {section.bullets.map((bullet, bulletIndex) => (
                          <li key={bulletIndex}>{bullet}</li>
                        ))}
                      </ul>
                    )}

                    {section.contact && (
                      <div className="mt-5 rounded-xl border border-[#e6e8f0] bg-[#f8faff] p-5">
                        <h3 className="font-bold text-[#171b2d]">
                          KARZZFREE SOLUTIONS
                        </h3>

                        <p className="mt-3">
                          304, Ghanshyam Enclave Premises Co-Op. Society Ltd.,
                          Near Laljipada Police Chowky, New Link Road,
                          Kandivali West, Mumbai – 400067, Maharashtra, India.
                        </p>

                        <div className="mt-4 flex flex-col gap-3">
                          <a
                            href="mailto:info@karzzfree.com"
                            className="inline-flex items-center gap-2 font-medium text-[#293684] hover:underline"
                          >
                            <Mail size={17} />
                            info@karzzfree.com
                          </a>

                          <a
                            href="tel:+918356055468"
                            className="inline-flex items-center gap-2 font-medium text-[#293684] hover:underline"
                          >
                            <Phone size={17} />
                            +91 83560 55468
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </section>
              ))}
            </div>
          </div>

          {/* BOTTOM NAVIGATION */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#e6e8f0] bg-white p-5 sm:flex-row sm:p-6">
            <p className="text-sm text-[#636b80]">
              Have questions about these Terms?
            </p>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full bg-[#293684] px-6 py-3 text-sm font-semibold !text-white transition hover:-translate-y-0.5 hover:bg-[#1d2766]"
            >
              Contact Us
            </Link>
          </div>

          {/* OTHER LEGAL PAGES */}
          <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm">
            <Link
              href="/privacy-policy"
              className="text-[#636b80] transition hover:text-[#293684]"
            >
              Privacy Policy
            </Link>

            <Link
              href="/refund-policy"
              className="text-[#636b80] transition hover:text-[#293684]"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}