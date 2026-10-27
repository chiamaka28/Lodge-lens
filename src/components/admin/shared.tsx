import * as React from 'react';
import { DISPLAY_FONT } from '@/components/dashboard/shared';

const ACTION_BASE =
  'inline-flex items-center justify-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90 disabled:opacity-60';

export const ACT_VIEW = `${ACTION_BASE} border border-[#e8e2d9] bg-off-white text-gray-700`;
export const ACT_APPROVE = `${ACTION_BASE} bg-primary text-white`;
export const ACT_DANGER = `${ACTION_BASE} bg-[#e8604c] text-white`;
export const ACT_WARN = `${ACTION_BASE} bg-[#fff3cd] text-[#8a6d00]`;

const TONES = {
  green: 'bg-[#e3efe9] text-primary',
  yellow: 'bg-[#fff3cd] text-[#8a6d00]',
  red: 'bg-[#fde8e4] text-[#c0392b]',
  gray: 'bg-[#ece8e1] text-gray-600',
} as const;

export function Badge({ tone, children }: { tone: keyof typeof TONES; children: React.ReactNode }) {
  return (
    <span
      className={`inline-block whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-semibold ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}

export function StatCard({
  label,
  value,
  note,
  danger = false,
}: {
  label: string;
  value: number;
  note: string;
  danger?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-[#e8e2d9] bg-white p-4 sm:p-5">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-600 sm:text-xs">
        {label}
      </p>
      <p
        className={`${DISPLAY_FONT} mt-1 text-3xl font-bold ${danger ? 'text-[#e8604c]' : 'text-black'}`}
      >
        {value}
      </p>
      <p className="text-xs text-gray-600">{note}</p>
    </div>
  );
}

export function LoadingBlock({ label = 'Loading...' }: { label?: string }) {
  return (
    <div className="mt-6 animate-pulse rounded-2xl border border-[#e8e2d9] bg-white p-10 text-center text-sm text-gray-500">
      {label}
    </div>
  );
}

export function ErrorBlock({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="mt-6 rounded-2xl border border-[#f3c5bd] bg-white p-8 text-center">
      <p className="text-sm text-[#c0392b]">{message}</p>
      <button type="button" onClick={onRetry} className={`${ACT_VIEW} mt-3`}>
        Try again
      </button>
    </div>
  );
}
