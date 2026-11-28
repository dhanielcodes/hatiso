import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '@/components/legal/LegalPage';

export const metadata: Metadata = {
  title: 'Terms of use | Hatiso',
  description: 'The terms that apply when you use Hatiso.',
};

// Placeholder copy until the final terms are signed off.
const SECTIONS: LegalSection[] = [
  {
    id: 'about',
    title: 'About these terms',
    body: (
      <>
        <p>
          These terms apply when you visit the Hatiso website or use the Hatiso marketplace and dashboard
          (together, &quot;Hatiso&quot;). By using Hatiso you agree to them. If you don&apos;t agree, please
          don&apos;t use the service.
        </p>
        <p>We may update these terms from time to time. The date at the top of this page shows the latest version.</p>
      </>
    ),
  },
  {
    id: 'account',
    title: 'Your account',
    body: (
      <ul>
        <li>You must be at least 18 years old to create an account.</li>
        <li>Give accurate details and keep them up to date.</li>
        <li>Keep your password and one-time codes private. You are responsible for activity on your account.</li>
        <li>Tell us straight away if you think someone else has used your account.</li>
      </ul>
    ),
  },
  {
    id: 'payments',
    title: 'Payments and services',
    body: (
      <>
        <p>
          Hatiso lets you pay for services such as airtime, data, electricity, cable TV, education and insurance.
          The services themselves are provided by the billers and partners listed on Hatiso, not by Hatiso.
        </p>
        <ul>
          <li>Check the recipient (phone number, meter number, smartcard) before you pay. Payments to the wrong recipient may not be reversible.</li>
          <li>Card payments are processed by our payment partner. Hatiso doesn&apos;t store your full card details.</li>
          <li>Any fees are shown before you confirm a payment.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'refunds',
    title: 'Failed payments and refunds',
    body: (
      <p>
        If a payment goes through but the service isn&apos;t delivered, we&apos;ll work with the biller to deliver
        it or refund you. Refunds go back to the original payment method and can take a few working days. You can
        raise an issue from Support in your dashboard.
      </p>
    ),
  },
  {
    id: 'banks',
    title: 'Banks and third-party links',
    body: (
      <p>
        Hatiso links to banks&apos; own apps and websites. When you follow one of these links you leave Hatiso, and
        the bank&apos;s own terms and privacy policy apply. Hatiso never sees your banking username, password or PIN.
      </p>
    ),
  },
  {
    id: 'acceptable-use',
    title: 'Acceptable use',
    body: (
      <ul>
        <li>Don&apos;t use Hatiso for fraud, money laundering or anything unlawful.</li>
        <li>Don&apos;t try to break, overload or get around the security of the service.</li>
        <li>Don&apos;t copy, resell or scrape Hatiso without our written permission.</li>
      </ul>
    ),
  },
  {
    id: 'liability',
    title: 'Our liability',
    body: (
      <p>
        We work to keep Hatiso available and accurate, but we can&apos;t promise it will always be uninterrupted or
        error-free. To the extent the law allows, we aren&apos;t liable for indirect losses or for problems caused by
        billers, banks or other third parties.
      </p>
    ),
  },
  {
    id: 'ending',
    title: 'Closing your account',
    body: (
      <p>
        You can stop using Hatiso at any time. We may suspend or close an account that breaks these terms, and
        we&apos;ll tell you why unless the law prevents us.
      </p>
    ),
  },
  {
    id: 'law',
    title: 'Governing law',
    body: <p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>,
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      intro="The rules for using Hatiso, written to be read. Please take a few minutes to go through them."
      updated="28 November 2026"
      sections={SECTIONS}
    />
  );
}
