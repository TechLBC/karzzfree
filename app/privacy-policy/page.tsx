import Link from "next/link";
import { ArrowLeft, Mail, Phone, ShieldCheck } from "lucide-react";

type Subsection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

type PolicySection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  subsections?: Subsection[];
  contact?: boolean;
};

const sections: PolicySection[] = [
  {
    title: "Introduction",
    paragraphs: [
      `KARZZFREE SOLUTIONS ("Company", "we", "us" or "our") is committed to protecting the privacy, confidentiality and security of personal information entrusted to us by individuals who visit our website, make enquiries, seek consultations, engage our services or otherwise interact with us.`,
      `This Privacy Policy explains how we collect, receive, access, use, process, store, disclose, retain and protect personal information in connection with our website, business operations and professional services.`,
      `KARZZFREE SOLUTIONS provides debt-management, debt-resolution and settlement-support services, including assistance with the review and organisation of financial information, creditor communication, negotiation support, restructuring and repayment discussions, settlement facilitation, administrative coordination and related assistance, as agreed with the client.`,
      `In providing these services, we may receive information of a personal, financial, contractual and documentary nature. We recognise that such information is private and requires appropriate care, confidentiality and protection.`,
      `This Privacy Policy is intended to explain our data-handling practices transparently and establish the principles governing the collection and processing of personal information.`,
      `By accessing our website, submitting an enquiry, communicating with us or voluntarily providing personal information, you acknowledge that you have had an opportunity to read this Privacy Policy. Where consent is required under applicable law, we will obtain such consent through an appropriate notice or affirmative action. Merely visiting the website shall not, by itself, be treated as consent to processing for purposes for which consent is legally required.`,
    ],
  },
  {
    title: "About the Company",
    paragraphs: [
      `Name: KARZZFREE SOLUTIONS`,
      `Business Constitution: Proprietorship Concern`,
      `Principal Place of Business: 304, Ghanshyam Enclave Premises Co-Op. Society Ltd., Near Laljipada Police Chowky, New Link Road, Kandivali West, Mumbai – 400067, Maharashtra, India.`,
      `KARZZFREE SOLUTIONS is an independent service provider offering debt-management and settlement-support services.`,
      `The Company is not a bank, non-banking financial company (NBFC), lending institution, credit bureau, debt purchaser or financial institution. Unless separately agreed in writing and legally permissible, the Company does not act as a law firm or as an advocate representing clients before courts, tribunals, statutory authorities or other legal forums.`,
    ],
  },
  {
    title: "Scope and Applicability",
    paragraphs: [
      `This Privacy Policy applies to personal information collected or processed in connection with visitors accessing or browsing our website; individuals submitting enquiry forms, consultation requests or contact forms; prospective clients communicating with us through telephone, email, WhatsApp or other communication channels; existing clients engaging our debt-management, settlement-support or related services; individuals providing information or documents in connection with a client's engagement, including co-borrowers, guarantors, authorised representatives or other relevant persons, where applicable; individuals communicating with the Company in relation to complaints, feedback, service requests or other business matters; and other persons whose information is lawfully received by the Company in connection with its business operations.`,
      `This Policy applies to information collected through electronic and digital means, including our website, online forms, electronic correspondence and digital document-sharing channels, as well as information provided through physical documents or other lawful communication methods.`,
      `Where the Company processes information on behalf of another person or entity under a separate written arrangement, the relevant contractual terms and applicable law shall also govern such processing.`,
    ],
  },
  {
    title: "Personal Information That We May Collect",
    paragraphs: [
      `Depending upon the nature of your interaction with the Company and the services requested, we may collect or receive the following categories of information.`,
    ],
    subsections: [
      {
        title: "4.1 Identity and Personal Identification Information",
        bullets: [
          "Full name and, where applicable, business or trade name;",
          "Date of birth, where reasonably required;",
          "Residential or business address;",
          "PAN details, where applicable and reasonably necessary;",
          "Aadhaar-related information or other government-issued identification details, only where lawfully required and through an appropriate channel;",
          "Identity verification documents;",
          "Signature, authorisation letters and electronically executed documents; and",
          "Other identification particulars reasonably necessary for verification and service delivery.",
        ],
      },
      {
        title: "4.2 Contact Information",
        bullets: [
          "Mobile and telephone numbers;",
          "Email addresses;",
          "Residential and correspondence addresses;",
          "Preferred language and communication preferences; and",
          "Contact particulars of authorised representatives, where relevant.",
        ],
      },
      {
        title: "4.3 Financial and Debt-Related Information",
        bullets: [
          "Details of outstanding loans and credit-card liabilities;",
          "Names of banks, NBFCs, financial institutions and other creditors;",
          "Loan account or credit-card account references, preferably limited to information necessary for identification;",
          "Outstanding principal, interest, penalties and other charges, where available;",
          "Repayment history and payment-related information;",
          "Statements of accounts and repayment schedules;",
          "Details of defaults, overdue payments and recovery communications;",
          "Information concerning financial hardship and repayment difficulties;",
          "Income details, employment information and business earnings, where voluntarily provided and relevant;",
          "Assets, liabilities and other financial commitments, where relevant to assessing a proposed repayment or settlement arrangement;",
          "Credit reports or credit-related records voluntarily supplied by the client; and",
          "Information concerning proposed settlements, restructuring or repayment arrangements.",
        ],
      },
      {
        title: "4.4 Financial and Supporting Documents",
        bullets: [
          "Bank statements;",
          "Loan and credit-card statements;",
          "Credit reports;",
          "Salary slips and income-related documents;",
          "Income tax or business-related records, where relevant;",
          "Loan agreements and sanction letters;",
          "Demand notices and recovery correspondence;",
          "Legal notices, summons and other legal communications;",
          "Payment receipts and transaction confirmations;",
          "Settlement proposals and creditor correspondence; and",
          "Other documents voluntarily supplied or reasonably requested for the engagement.",
        ],
      },
      {
        title: "4.5 Communication and Interaction Information",
        bullets: [
          "Emails and written correspondence;",
          "WhatsApp and other business communication records;",
          "Telephone call logs and communication histories;",
          "Enquiry and consultation records;",
          "Instructions, acknowledgements and approvals;",
          "Service updates and follow-up records;",
          "Complaints, feedback and grievance records; and",
          "Records of documents or information exchanged with the client or relevant third parties.",
        ],
        paragraphs: [
          `Telephone calls may be recorded only where such recording is implemented, appropriate notice has been provided and applicable legal requirements are satisfied.`,
        ],
      },
      {
        title: "4.6 Website and Technical Information",
        bullets: [
          "Internet Protocol (IP) address;",
          "Browser type and version;",
          "Device and operating system information;",
          "Date and time of access;",
          "Pages visited and approximate duration of visits;",
          "Referring website or source;",
          "Website interaction and diagnostic information; and",
          "Cookie identifiers and similar technical information.",
        ],
        paragraphs: [
          `When you visit our website, certain technical information may be collected automatically, depending upon the website configuration and tools deployed.`,
        ],
      },
      {
        title: "4.7 Payment and Transaction Information",
        bullets: [
          "Payment amount;",
          "Payment date and transaction reference;",
          "Payment status;",
          "Invoice and receipt details; and",
          "Relevant billing particulars.",
        ],
        paragraphs: [
          `Where an external payment gateway is used, payment credentials such as card details, CVV, UPI PIN or banking authentication information are handled by the applicable payment service provider and not collected by the Company unless expressly and lawfully required through a secure payment arrangement.`,
        ],
      },
    ],
  },
  {
    title: "How We Collect Information",
    paragraphs: [
      `We may collect personal information through the following methods:`,
    ],
    bullets: [
      "Directly from you when you contact us, submit an enquiry, request a consultation or engage our services;",
      "Through online enquiry forms, website forms and other digital interfaces;",
      "Through telephone calls, emails, WhatsApp and other communication channels;",
      "Through documents, statements, records and information voluntarily supplied by you;",
      "Through client-authorised communication with banks, NBFCs, creditors, financial institutions and their authorised representatives;",
      "Through authorised representatives or other persons acting on your instructions or with appropriate authority;",
      "Through service providers and business partners assisting us in delivering our services, where lawfully permitted; and",
      "Through website cookies, analytics and technical tools, where enabled and appropriately disclosed.",
    ],
    subsections: [
      {
        title: "Information Relating to Other Individuals",
        paragraphs: [
          `Where information relating to another individual is provided to us, the person providing such information must have the legal authority or other lawful basis to provide it. We may request supporting authorisation where reasonably necessary.`,
        ],
      },
    ],
  },
  {
    title: "Purposes for Which We Use Personal Information",
    paragraphs: [
      `We process personal information only for purposes connected with our legitimate business operations, the services requested, applicable legal requirements or other lawful purposes.`,
    ],
    subsections: [
      {
        title: "6.1 Website Enquiries and Consultations",
        bullets: [
          "Responding to enquiries and consultation requests;",
          "Understanding the nature of the financial difficulty or service requirement;",
          "Contacting prospective clients;",
          "Providing preliminary information about available services; and",
          "Determining whether the requested assistance falls within our service scope.",
        ],
      },
      {
        title: "6.2 Client Onboarding and Verification",
        bullets: [
          "Establishing the identity and contact particulars of clients;",
          "Understanding the accounts and liabilities disclosed by clients;",
          "Verifying documents and authorisations;",
          "Preparing engagement documentation and client records; and",
          "Maintaining appropriate onboarding and service records.",
        ],
      },
      {
        title: "6.3 Debt Management and Settlement Support",
        bullets: [
          "Reviewing and organising financial and account-related documents;",
          "Understanding the client's disclosed financial circumstances;",
          "Assessing outstanding credit facilities and liabilities;",
          "Identifying relevant creditors and accounts;",
          "Facilitating creditor communication;",
          "Conveying client-authorised requests and proposals;",
          "Facilitating discussions regarding settlement, restructuring or repayment arrangements;",
          "Receiving and communicating creditor responses;",
          "Coordinating the exchange of relevant documents; and",
          "Providing service-related updates and administrative assistance.",
        ],
      },
      {
        title: "6.4 Client Communication and Service Administration",
        bullets: [
          "Responding to client instructions and requests;",
          "Seeking clarifications and additional documentation;",
          "Providing status updates;",
          "Maintaining communication records;",
          "Sending invoices, receipts, acknowledgements and engagement-related correspondence; and",
          "Managing service complaints and disputes.",
        ],
      },
      {
        title: "6.5 Legal, Regulatory and Compliance Purposes",
        bullets: [
          "Complying with applicable laws, regulations and lawful directions;",
          "Responding to court orders, statutory notices and lawful government requests;",
          "Maintaining business, accounting, tax and transaction records;",
          "Establishing, exercising or defending legal rights and claims; and",
          "Preventing fraud, impersonation, misuse of documents and unlawful activities.",
        ],
      },
      {
        title: "6.6 Website Administration and Security",
        bullets: [
          "Maintaining website functionality;",
          "Detecting technical errors and security incidents;",
          "Preventing unauthorised access;",
          "Monitoring website performance;",
          "Improving website usability; and",
          "Maintaining technical and access records where appropriate.",
        ],
      },
      {
        title: "6.7 Business Communication",
        paragraphs: [
          `Where permitted by law and subject to applicable preferences and consent requirements, we may communicate information about our services, service updates and relevant business announcements.`,
          `You may request that promotional communications cease at any time. Essential communications relating to an existing engagement, legal obligations, security matters or service administration may continue where necessary.`,
        ],
      },
    ],
  },
  {
    title: "Basis for Processing and Consent",
    paragraphs: [
      `We process personal information in accordance with applicable Indian law. Depending upon the circumstances, processing may be based on consent obtained from the individual concerned; information voluntarily provided for a specific enquiry or service request, to the extent permitted under applicable law; performance of an engagement or steps requested by the individual before entering into an engagement, where legally permissible; compliance with applicable legal obligations; establishment, exercise or defence of legal claims, where permitted; and other lawful grounds recognised under applicable legislation.`,
      `Where consent is required, we will endeavour to ensure that it is obtained through a clear, affirmative and informed action, with the relevant purpose explained.`,
      `Consent for a purpose that is not necessary for providing the requested service, such as optional promotional communication, shall be obtained separately wherever required by law.`,
      `You may withdraw consent through a communication channel made available by the Company. Withdrawal shall not retrospectively invalidate processing lawfully undertaken before such withdrawal. It may, however, affect our ability to continue providing services that depend upon the relevant information.`,
      `Where information must be retained or processed under an applicable legal obligation or for another lawful purpose, withdrawal of consent shall not prevent such processing to the extent permitted by law.`,
    ],
  },
  {
    title: "Disclosure and Sharing of Personal Information",
    paragraphs: [
      `KARZZFREE SOLUTIONS treats client information as confidential and does not sell, rent or commercially trade personal or financial information. However, certain disclosures may be necessary for providing the requested services, fulfilling legal obligations or protecting legitimate rights.`,
    ],
    subsections: [
      {
        title: "8.1 Banks, NBFCs and Creditors",
        paragraphs: [
          `Where a client has provided appropriate authority, we may share relevant information and documents with banks, non-banking financial companies, credit-card issuers, financial institutions, loan providers, creditors, collection or recovery agencies authorised by the relevant creditor, and their authorised representatives.`,
          `Such disclosures shall be limited to information reasonably necessary for communicating with the relevant creditor, verifying account particulars, presenting client-authorised proposals and facilitating settlement or restructuring discussions.`,
        ],
      },
      {
        title: "8.2 Professional Advisers",
        paragraphs: [
          `We may share relevant information with professional advisers, including advocates, legal consultants, accountants, auditors and other professional service providers, where reasonably necessary for the engagement, compliance, dispute resolution or protection of legal rights.`,
        ],
      },
      {
        title: "8.3 Service Providers and Technology Partners",
        paragraphs: [
          `We may engage third-party service providers for functions such as website hosting and maintenance, cloud storage and document management, email and business communication, messaging and customer support, electronic signatures and document execution, payment processing, IT support and cybersecurity, and business administration and accounting.`,
          `Such service providers may access or process information only to the extent necessary for the services they provide, subject to appropriate contractual, confidentiality and security obligations.`,
        ],
      },
      {
        title: "8.4 Governmental and Regulatory Authorities",
        paragraphs: [
          `Information may be disclosed to courts, tribunals, law enforcement agencies, regulatory bodies, government departments or other competent authorities where required by law, a lawful order or a valid legal process.`,
        ],
      },
      {
        title: "8.5 Protection of Rights and Prevention of Misuse",
        paragraphs: [
          `We may disclose relevant information where reasonably necessary to investigate suspected fraud, unauthorised activity, impersonation, unlawful conduct, security incidents or violations of applicable law, or to protect the rights and interests of the Company, its clients or other persons.`,
        ],
      },
      {
        title: "8.6 Business Reorganisation",
        paragraphs: [
          `In the event of a lawful restructuring, business transfer, succession or reorganisation, relevant information may be transferred to the extent necessary and legally permissible, subject to appropriate confidentiality and data-protection safeguards.`,
          `We do not authorise third parties receiving information from us to use it for unrelated purposes merely because such information has been disclosed to them.`,
        ],
      },
    ],
  },
  {
    title: "Confidentiality of Financial and Debt-Related Information",
    paragraphs: [
      `We recognise that information relating to loans, credit cards, financial hardship, defaults, recovery communications and settlement discussions is particularly private. Accordingly:`,
    ],
    bullets: [
      "Client financial information shall be used only for the purposes for which it has been lawfully obtained or for other permitted purposes;",
      "Account-related information shall be shared with creditors or their authorised representatives only where appropriate authority or another lawful basis exists;",
      "Client documents shall not be publicly disclosed or made available to unrelated third parties;",
      "Internal access to client records shall be restricted according to business requirements and authorised responsibilities;",
      "We shall take reasonable measures to prevent unauthorised disclosure, alteration, misuse or loss of client information; and",
      "Confidentiality obligations shall continue to apply after completion or termination of an engagement, subject to lawful disclosure and retention requirements.",
    ],
    subsections: [
      {
        title: "Legal Disclosure",
        paragraphs: [
          `Nothing in this Policy shall prevent disclosure required by applicable law or a competent authority.`,
        ],
      },
    ],
  },
  {
    title: "Banking Credentials, Passwords and Payment Security",
    paragraphs: [
      `KARZZFREE SOLUTIONS does not require or seek access to a client's net-banking credentials, banking passwords, OTPs, UPI PINs, debit-card PINs, CVVs or other authentication credentials for providing its debt-management and settlement-support services.`,
      `Clients are advised not to disclose such credentials to the Company or to any person claiming to represent the Company.`,
      `The Company is not authorised under its standard client engagement arrangement to operate a client's bank account, independently withdraw or transfer funds, or use the client's payment instruments.`,
      `Payments towards creditor liabilities are to be made directly by the client to the relevant creditor through authorised payment channels, unless a separate lawful written arrangement expressly provides otherwise.`,
      `Any communication requesting banking credentials, OTPs or payments into an unauthorised personal account should be treated with caution and promptly reported to the Company.`,
    ],
  },
{
  title: "Cookies and Website Tracking Technologies",
  paragraphs: [
    `Our website may use cookies and similar technologies to improve functionality, maintain security, understand website usage and enhance the user experience.`,
  ],
  subsections: [
    {
      title: "11.1 Essential Cookies",
      paragraphs: [
        `These may be used to support website functionality, security, session management and other necessary technical operations.`,
      ],
    },
    {
      title: "11.2 Analytics Cookies",
      paragraphs: [
        `Where enabled, analytics technologies may help us understand website traffic, visitor interactions, popular pages and website performance.`,
      ],
    },
    {
      title: "11.3 Preference Cookies",
      paragraphs: [
        `These may help remember user preferences, such as language or other website settings.`,
      ],
    },
    {
      title: "11.4 Third-Party Technologies",
      paragraphs: [
        `Certain third-party services integrated into our website may deploy their own cookies or similar technologies, subject to their respective privacy practices and applicable law.`,
      ],
    },
    {
      title: "Cookie Management",
      paragraphs: [
        `You may manage cookies through your browser settings and, where implemented, the cookie preference mechanism provided on our website. Disabling certain cookies may affect some website features or functionality.`,
        `We shall obtain consent for non-essential cookies and similar technologies wherever required by applicable law.`,
      ],
    },
  ],
},
  {
    title: "Data Storage and Retention",
    paragraphs: [
      `We retain personal information only for as long as reasonably necessary for the purposes for which it was collected or otherwise lawfully processed.`,
      `The applicable retention period may depend upon whether an enquiry or client engagement remains active; the nature and complexity of the services provided; the duration of ongoing creditor communications or settlement discussions; the need to maintain engagement records, authorisations, invoices and payment records; applicable accounting, tax, regulatory and other legal retention requirements; pending complaints, disputes, investigations or legal proceedings; and the establishment, exercise or defence of legal rights.`,
      `Upon completion of the relevant purpose, and subject to applicable legal retention requirements, information may be securely deleted, destroyed or anonymised.`,
      `Certain records may need to be retained even after the termination of a client engagement to comply with applicable law, establish the history of the engagement, resolve disputes or protect legal rights.`,
      `We do not intend to retain personal information indefinitely without a lawful and reasonable purpose.`,
    ],
  },
  {
    title: "Data Security and Safeguards",
    paragraphs: [
      `We take reasonable technical, organisational and administrative measures designed to protect personal information against unauthorised access, misuse, disclosure, alteration, destruction or loss.`,
      `Depending upon the nature of the information and the systems used, safeguards may include:`,
    ],
    bullets: [
      "Restricted access to client records;",
      "Password-protected systems and access controls;",
      "Secure electronic document storage and transmission practices;",
      "Confidentiality obligations for employees, representatives and service providers;",
      "Reasonable measures for maintaining the integrity and availability of information;",
      "Monitoring and review of access to information, where appropriate;",
      "Secure disposal of documents and records when no longer required; and",
      "Appropriate procedures for identifying and responding to suspected data-security incidents.",
    ],
    subsections: [
      {
        title: "Security Limitations",
        paragraphs: [
          `No method of electronic transmission or storage can be guaranteed to be completely secure. Accordingly, while we take reasonable precautions, we cannot guarantee absolute security against every possible cyber threat, technical failure or unauthorised activity.`,
        ],
      },
    ],
  },
  {
    title: "Personal Data Breaches and Security Incidents",
    paragraphs: [
      `In the event of a suspected or confirmed incident involving unauthorised access, disclosure, alteration, destruction or loss of personal information, the Company shall take reasonable steps to identify and assess the nature and extent of the incident; contain or mitigate the incident; take appropriate corrective and preventive measures; assess the potential impact upon affected individuals; maintain relevant incident records; and provide notifications to affected individuals and competent authorities where required under applicable law.`,
      `Any such notification shall be made in the manner and within the timelines prescribed by applicable law.`,
    ],
  },
  {
    title: "Cross-Border Processing and Transfer",
    paragraphs: [
      `Our services are primarily intended for clients and transactions within India.`,
      `However, certain technology, hosting, communication, cloud storage or other service providers may process or store information through infrastructure located outside India.`,
      `Where personal information is transferred or processed outside India, such activity shall be undertaken only to the extent permitted under applicable Indian law and subject to any applicable governmental restrictions or prescribed safeguards.`,
      `We shall take reasonable steps to ensure that relevant service providers are subject to appropriate contractual and confidentiality obligations.`,
    ],
  },
  {
    title: "Third-Party Websites and Services",
    paragraphs: [
      `Our website may contain links to third-party websites, platforms or services for information or convenience.`,
      `Such third-party websites operate independently and are governed by their own privacy policies, terms of use and data-handling practices.`,
      `KARZZFREE SOLUTIONS does not control the privacy practices, security arrangements or content of independent third-party websites.`,
      `Users are encouraged to review the privacy policies of such third-party websites before providing personal information or using their services.`,
    ],
  },
  {
    title: "Rights of Individuals",
    paragraphs: [
      `Subject to the applicability and commencement of relevant legal provisions, and any conditions or limitations under applicable law, individuals may have rights in relation to their personal information, including:`,
    ],
    subsections: [
      {
        title: "17.1 Right to Information",
        paragraphs: [
          `To seek information about personal data processed by the Company and the purposes for which such information is used, where such right is available under applicable law.`,
        ],
      },
      {
        title: "17.2 Right to Correction",
        paragraphs: [
          `To request correction of inaccurate or misleading personal information.`,
        ],
      },
      {
        title: "17.3 Right to Completion or Updating",
        paragraphs: [
          `To request completion or updating of incomplete personal information, where applicable.`,
        ],
      },
      {
        title: "17.4 Right to Erasure",
        paragraphs: [
          `To request deletion or erasure of personal information, subject to legal, contractual and legitimate retention requirements.`,
        ],
      },
      {
        title: "17.5 Right to Withdraw Consent",
        paragraphs: [
          `To withdraw consent previously provided for processing, through an appropriate communication channel made available by the Company, subject to applicable law.`,
        ],
      },
      {
        title: "17.6 Right to Grievance Redressal",
        paragraphs: [
          `To raise concerns or complaints relating to the collection, use, disclosure, storage or protection of personal information.`,
        ],
      },
      {
        title: "17.7 Right to Nominate",
        paragraphs: [
          `To nominate another individual to exercise applicable rights in the event of death or incapacity, where such right is available under applicable law.`,
        ],
      },
      {
        title: "17.8 Right to Seek Applicable Remedies",
        paragraphs: [
          `To approach the competent authority or forum in accordance with applicable law where a grievance remains unresolved.`,
        ],
      },
    ],
  },
  {
    title: "How to Exercise Your Rights or Withdraw Consent",
    paragraphs: [
      `An individual wishing to exercise an applicable privacy right, withdraw consent, request correction or deletion, or raise a data-related concern may contact the Company through the details provided in the Grievance Redressal section below.`,
      `The request should, where reasonably possible, include the full name; registered mobile number or email address; nature of the request; relevant client or enquiry reference, if available; and supporting information reasonably necessary to verify the request.`,
      `The Company may seek additional information where necessary to verify the identity and authority of the person making the request.`,
      `We shall endeavour to acknowledge and address such requests within the time prescribed under applicable law or, where no specific period applies, within a reasonable period.`,
      `A request for erasure or withdrawal of consent shall not require the Company to delete information that must lawfully be retained for statutory compliance, pending legal proceedings, dispute resolution or other legally permitted purposes.`,
    ],
  },
  {
    title: "Children's Personal Information",
    paragraphs: [
      `Our services are intended for individuals who are legally competent to enter into the relevant engagement.`,
      `Our website and services are not knowingly directed towards children.`,
      `We do not knowingly collect or process children's personal information except where legally permissible and subject to the consent, verification and other safeguards required under applicable law.`,
      `If we become aware that personal information of a child has been collected or processed in circumstances that are not legally permissible, we shall take appropriate steps to address the situation, including deletion where required.`,
    ],
  },
  {
    title: "Marketing and Promotional Communications",
    paragraphs: [
      `We may use contact information to send service-related updates, business communications or promotional information only where permitted by applicable law and subject to any required consent or preference.`,
      `Individuals may opt out of promotional communications by using an available unsubscribe mechanism or by contacting the Company.`,
      `Opting out of promotional communications shall not prevent the Company from sending necessary service-related communications, contractual notices, invoices, legal notifications or other essential information concerning an existing engagement.`,
      `We do not sell client financial information or use confidential client debt records as a commercial advertising database.`,
    ],
  },
  {
    title: "Limitations Relating to Third-Party Decisions",
    paragraphs: [
      `KARZZFREE SOLUTIONS facilitates communication and settlement-support activities in accordance with the scope of the relevant client engagement.`,
      `The Company may communicate relevant client information to creditors pursuant to the client's authorisation or another lawful basis. However:`,
    ],
    bullets: [
      "Creditors independently determine whether to accept or reject any settlement, restructuring or repayment proposal;",
      "The Company does not control the independent data-handling practices of banks, NBFCs, creditors or collection agencies;",
      "Information provided to a creditor may thereafter be processed by that creditor in accordance with its own legal obligations, contractual arrangements and privacy policies; and",
      "The Company shall not be responsible for independent acts or omissions of third parties except to the extent attributable to the Company's own breach or liability under applicable law.",
    ],
  },
  {
    title: "Changes to This Privacy Policy",
    paragraphs: [
      `We reserve the right to amend, update, modify or replace this Privacy Policy from time to time to reflect changes in applicable laws and regulations; changes in our services or business operations; changes in website functionality or technology; changes in data collection, storage or processing practices; changes in third-party service arrangements; or changes in security and compliance requirements.`,
      `The updated version shall be published on our website with the revised effective or updated date.`,
      `Where a material change requires fresh notice or consent under applicable law, the Company shall take appropriate steps to provide such notice or obtain such consent.`,
      `Continued website access or use shall not be treated as a substitute for consent where affirmative consent is required by law.`,
    ],
  },
  {
    title: "Governing Law",
    paragraphs: [
      `This Privacy Policy shall be governed by and interpreted in accordance with the laws of India.`,
      `Any dispute arising out of or relating to this Privacy Policy shall be subject to the jurisdiction of competent courts and authorities in accordance with applicable law.`,
      `Nothing in this Policy shall restrict any mandatory statutory rights or remedies available to an individual.`,
    ],
  },
  {
    title: "Grievance Redressal and Contact Information",
    paragraphs: [
      `For questions, concerns, requests, complaints or grievances relating to this Privacy Policy or the processing of personal information, individuals may contact the Company using the details below.`,
    ],
    contact: true,
    subsections: [
      {
        title: "Grievance Handling",
        paragraphs: [
          `Upon receipt of a grievance, the Company shall endeavour to acknowledge it within a reasonable period and address it within thirty (30) days, subject to the nature and complexity of the matter and any shorter or different period prescribed under applicable law.`,
          `Where a grievance cannot be resolved within that period, the Company shall endeavour to communicate the status and expected next steps to the complainant.`,
          `Where an individual remains dissatisfied, the individual may pursue such remedies or approach such competent authority as may be available under applicable law.`,
        ],
      },
    ],
  },
  {
    title: "Final Declaration",
    paragraphs: [
      `KARZZFREE SOLUTIONS recognises that the information entrusted to it by clients and prospective clients is confidential and important.`,
      `The Company is committed to handling personal information responsibly, using it for specified and lawful purposes, limiting unnecessary disclosure, maintaining appropriate safeguards and respecting the privacy rights available under applicable law.`,
      `We encourage all website visitors, prospective clients and existing clients to read this Privacy Policy carefully and contact us if any provision requires clarification.`,
      `© KARZZFREE SOLUTIONS. All Rights Reserved.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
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
                Privacy Policy
              </h1>

              <p className="mt-4 max-w-3xl text-base leading-7 text-[#636b80] sm:text-lg">
                Your privacy matters to us. This Policy explains how KarzzFree
                collects, uses, stores, shares and protects your personal
                information.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-full border border-[#e6e8f0] bg-[#f7f9fc] px-4 py-2 text-sm text-[#636b80]">
                  Effective: 26 November 2026
                </span>

                <span className="rounded-full border border-[#e6e8f0] bg-[#f7f9fc] px-4 py-2 text-sm text-[#636b80]">
                  Last Updated: 26 November 2026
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
            {/* INTRO CALLOUT */}
            <div className="mb-8 rounded-xl border-l-4 border-[#293684] bg-[#f5f7ff] p-5">
              <p className="text-sm leading-6 text-[#4d5873]">
                We understand that information about your loans, credit cards,
                financial hardship and settlement discussions is highly
                confidential. We are committed to handling such information
                responsibly and protecting it through appropriate safeguards.
              </p>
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

                  {/* MAIN PARAGRAPHS */}
                  {section.paragraphs && (
                    <div className="mt-4 space-y-4 text-sm leading-7 text-[#505b72] sm:text-base">
                      {section.paragraphs.map((paragraph, paragraphIndex) => (
                        <p key={paragraphIndex}>{paragraph}</p>
                      ))}
                    </div>
                  )}

                  {/* MAIN BULLETS */}
                  {section.bullets && (
                    <ul className="mt-4 list-disc space-y-2 pl-6 text-sm leading-7 text-[#505b72] sm:text-base">
                      {section.bullets.map((bullet, bulletIndex) => (
                        <li key={bulletIndex}>{bullet}</li>
                      ))}
                    </ul>
                  )}

                  {/* SUBSECTIONS */}
                  {section.subsections && (
                    <div className="mt-6 space-y-5">
                      {section.subsections.map((subsection) => (
                        <div
                          key={subsection.title}
                          className="rounded-xl border border-[#edf0f6] bg-[#fbfcff] p-4 sm:p-5"
                        >
                          <h3 className="text-base font-bold text-[#171b2d] sm:text-lg">
                            {subsection.title}
                          </h3>

                          {subsection.paragraphs && (
                            <div className="mt-3 space-y-3 text-sm leading-7 text-[#505b72] sm:text-base">
                              {subsection.paragraphs.map(
                                (paragraph, paragraphIndex) => (
                                  <p key={paragraphIndex}>{paragraph}</p>
                                ),
                              )}
                            </div>
                          )}

                          {subsection.bullets && (
                            <ul className="mt-3 list-disc space-y-2 pl-6 text-sm leading-7 text-[#505b72] sm:text-base">
                              {subsection.bullets.map(
                                (bullet, bulletIndex) => (
                                  <li key={bulletIndex}>{bullet}</li>
                                ),
                              )}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* GRIEVANCE CONTACT DETAILS */}
                  {section.contact && (
                    <div className="mt-5 rounded-xl border border-[#e6e8f0] bg-[#f8faff] p-5 sm:p-6">
                      <h3 className="font-bold text-[#171b2d]">
                        KARZZFREE SOLUTIONS
                      </h3>

                      <div className="mt-4 space-y-2 text-sm leading-6 text-[#505b72]">

                        <p>
                          <strong>Email:</strong> info@karzzfree.com
                        </p>

                        <p>
                          <strong>Telephone:</strong> +91 83560 55468
                        </p>

                        <p>
                          <strong>Postal Address:</strong>
                        </p>

                        <p>
                          304, Ghanshyam Enclave Premises Co-Op. Society Ltd.,
                          Near Laljipada Police Chowky, New Link Road, Kandivali
                          West, Mumbai – 400067, Maharashtra, India.
                        </p>
                      </div>

                      <div className="mt-5 flex flex-col gap-3 border-t border-[#e6e8f0] pt-4 sm:flex-row">
                        <a
                          href="mailto:info@karzzfree.com"
                          className="inline-flex items-center gap-2 text-sm font-medium text-[#293684] hover:underline"
                        >
                          <Mail size={16} />
                          Email Us
                        </a>

                        <a
                          href="tel:+918356055468"
                          className="inline-flex items-center gap-2 text-sm font-medium text-[#293684] hover:underline"
                        >
                          <Phone size={16} />
                          Call Us
                        </a>
                      </div>
                    </div>
                  )}
                </section>
              ))}
            </div>
          </div>

          {/* CONTACT CTA */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#e6e8f0] bg-white p-5 sm:flex-row sm:p-6">
            <div>
              <h3 className="font-bold text-[#171b2d]">
                Have a privacy-related question?
              </h3>

              <p className="mt-1 text-sm text-[#636b80]">
                Contact us if you need clarification or want to exercise your
                privacy rights.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#293684] px-6 py-3 text-sm font-semibold !text-white transition hover:-translate-y-0.5 hover:bg-[#1d2766]"
            >
              Contact Us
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