import type { Metadata } from 'next';
import LegalPage, { type LegalSection } from '@/components/legal/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy policy | Hatiso',
  description: 'How Hatiso collects, uses and protects your information.',
};

// Placeholder copy until the final policy is signed off. The cookie banner links to #cookies.
const SECTIONS: LegalSection[] = [
  {
    id: 'who-we-are',
    title: 'Who we are',
    body: (
      <p>
        Hatiso is a digital marketplace for paying bills and services. This policy explains what information we
        collect when you use Hatiso, why we collect it, and the choices you have.
      </p>
    ),
  },
  {
    id: 'what-we-collect',
    title: 'What we collect',
    body: (
      <ul>
        <li><strong>Account details:</strong> your name, email address, phone number and password (stored securely, never in plain text).</li>
        <li><strong>Payment details:</strong> what you paid for, the recipient, the amount and the status. Card details are handled by our payment partner.</li>
        <li><strong>Business enquiries:</strong> what you send through the contact form, such as your organisation and role.</li>
        <li><strong>Usage data:</strong> the pages you visit, your device and browser, and approximate location from your IP address.</li>
      </ul>
    ),
  },
  {
    id: 'how-we-use',
    title: 'How we use it',
    body: (
      <ul>
        <li>To run your account and complete your payments.</li>
        <li>To send receipts, security codes and important service messages.</li>
        <li>To prevent fraud and keep Hatiso secure.</li>
        <li>To show your spending insights on the dashboard.</li>
        <li>To improve Hatiso, using combined data that doesn&apos;t identify you.</li>
      </ul>
    ),
  },
  {
    id: 'sharing',
    title: 'Who we share it with',
    body: (
      <>
        <p>We share only what&apos;s needed with:</p>
        <ul>
          <li>Billers and service providers, to deliver what you paid for.</li>
          <li>Our payment partner, to process payments.</li>
          <li>Regulators and law enforcement, when the law requires it.</li>
        </ul>
        <p>We don&apos;t sell your personal information.</p>
      </>
    ),
  },
  {
    id: 'cookies',
    title: 'Cookies',
    body: (
      <>
        <p>Cookies are small files saved by your browser. Hatiso uses two kinds:</p>
        <ul>
          <li><strong>Essential cookies</strong> keep you signed in, remember your theme and keep the site secure. Hatiso can&apos;t work without them.</li>
          <li><strong>Analytics cookies</strong> help us understand how the site is used so we can improve it. These are only set if you choose &quot;Accept all&quot;.</li>
        </ul>
        <p>
          You choose on your first visit. To change your choice, clear this site&apos;s data in your browser and the
          banner will show again.
        </p>
      </>
    ),
  },
  {
    id: 'retention',
    title: 'How long we keep it',
    body: (
      <p>
        We keep your account information while your account is open. Payment records are kept for as long as
        financial regulations require, after which they are deleted or anonymised.
      </p>
    ),
  },
  {
    id: 'security',
    title: 'Keeping it safe',
    body: (
      <p>
        Information is encrypted in transit, and access is limited to the people who need it to run the service.
        No system is completely secure, so please keep your password and one-time codes private.
      </p>
    ),
  },
  {
    id: 'your-rights',
    title: 'Your rights',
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
    id: 'changes',
    title: 'Changes to this policy',
    body: <p>If we make important changes we&apos;ll tell you on the site or by email before they take effect.</p>,
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      intro="What we collect, why we collect it, and how you stay in control of your information."
      updated="28 November 2026"
      sections={SECTIONS}
    />
  );
}
