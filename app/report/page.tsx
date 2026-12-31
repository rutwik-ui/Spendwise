import type { Metadata } from 'next';
import { ReportView } from '@/components/report-view';

export const metadata: Metadata = { title: 'Your health report · Spendwise', robots: { index: false } };

export default function ReportPage() {
  return <ReportView />;
}
