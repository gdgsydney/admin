'use client';

// The admin's one modal, on the native <dialog> opened with showModal(): the browser traps
// focus inside it, makes the page behind it inert, closes it on Escape and puts focus back
// where it was. It replaced eleven hand-built `fixed inset-0` overlays that had aria-modal
// but no focus trap, so Tab walked out behind them.
//
// It sits in the top layer, above the sidebar and every z-index, so nothing needs a portal.
// The Alert and the Select's list open in the top layer after it, so they stay on top.

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';

interface AdminModalProps {
  /** The dialog's accessible name. */
  label: string;
  onClose: () => void;
  /** While a save is running, Escape does nothing rather than drop the form mid-write. */
  isBusy?: boolean;
  /** Tailwind max-width for the panel, e.g. `max-w-xl`. */
  widthClass?: string;
  /** `bare` drops the panel's fill and edge, for content that brings its own (the speaker card
   *  preview). `sheet` is the side panel (SidePanel.tsx): full height against the right edge.
   *  `card` is the side panel as a floating card, inset from every edge, that scrolls inside
   *  itself so a footer can stay put (the speaker portal's forms). */
  variant?: 'panel' | 'bare' | 'sheet' | 'card';
  /** A click on the backdrop closes it too. Off for forms, where it would lose what was typed. */
  closeOnBackdrop?: boolean;
  /** Its exit is playing (SidePanel): marked data-closing for the exit animation in globals.css. */
  isClosing?: boolean;
  children: ReactNode;
}

export default function AdminModal({ label, onClose, isBusy = false, widthClass = 'max-w-xl', variant = 'panel', closeOnBackdrop = false, isClosing = false, children }: AdminModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // One Escape closes one layer. Chrome closes stacked dialogs (a modal opened from a side panel)
  // together on Escape, so the browser's own handling is stopped and only the topmost dialog
  // closes. A confirmation open inside it (ConfirmAction) closes itself first.
  const onCloseRef = useRef(onClose);
  const isBusyRef = useRef(isBusy);
  useEffect(() => {
    onCloseRef.current = onClose;
    isBusyRef.current = isBusy;
  });
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      const openDialogs = document.querySelectorAll('dialog[open]');
      const dialog = dialogRef.current;
      if (!dialog || openDialogs[openDialogs.length - 1] !== dialog) return;
      event.preventDefault();
      if (dialog.querySelector('[role="alertdialog"]')) return;
      if (!isBusyRef.current) onCloseRef.current();
    }
    document.addEventListener('keydown', handleKeyDown, true);
    return () => document.removeEventListener('keydown', handleKeyDown, true);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    // React removes the dialog before the browser can hand focus back, so do it here.
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (dialog && !dialog.open) {
      dialog.showModal();
      // The browser puts focus on the first control (often Close). A form can name its first
      // field instead with data-autofocus (React's autoFocus fires before the dialog is open);
      // failing that, the side panel's heading (data-autofocus-fallback).
      (dialog.querySelector<HTMLElement>('[data-autofocus]') ?? dialog.querySelector<HTMLElement>('[data-autofocus-fallback]'))?.focus();
    }
    return () => {
      if (dialog?.open) dialog.close();
      if (opener?.isConnected) opener.focus();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      data-closing={isClosing ? '' : undefined}
      // Escape: the browser would close the dialog itself; the parent owns that, so it decides.
      // Escape is handled in the effect below; this only stops the browser closing it on its own.
      onCancel={(event) => event.preventDefault()}
      // The backdrop belongs to the <dialog> itself, so a click on it targets the dialog.
      onClick={(event) => {
        if (closeOnBackdrop && !isBusy && event.target === event.currentTarget) onClose();
      }}
      className={
        variant === 'card'
          ? // open:flex, not flex: a plain display class would show the dialog while closed.
            `card-panel fixed inset-2 sm:inset-y-4 sm:right-4 sm:left-auto m-0 h-auto max-h-none w-auto max-w-none sm:w-[calc(100%-2rem)] ${widthClass} open:flex flex-col overflow-hidden p-0 text-off-white
             bg-surface rounded-3xl border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.55)] backdrop:bg-black/50`
          : variant === 'sheet'
          ? `sheet-panel fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full ${widthClass} overflow-y-auto overscroll-contain p-0 text-off-white
             bg-black-02 border-l border-white/10 sm:rounded-l-3xl shadow-[0_0_64px_rgba(0,0,0,0.6)] backdrop:bg-black/50`
          : `modal-panel w-[calc(100%-2rem)] ${widthClass} max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain m-auto p-0 text-off-white backdrop:bg-black/70
             ${variant === 'panel' ? 'bg-surface-raised rounded-3xl border border-white/10 shadow-[0_24px_64px_rgba(0,0,0,0.55)]' : 'bg-transparent'}`
      }
    >
      {children}
    </dialog>
  );
}
