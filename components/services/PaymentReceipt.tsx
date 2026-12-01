'use client';

import { useState } from 'react';
import { Check, Copy, Printer } from 'lucide-react';

export type ReceiptData = {
  /** "Airtime", "Electricity", … */
  service: string;
  provider: string;
  recipient: string;
  amountMinor: number;
  feeMinor: number;
  totalMinor: number;
  currency?: string;
  /** Payment reference (txnRef). */
  reference: string;
  orderReference: string;
  /** When the payment completed (ISO); falls back to now. */
  paidAt?: string | null;
  methodLabel?: string;
  /** Where the emailed copy went. */
  email?: string;
  /** Token or PIN from the provider (e.g. prepaid electricity), when the order already has one. */
  deliveryCode?: string | null;
  units?: string | null;
  customerName?: string | null;
};

function money(minor: number, currency = 'NGN') {
  return new Intl.NumberFormat('en-NG', { style: 'currency', currency, minimumFractionDigits: 2 }).format(minor / 100);
}

function Row({ label, children, mono }: { label: string; children: React.ReactNode; mono?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <dt className="shrink-0 text-grey-600">{label}</dt>
      <dd className={`min-w-0 text-right font-medium break-all ${mono ? 'font-mono text-[13px]' : ''}`}>{children}</dd>
    </div>
  );
}

/**
 * Payment receipt shown after a digital service purchase (landing service pages and the dashboard's Pay bills).
 * It's a white "paper" card in brand colours, so it reads the same in every theme. "Print or save" prints only
 * the receipt (`hz-print-receipt` in globals.css), so it can be saved as a PDF.
 */
export function ReceiptCard({ data }: { data: ReceiptData }) {
  const [copied, setCopied] = useState(false);
  const paidAt = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(data.paidAt ? new Date(data.paidAt) : new Date());

  const copyCode = () => {
    if (!data.deliveryCode) return;
    navigator.clipboard?.writeText(data.deliveryCode).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    });
  };

  return (
    <div className="hz-print-receipt rounded-xl border border-grey-100 bg-white text-sm text-carbon">
      <div className="flex flex-col items-center gap-2 border-b border-dashed border-grey-150 px-5 pt-6 pb-5 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-status-success text-white">
          <Check className="h-6 w-6" strokeWidth={2.6} aria-hidden="true" />
        </span>
        <span className="text-[13px] font-medium text-status-success">Payment successful</span>
        <p className="text-[32px] leading-tight font-semibold tracking-[-0.02em] tabular-nums">
          {money(data.totalMinor, data.currency)}
        </p>
        <span className="text-grey-600">
          {data.provider} {data.service.toLowerCase()} to {data.recipient}
        </span>
      </div>

      {data.deliveryCode && (
        <div className="mx-5 mt-4 rounded-lg bg-cloud px-4 py-3">
          <p className="text-xs text-grey-600">{data.service === 'Electricity' ? 'Token' : 'Code'}</p>
          <div className="mt-1 flex items-center justify-between gap-3">
            <p className="min-w-0 font-mono text-base font-semibold tracking-wider break-all">{data.deliveryCode}</p>
            <button
              type="button"
              onClick={copyCode}
              aria-label="Copy code"
              className="hz-press flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white text-carbon print:hidden"
            >
              {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            </button>
          </div>
        </div>
      )}

      <dl className="divide-y divide-cloud px-5 py-2">
        <Row label="Service">{data.service}</Row>
        <Row label="Provider">{data.provider}</Row>
        <Row label="Recipient">{data.recipient}</Row>
        {data.customerName && <Row label="Customer">{data.customerName}</Row>}
        {data.units && <Row label="Units">{data.units}</Row>}
        <Row label="Amount">{money(data.amountMinor, data.currency)}</Row>
        <Row label="Fee">{money(data.feeMinor, data.currency)}</Row>
        <Row label="Total paid">{money(data.totalMinor, data.currency)}</Row>
        {data.methodLabel && <Row label="Paid with">{data.methodLabel}</Row>}
        <Row label="Date">{paidAt}</Row>
        <Row label="Payment reference" mono>
          {data.reference}
        </Row>
        <Row label="Order reference" mono>
          {data.orderReference}
        </Row>
      </dl>

      {data.email && (
        <p className="border-t border-dashed border-grey-150 px-5 py-3 text-center text-xs text-grey-600">
          A copy was sent to {data.email}
        </p>
      )}
    </div>
  );
}

/** "Print or save" button: prints only the receipt, which the browser can also save as a PDF. */
export function PrintReceiptButton({ className = '' }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className={`hz-press inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border border-grey-150 bg-white text-sm font-medium text-carbon hover:border-grey-400 ${className}`}
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      Print or save
    </button>
  );
}
