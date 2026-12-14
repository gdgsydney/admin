'use client';

// A panel on the right, on the shared <dialog> so focus is trapped, Escape and a click on the
// dimmed page close it, and focus goes back to what opened it. Two layouts:
// - `sheet`: full height against the right edge (the whole screen on a phone), scrolling as one.
//   The admin's tables open a record's full card in it.
// - `card`: a floating card inset from every edge. Its header stays at the top and the
//   children lay themselves out with SidePanelBody (scrolls) and SidePanelFooter (stays at the
//   bottom). The speaker portal's talk forms use it, with their buttons in the footer.

import type { ReactNode } from 'react';
import AdminModal from './AdminModal';

interface SidePanelProps {
  /** The heading, and the panel's accessible name. */
  title: string;
  /** A short line under it: the person, the event. */
  subtitle?: string;
  onClose: () => void;
  /** A click on the dimmed page closes it too. Off for a form. */
  closeOnBackdrop?: boolean;
  layout?: 'sheet' | 'card';
  children: ReactNode;
}

export default function SidePanel({ title, subtitle, onClose, closeOnBackdrop = true, layout = 'sheet', children }: SidePanelProps) {
  const isCard = layout === 'card';
  return (
    <AdminModal label={title} onClose={onClose} variant={isCard ? 'card' : 'sheet'} widthClass="sm:max-w-2xl" closeOnBackdrop={closeOnBackdrop}>
      <div
        className={
          isCard
            ? 'shrink-0 flex items-start justify-between gap-4 px-5 sm:px-7 pt-5 sm:pt-6 pb-4 border-b border-white/10'
            : 'sticky top-0 z-10 flex items-start justify-between gap-4 px-5 sm:px-6 pt-5 pb-4 bg-black-02/95 backdrop-blur-sm border-b border-white/10'
        }
      >
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-off-white leading-snug text-balance">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-white/70">{subtitle}</p>}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close the panel"
          className="press shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-full bg-white/[0.06] text-white/70 hover:bg-white/[0.12] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-google-blue"
        >
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M4.47 4.47a.75.75 0 0 1 1.06 0L8 6.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L9.06 8l2.47 2.47a.75.75 0 1 1-1.06 1.06L8 9.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L6.94 8 4.47 5.53a.75.75 0 0 1 0-1.06z" />
          </svg>
        </button>
      </div>
      {isCard ? children : <div className="p-4 sm:p-6">{children}</div>}
    </AdminModal>
  );
}

/** The part of a card panel that scrolls. */
export function SidePanelBody({ children }: { children: ReactNode }) {
  return <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 sm:px-7 py-6">{children}</div>;
}

/** The bottom of a card panel, always in view: a progress line, then the form's buttons. */
export function SidePanelFooter({ progress, children }: { progress?: ReactNode; children: ReactNode }) {
  return (
    <div className="shrink-0 border-t border-white/10 bg-surface px-5 sm:px-7 pt-4 pb-5">
      {progress}
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

/** How much of a form is done, as a bar with the count written beside it. Green when complete. */
export function FormProgress({ done, total, label }: { done: number; total: number; label: string }) {
  const percent = total === 0 ? 100 : Math.round((done / total) * 100);
  const isComplete = done >= total;
  return (
    <div className="mb-4 flex items-center gap-3">
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={done}
        aria-valuetext={`${done} of ${total}`}
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"
      >
        <div
          className={`h-full rounded-full transition-[width,background-color] duration-300 ease-[var(--ease-settle)] ${isComplete ? 'bg-google-green' : 'bg-google-blue'}`}
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className={`shrink-0 text-xs ${isComplete ? 'text-google-green-light' : 'text-white/60'}`}>
        {done} of {total} {label.toLowerCase()}
      </p>
    </div>
  );
}
