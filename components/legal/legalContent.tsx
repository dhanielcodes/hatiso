import type { ReactNode } from "react";

export type LegalSection = {
  /** Anchor id, used by the contents list (e.g. "cookies" → /privacy#cookies). */
  id: string;
  title: string;
  body: ReactNode;
};

export type LegalDoc = {
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
};

/**
 * Terms of use and privacy policy copy, shared by the /terms and /privacy pages and the pop-up on Create your
 * account (components/legal/LegalDialog.tsx). Placeholder copy until legal signs off the final versions.
 */
export const TERMS: LegalDoc = {
  title: "Terms of use",
  intro:
    "The rules for using Hatiso, written to be read. Please take a few minutes to go through them.",
  updated: "28 November 2026",
  sections: [
    {
      id: "about",
      title: "About these terms",
      body: (
        <>
          <p>
            These terms apply when you visit the Hatiso website or use the
            Hatiso marketplace and dashboard (together, &quot;Hatiso&quot;). By
            using Hatiso you agree to them. If you don&apos;t agree, please
            don&apos;t use the service.
          </p>
          <p>
            We may update these terms from time to time. The date at the top of
            this page shows the latest version.
          </p>
        </>
      ),
    },
    {
      id: "account",
      title: "Your account",
      body: (
        <ul>
          <li>You must be at least 18 years old to create an account.</li>
          <li>Give accurate details and keep them up to date.</li>
          <li>
            Keep your password and one-time codes private. You are responsible
            for activity on your account.
          </li>
          <li>
            Tell us straight away if you think someone else has used your
            account.
          </li>
        </ul>
      ),
    },
    {
      id: "payments",
      title: "Payments and services",
      body: (
        <>
          <p>
            Hatiso lets you pay for services such as airtime, data, electricity,
            cable TV, education and insurance. The services themselves are
            provided by the billers and partners listed on Hatiso, not by
            Hatiso.
          </p>
          <ul>
            <li>
              Check the recipient (phone number, meter number, smartcard) before
              you pay. Payments to the wrong recipient may not be reversible.
            </li>
            <li>
              Card payments are processed by our payment partner. Hatiso
              doesn&apos;t store your full card details.
            </li>
            <li>Any fees are shown before you confirm a payment.</li>
          </ul>
        </>
      ),
    },
    {
      id: "refunds",
      title: "Failed payments and refunds",
      body: (
        <p>
          If a payment goes through but the service isn&apos;t delivered,
          we&apos;ll work with the biller to deliver it or refund you. Refunds
          go back to the original payment method and can take a few working
          days. You can raise an issue from Support in your dashboard.
        </p>
      ),
    },
    {
      id: "banks",
      title: "Banks and third-party links",
      body: (
        <p>
          Hatiso links to banks&apos; own apps and websites. When you follow one
          of these links you leave Hatiso, and the bank&apos;s own terms and
          privacy policy apply. Hatiso never sees your banking username,
          password or PIN.
        </p>
      ),
    },
    {
      id: "acceptable-use",
      title: "Acceptable use",
      body: (
        <ul>
          <li>
            Don&apos;t use Hatiso for fraud, money laundering or anything
            unlawful.
          </li>
          <li>
            Don&apos;t try to break, overload or get around the security of the
            service.
          </li>
          <li>
            Don&apos;t copy, resell or scrape Hatiso without our written
            permission.
          </li>
        </ul>
      ),
    },
    {
      id: "liability",
      title: "Our liability",
      body: (
        <p>
          We work to keep Hatiso available and accurate, but we can&apos;t
          promise it will always be uninterrupted or error-free. To the extent
          the law allows, we aren&apos;t liable for indirect losses or for
          problems caused by billers, banks or other third parties.
        </p>
      ),
    },
    {
      id: "ending",
      title: "Closing your account",
      body: (
        <p>
          You can stop using Hatiso at any time. We may suspend or close an
          account that breaks these terms, and we&apos;ll tell you why unless
          the law prevents us.
        </p>
      ),
    },
    {
      id: "law",
      title: "Governing law",
      body: (
        <p>
          These terms are governed by the laws of the Federal Republic of
          Nigeria.
        </p>
      ),
    },
  ],
};

/** The cookie banner links to /privacy#cookies. */
export const PRIVACY: LegalDoc = {
  title: "Privacy policy",
  intro:
    "What we collect, why we collect it, and how you stay in control of your information.",
  updated: "28 November 2026",
  sections: [
    {
      id: "who-we-are",
      title: "Who we are",
      body: (
        <p>
          Hatiso is a digital marketplace for paying bills and services. This
          policy explains what information we collect when you use Hatiso, why
          we collect it, and the choices you have.
        </p>
      ),
    },
    {
      id: "what-we-collect",
      title: "What we collect",
      body: (
        <ul>
          <li>
            <strong>Account details:</strong> your name, email address, phone
            number and password (stored securely, never in plain text).
          </li>
          <li>
            <strong>Payment details:</strong> what you paid for, the recipient,
            the amount and the status. Card details are handled by our payment
            partner.
          </li>
          <li>
            <strong>Business enquiries:</strong> what you send through the
            contact form, such as your organisation and role.
          </li>
          <li>
            <strong>Usage data:</strong> the pages you visit, your device and
            browser, and approximate location from your IP address.
          </li>
        </ul>
      ),
    },
    {
      id: "how-we-use",
      title: "How we use it",
      body: (
        <ul>
          <li>To run your account and complete your payments.</li>
          <li>
            To send receipts, security codes and important service messages.
          </li>
          <li>To prevent fraud and keep Hatiso secure.</li>
          <li>To show your spending insights on the dashboard.</li>
          <li>
            To improve Hatiso, using combined data that doesn&apos;t identify
            you.
          </li>
        </ul>
      ),
    },
    {
      id: "sharing",
      title: "Who we share it with",
      body: (
        <>
          <p>We share only what&apos;s needed with:</p>
          <ul>
            <li>
              Billers and service providers, to deliver what you paid for.
            </li>
            <li>Our payment partner, to process payments.</li>
            <li>Regulators and law enforcement, when the law requires it.</li>
          </ul>
          <p>We don&apos;t sell your personal information.</p>
        </>
      ),
    },
    {
      id: "cookies",
      title: "Cookies",
      body: (
        <>
          <p>
            Cookies are small files saved by your browser, along with similar
            browser storage. Hatiso uses these kinds:
          </p>
          <ul>
            <li>
              <strong>Essential cookies</strong> keep you signed in, remember
              your theme and keep the site secure. Hatiso can&apos;t work
              without them.
            </li>
            <li>
              <strong>Visit counting</strong> saves a random visitor ID in your
              browser, so we can count visits and how long they last on the
              public pages. It doesn&apos;t identify you and isn&apos;t shared
              with advertisers. It runs whichever option you choose.
            </li>
            <li>
              <strong>Analytics cookies</strong> help us understand how the site
              is used so we can improve it. These are only set if you choose
              &quot;Accept all&quot;.
            </li>
          </ul>
          <p>
            You choose on your first visit. To change your choice, clear this
            site&apos;s data in your browser and the banner will show again.
          </p>
        </>
      ),
    },
    {
      id: "retention",
      title: "How long we keep it",
      body: (
        <p>
          We keep your account information while your account is open. Payment
          records are kept for as long as financial regulations require, after
          which they are deleted or anonymised.
        </p>
      ),
    },
    {
      id: "security",
      title: "Keeping it safe",
      body: (
        <p>
          Information is encrypted in transit, and access is limited to the
          people who need it to run the service. No system is completely secure,
          so please keep your password and one-time codes private.
        </p>
      ),
    },
    {
      id: "your-rights",
      title: "Your rights",
      body: (
        <>
          <p>Under the Nigeria Data Protection Act you can ask to:</p>
          <ul>
            <li>See the information we hold about you.</li>
            <li>Correct anything that&apos;s wrong.</li>
            <li>Delete your information, where the law allows.</li>
            <li>Object to or limit how we use it.</li>
          </ul>
          <p>To make a request, contact us using the link below.</p>
        </>
      ),
    },
    {
      id: "changes",
      title: "Changes to this policy",
      body: (
        <p>
          If we make important changes we&apos;ll tell you on the site or by
          email before they take effect.
        </p>
      ),
    },
  ],
};
