import type { Metadata } from 'next';
import LegalPage from '@/components/legal/LegalPage';
import { PRIVACY } from '@/components/legal/legalContent';

export const metadata: Metadata = {
  title: 'Privacy policy | Hatiso',
  description: 'How Hatiso collects, uses and protects your information.',
};

export default function PrivacyPage() {
  return <LegalPage {...PRIVACY} />;
}
