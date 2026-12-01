import type { Metadata } from 'next';
import LegalPage from '@/components/legal/LegalPage';
import { TERMS } from '@/components/legal/legalContent';

export const metadata: Metadata = {
  title: 'Terms of use | Hatiso',
  description: 'The terms that apply when you use Hatiso.',
};

export default function TermsPage() {
  return <LegalPage {...TERMS} />;
}
