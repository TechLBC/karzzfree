"use client";

import { useEffect, useState } from "react";

const CONSENT_KEY = "karzzfree-consent-v1";

export default function CookieConsent() {
  const [checked, setChecked] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem(CONSENT_KEY);

    if (!accepted) {
      setShowPopup(true);
    }

    setReady(true);
  }, []);

  const handleContinue = () => {
    if (!checked) return;

    localStorage.setItem(
      CONSENT_KEY,
      JSON.stringify({
        accepted: true,
        timestamp: new Date().toISOString(),
        version: "v1",
      })
    );

    setShowPopup(false);
  };

  if (!ready || !showPopup) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 px-4 py-4 backdrop-blur-sm">
      <div className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* Header */}
        <div className="shrink-0 border-b border-gray-100 p-5 sm:p-6">
          <div className="mb-2 inline-flex rounded-lg bg-[#293684]/10 px-3 py-1.5 text-xs font-bold tracking-wider text-[#293684]">
            KARZZFREE
          </div>

          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl">
            Welcome to Karzzfree
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            Before continuing, please review the disclaimer and cookie
            information below.
          </p>
        </div>

        {/* Scrollable Content */}
        <div className="min-h-0 flex-1 overflow-y-auto p-5 sm:p-6">

          {/* Disclaimer */}
          <div className="mb-5 rounded-xl border border-[#293684]/10 bg-[#293684]/5 p-4">
            <h3 className="mb-2 text-sm font-semibold text-[#293684]">
              Important Disclaimer
            </h3>

            <p className="text-sm leading-6 text-gray-700">
              The information provided on this website is for general
              informational purposes only. Accessing or using this website
              constitutes acknowledgement of the applicable website terms,
              privacy practices and policies. The information displayed
              should not be considered a guarantee of any particular
              financial or settlement outcome.
            </p>
          </div>

          {/* Cookie Policy */}
          <div>
            <h3 className="mb-3 text-base font-bold text-gray-900">
              Cookie Policy
            </h3>

            <p className="mb-3 text-xs text-gray-500">
              Effective Date: 25 November 2026 | Last Updated: 25 November 2026
            </p>

            <div className="space-y-4 text-sm leading-6 text-gray-700">

              {/* 1 */}
              <section>
                <h4 className="font-semibold text-gray-900">
                  1. What Are Cookies?
                </h4>

                <p>
                  Cookies are small text files or data elements that a
                  website may place on your browser or device. They may
                  help recognise your browser, remember preferences,
                  maintain sessions, support security and understand
                  website usage. Similar technologies may include pixels,
                  tags, scripts and local storage.
                </p>
              </section>

              {/* 2 */}
              <section>
                <h4 className="font-semibold text-gray-900">
                  2. Why We May Use Cookies
                </h4>

                <p>
                  Depending on the technologies deployed on our website,
                  cookies may be used to enable essential website
                  functions, maintain sessions, remember preferences,
                  support security, prevent fraud, understand website
                  traffic, improve functionality, measure campaign
                  effectiveness and support third-party services.
                </p>
              </section>

              {/* 3 */}
              <section>
                <h4 className="font-semibold text-gray-900">
                  3. Categories of Cookies
                </h4>

                <ul className="list-disc space-y-2 pl-5">
                  <li>
                    <strong>Essential Cookies:</strong> May support core
                    website operations, security, navigation, form
                    submissions and session handling.
                  </li>

                  <li>
                    <strong>Functional or Preference Cookies:</strong>{" "}
                    May remember preferences such as language, region
                    or other settings.
                  </li>

                  <li>
                    <strong>Analytics or Performance Cookies:</strong>{" "}
                    Where enabled, may help us understand website
                    visits, interactions, traffic patterns, performance
                    and technical issues.
                  </li>

                  <li>
                    <strong>Advertising or Marketing Cookies:</strong>{" "}
                    Where deployed, may measure advertising
                    performance, campaign interactions or support
                    relevant advertising.
                  </li>

                  <li>
                    <strong>Third-Party Cookies:</strong> Third-party
                    integrations, embedded content, analytics or
                    communication services may use their own cookies
                    and technologies under their respective policies.
                  </li>
                </ul>
              </section>

              {/* 4 */}
              <section>
                <h4 className="font-semibold text-gray-900">
                  4. Cookie Duration
                </h4>

                <p>
                  Cookies may be session cookies, which generally expire
                  when your browser closes, or persistent cookies, which
                  remain for a specified period or until deleted. Their
                  duration depends on their purpose, configuration and
                  provider.
                </p>
              </section>

              {/* 5 */}
              <section>
                <h4 className="font-semibold text-gray-900">
                  5. Your Cookie Choices
                </h4>

                <p>
                  You may manage or delete cookies through your browser
                  settings. Blocking or deleting cookies may affect
                  certain website functions. Browser settings may not
                  automatically remove information already collected
                  by third parties.
                </p>
              </section>

              {/* 6 */}
              <section>
                <h4 className="font-semibold text-gray-900">
                  6. Consent for Non-Essential Cookies
                </h4>

                <p>
                  We will seek consent for non-essential cookies and
                  similar technologies wherever required by applicable
                  law. Essential cookies may be used where necessary
                  for website operation, security or functionality,
                  subject to applicable legal requirements.
                </p>
              </section>

              {/* 7 */}
              <section>
                <h4 className="font-semibold text-gray-900">
                  7. Cookies and Personal Information
                </h4>

                <p>
                  Cookie identifiers or information collected through
                  similar technologies may constitute or be associated
                  with personal information. Where applicable, such
                  processing will be governed by our privacy practices
                  and applicable law.
                </p>
              </section>

              {/* 8 */}
              <section>
                <h4 className="font-semibold text-gray-900">
                  8. Third-Party Technologies
                </h4>

                <p>
                  We do not control all third-party technologies or
                  their independent practices. Users should review
                  the privacy and cookie information of relevant
                  third-party providers where applicable.
                </p>
              </section>

              {/* 9 */}
              <section>
                <h4 className="font-semibold text-gray-900">
                  9. Changes to This Policy
                </h4>

                <p>
                  We may update this Cookie Policy to reflect changes
                  in website technologies, functionality, integrations,
                  legal requirements or data practices. Updated
                  policies will be published with a revised date.
                </p>
              </section>

              {/* 10 */}
              <section>
                <h4 className="font-semibold text-gray-900">
                  10. Contact Us
                </h4>

                <p>
                  <strong>KARZZFREE SOLUTIONS</strong>
                  <br />
                  304, Ghanshyam Enclave Premises Co-Op. Society Ltd.,
                  <br />
                  Near Laljipada Police Chowky, New Link Road,
                  <br />
                  Kandivali West, Mumbai – 400067,
                  <br />
                  Maharashtra, India.
                </p>
              </section>

            </div>
          </div>
        </div>

        {/* Fixed Consent Area */}
        <div className="shrink-0 border-t border-gray-100 bg-white p-5 sm:p-6">

          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={checked}
              onChange={(e) => setChecked(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-[#293684]"
            />

            <span className="text-sm leading-6 text-gray-700">
              I have read and acknowledge the above disclaimer and
              Cookie Policy, and agree to the website's Terms of Use
              and Privacy Policy.
            </span>
          </label>

          <button
            onClick={handleContinue}
            disabled={!checked}
            className={`mt-5 w-full rounded-xl py-3.5 font-semibold text-white transition-all ${
              checked
                ? "bg-[#293684] hover:bg-[#1d2766]"
                : "cursor-not-allowed bg-gray-300"
            }`}
          >
            Continue
          </button>

          <p className="mt-3 text-center text-xs text-gray-500">
            You must acknowledge the above to continue browsing.
          </p>
        </div>
      </div>
    </div>
  );
}