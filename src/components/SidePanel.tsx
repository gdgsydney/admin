'use client';

// A panel on the right, on the shared <dialog> so focus is trapped, Escape and a click on the
// dimmed page close it, and focus goes back to what opened it. Two layouts:
// - `sheet`: full height against the right edge (the whole screen on a phone), scrolling as one.
//   The admin's tables open a record's full card in it.
// - `card`: a floating card inset from every edge. Its header stays at the top and the
//   children lay themselves out with SidePanelBody (scrolls) and SidePanelFooter (stays at the
//   bottom). The speaker portal's talk forms use it, with their buttons in the footer.
//
// A form inside reports itself with useSidePanelForm: while it saves, nothing closes the panel;
// once something has been typed, closing (Escape, Close, the form's own Cancel) asks first.
//
// Every close plays the exit (globals.css: the card slides back out to the right, faster than
// it came in) before `onClose` runs and the parent unmounts the panel. A form that closes on its
// own after a save uses the `dismiss` the hook returns, so it gets the exit too.

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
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

interface FormState {
  isBusy: boolean;
  hasUnsavedChanges: boolean;
}

interface SidePanelFormControls {
  reportState: (state: FormState) => void;
  requestClose: () => void;
  dismiss: () => void;
}

interface SidePanelFormActions {
  /** Close as the speaker asked to: asks first if there's typing to lose. */
  requestClose: () => void;
  /** Close now, with the exit, after a save. */
  dismiss: () => void;
}

// The exit's length (globals.css, card-panel-out and sheet-out) plus a margin: the fallback for a
// browser that never reports the animation finishing.
const EXIT_FALLBACK_MS = 400;

const SidePanelFormContext = createContext<SidePanelFormControls | null>(null);

/** For a form in a side panel: reports whether it is saving or has unsaved changes, and returns
 *  the closes it should use. Outside a side panel both are `onClose` unchanged. */
export function useSidePanelForm({ isBusy, hasUnsavedChanges }: FormState, onClose: () => void): SidePanelFormActions {
  const controls = useContext(SidePanelFormContext);
  // Before paint, like the ref in SidePanel: a close straight after the first keystroke must
  // already know there is something to lose.
  useLayoutEffect(() => {
    controls?.reportState({ isBusy, hasUnsavedChanges });
  }, [controls, isBusy, hasUnsavedChanges]);
  return controls ? { requestClose: controls.requestClose, dismiss: controls.dismiss } : { requestClose: onClose, dismiss: onClose };
}

const confirmButtonBase =
  'press inline-flex items-center justify-center px-5 py-2 rounded-full text-sm font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface-raised';

export default function SidePanel({ title, subtitle, onClose, closeOnBackdrop = true, layout = 'sheet', children }: SidePanelProps) {
  const isCard = layout === 'card';
  const [formState, setFormState] = useState<FormState>({ isBusy: false, hasUnsavedChanges: false });
  const [isConfirmingDiscard, setIsConfirmingDiscard] = useState(false);
  const keepEditingButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLDivElement>(null);
  // Set once the exit starts: the dialog carries data-closing, ignores the pointer, and any
  // further close is a no-op.
  const [isClosing, setIsClosing] = useState(false);
  const isClosingRef = useRef(false);
  // Where the speaker was when they asked to close, to put them back if they keep editing.
  const focusBeforeConfirm = useRef<HTMLElement | null>(null);

  // Read through refs so the controls handed to the form never change identity.
  const latest = useRef({ formState, onClose });
  useLayoutEffect(() => {
    latest.current = { formState, onClose };
  });
  // Plays the exit, then hands over to the parent. Waits on the dialog's own animation (the exit
  // replaces the entrance, so it's the only one running), with a timer in case none reports.
  const dismiss = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;
    setIsConfirmingDiscard(false);
    setIsClosing(true);
    const dialog = header.current?.closest('dialog') ?? null;
    let isDone = false;
    const finish = () => {
      if (isDone) return;
      isDone = true;
      latest.current.onClose();
    };
    const fallback = window.setTimeout(finish, EXIT_FALLBACK_MS);
    // After the data-closing attribute has rendered and started the exit.
    requestAnimationFrame(() => {
      const exits = dialog?.getAnimations() ?? [];
      if (exits.length === 0) return;
      Promise.all(exits.map((animation) => animation.finished))
        .then(() => {
          window.clearTimeout(fallback);
          finish();
        })
        .catch(() => undefined);
    });
  }, []);

  const requestClose = useCallback(() => {
    const { formState: current } = latest.current;
    if (current.isBusy || isClosingRef.current) return;
    if (current.hasUnsavedChanges) {
      focusBeforeConfirm.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setIsConfirmingDiscard(true);
    } else dismiss();
  }, [dismiss]);
  const controls = useMemo<SidePanelFormControls>(() => ({ reportState: setFormState, requestClose, dismiss }), [requestClose, dismiss]);

  // The safe answer gets focus, so a second Escape or Enter keeps what was typed.
  useEffect(() => {
    if (isConfirmingDiscard) keepEditingButton.current?.focus();
  }, [isConfirmingDiscard]);

  function keepEditing() {
    setIsConfirmingDiscard(false);
    const previous = focusBeforeConfirm.current;
    requestAnimationFrame(() => (previous?.isConnected ? previous : document.querySelector<HTMLElement>('dialog[open] [data-autofocus-fallback]'))?.focus());
  }

  return (
    <AdminModal
      label={title}
      onClose={requestClose}
      isBusy={formState.isBusy}
      isClosing={isClosing}
      variant={isCard ? 'card' : 'sheet'}
      // The admin's sheet holds a whole record card; the portal's card holds one form column.
      widthClass={isCard ? 'sm:max-w-lg' : 'sm:max-w-2xl'}
      closeOnBackdrop={closeOnBackdrop}
    >
      <div
        ref={header}
        className={
          isCard
            ? 'shrink-0 flex items-start justify-between gap-4 pl-5 sm:pl-7 pr-4 sm:pr-5 pt-5 sm:pt-6 pb-5 border-b border-white/10'
            : 'sticky top-0 z-10 flex items-start justify-between gap-4 px-5 sm:px-6 pt-5 pb-4 bg-black-02/95 backdrop-blur-sm border-b border-white/10'
        }
      >
        <div className="min-w-0">
          {/* Where focus lands as the panel opens, unless the form names a field: the title is
              read out, and no focus ring appears on Close. */}
          <h2 tabIndex={-1} data-autofocus-fallback className="text-lg font-bold text-off-white leading-snug text-balance focus:outline-none">
            {title}
          </h2>
          {subtitle && <p className="mt-1 text-sm text-white/70 leading-relaxed text-pretty">{subtitle}</p>}
        </div>
        <button
          type="button"
          onClick={requestClose}
          disabled={formState.isBusy}
          aria-label="Close the panel"
          className="press shrink-0 -mt-1 inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.06] text-white/70 transition-colors hover:bg-white/[0.12] hover:text-white disabled:opacity-40 disabled:pointer-events-none focus:outline-none focus-visible:ring-2 focus-visible:ring-google-blue"
        >
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M4.47 4.47a.75.75 0 0 1 1.06 0L8 6.94l2.47-2.47a.75.75 0 1 1 1.06 1.06L9.06 8l2.47 2.47a.75.75 0 1 1-1.06 1.06L8 9.06l-2.47 2.47a.75.75 0 0 1-1.06-1.06L6.94 8 4.47 5.53a.75.75 0 0 1 0-1.06z" />
          </svg>
        </button>
      </div>
      <SidePanelFormContext.Provider value={controls}>
        {isCard ? children : <div className="p-4 sm:p-6">{children}</div>}
      </SidePanelFormContext.Provider>

      {isConfirmingDiscard && (
        // Over the footer, where the buttons that asked were. AdminModal leaves Escape to an
        // open alertdialog, so it's handled here: Escape keeps editing.
        <div
          role="alertdialog"
          aria-labelledby="side-panel-discard-question"
          aria-describedby="side-panel-discard-detail"
          onKeyDown={(event) => {
            if (event.key === 'Escape') keepEditing();
          }}
          className="confirm-panel absolute inset-x-0 bottom-0 z-20 border-t border-white/10 bg-surface-raised px-5 sm:px-7 pt-5 pb-5"
        >
          <p id="side-panel-discard-question" className="font-bold text-off-white">Discard what you&rsquo;ve typed?</p>
          <p id="side-panel-discard-detail" className="mt-1 text-sm text-white/70">Nothing has been sent or saved. Closing now loses it.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              ref={keepEditingButton}
              type="button"
              onClick={keepEditing}
              aria-label="Keep editing"
              className={`${confirmButtonBase} border border-white/35 text-off-white hover:border-white focus-visible:ring-google-blue`}
            >
              Keep editing
            </button>
            <button
              type="button"
              onClick={dismiss}
              aria-label="Discard your changes and close the panel"
              className={`${confirmButtonBase} bg-google-red-deep text-white hover:opacity-85 focus-visible:ring-google-red-light`}
            >
              Discard
            </button>
          </div>
        </div>
      )}
    </AdminModal>
  );
}

/** The part of a card panel that scrolls. `relative`, so absolutely positioned pieces inside
 *  (visually hidden radio inputs) scroll with it rather than stretching the card itself, which
 *  would let focus scroll the header out of view. A size container, so a form inside lays out
 *  by the panel's width (`@sm:`, `@lg:`) rather than the window's. */
export function SidePanelBody({ children }: { children: ReactNode }) {
  return <div className="side-panel-scroll @container relative flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 sm:px-7 pt-6 pb-8">{children}</div>;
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
        aria-valuetext={`${done} of ${total} ${label.toLowerCase()}`}
        className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10"
      >
        <div
          className={`h-full rounded-full transition-[width,background-color] duration-300 ease-[var(--ease-settle)] ${isComplete ? 'bg-google-green' : 'bg-google-blue'}`}
          style={{ width: `${percent}%` }}
        />
      </div>
      {/* The bar's own value says this to a screen reader. */}
      <p aria-hidden="true" className={`shrink-0 text-xs ${isComplete ? 'text-google-green-light' : 'text-white/60'}`}>
        <span className="font-mono tabular-nums">
          {done}/{total}
        </span>{' '}
        {label.toLowerCase()}
      </p>
    </div>
  );
}
