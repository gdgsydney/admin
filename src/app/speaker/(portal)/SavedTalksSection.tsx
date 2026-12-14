'use client';

import { useRef, useState } from 'react';
import type { SavedTalkFields } from '@/lib/portalLabels';
import SidePanel from '@/components/SidePanel';
import { useDashboardPanels } from './DashboardWorkspace';
import SavedTalkEditor from './SavedTalkEditor';
import { agendaDate, agendaDateLabel, agendaHeading, agendaRow, primaryButtonSmall, secondaryButton } from './portalStyles';

export interface SavedTalkRow extends SavedTalkFields {
  id: string;
  // Event names it has been proposed to, newest first; empty when not proposed yet.
  proposedTo: string[];
}

// Which form is open: none, a new talk, or one saved talk by id. One at a time, so the page
// never holds two half-filled forms.
type OpenForm = null | 'new' | string;

// The dashboard's Saved talks: adding and editing open in a side panel on the right, so the
// list stays where it is.
export default function SavedTalksSection({ savedTalks }: { savedTalks: SavedTalkRow[] }) {
  const panels = useDashboardPanels();
  const [openForm, setOpenForm] = useState<OpenForm>(null);
  // What the last save or delete did, said under the heading until a form opens again.
  const [outcomeMessage, setOutcomeMessage] = useState<string | null>(null);
  // Where focus goes back to when the form closes: the button that opened it.
  const returnFocusTo = useRef<string | null>(null);

  function open(form: Exclude<OpenForm, null>, openerId: string) {
    returnFocusTo.current = openerId;
    setOutcomeMessage(null);
    setOpenForm(form);
  }

  function close() {
    setOpenForm(null);
    const openerId = returnFocusTo.current;
    // After the refresh has put the list back: the opener may have been re-rendered.
    requestAnimationFrame(() => {
      const opener = openerId ? document.getElementById(openerId) : null;
      (opener ?? document.getElementById('add-saved-talk-button'))?.focus();
    });
  }

  // The talk being edited, or null for a new one. A talk deleted by the refresh closes the panel.
  const editingRow = openForm && openForm !== 'new' ? savedTalks.find((savedTalk) => savedTalk.id === openForm) ?? null : null;
  const isPanelOpen = openForm === 'new' || editingRow !== null;

  return (
    <section aria-labelledby="saved-talks-heading">
      <div className="flex items-center justify-between gap-4 min-h-10">
        <h2 id="saved-talks-heading" className={agendaHeading}>Saved talks</h2>
        <button
          id="add-saved-talk-button"
          type="button"
          onClick={() => open('new', 'add-saved-talk-button')}
          aria-label="Add a talk to propose later"
          className={secondaryButton}
        >
          Add a talk
        </button>
      </div>
      <p className="mt-2 text-sm text-white/60">Only you can see these until you propose them.</p>
      {outcomeMessage && <p role="status" className="mt-2 text-sm text-google-green">{outcomeMessage}</p>}

      {savedTalks.length === 0 ? (
        <p className="mt-4 py-5 border-t border-white/10 text-white/60">
          Keep a talk idea here and propose it when you&rsquo;re ready, to a meetup, DevFest, or both.
        </p>
      ) : (
        <ul className="mt-4">
          {savedTalks.map((savedTalk, index) => (
            <li key={savedTalk.id} style={{ '--row-index': index } as React.CSSProperties} className={agendaRow}>
              <p className="pt-0.5">
                <span className={agendaDateLabel}>{savedTalk.proposedTo.length === 0 ? 'Idea' : 'Proposed'}</span>
                <span className={`${agendaDate} text-white/60`}>{savedTalk.proposedTo.length === 0 ? 'Not sent' : savedTalk.proposedTo.length === 1 ? 'Once' : `${savedTalk.proposedTo.length} times`}</span>
              </p>
              <div className="min-w-0 flex flex-col sm:flex-row sm:items-start gap-4 sm:justify-between">
                <div className="min-w-0">
                  <p className="font-bold leading-snug">{savedTalk.talkTitle}</p>
                  {savedTalk.abstract && <p className="mt-1 text-sm text-white/60 line-clamp-2">{savedTalk.abstract}</p>}
                  {savedTalk.proposedTo.length > 0 && (
                    <p className="mt-2 text-sm text-white/60">Proposed to {savedTalk.proposedTo.join(', ')}</p>
                  )}
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    id={`edit-saved-talk-${savedTalk.id}`}
                    type="button"
                    onClick={() => open(savedTalk.id, `edit-saved-talk-${savedTalk.id}`)}
                    aria-label={`Edit ${savedTalk.talkTitle}`}
                    className={secondaryButton}
                  >
                    Edit
                  </button>
                  <button
                    id={`propose-saved-talk-${savedTalk.id}`}
                    type="button"
                    onClick={() => panels.openPropose(savedTalk.id, `propose-saved-talk-${savedTalk.id}`)}
                    aria-label={`Propose ${savedTalk.talkTitle}`}
                    className={primaryButtonSmall}
                  >
                    Propose
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      {isPanelOpen && (
        <SidePanel
          title={editingRow ? 'Edit saved talk' : 'Add a talk'}
          subtitle="Only you can see it until you propose it."
          onClose={close}
          closeOnBackdrop={false}
          layout="card"
        >
          <SavedTalkEditor
            key={editingRow?.id ?? 'new'}
            savedTalkId={editingRow?.id ?? null}
            initialFields={editingRow ? { talkTitle: editingRow.talkTitle, abstract: editingRow.abstract, audience: editingRow.audience } : { talkTitle: '', abstract: '', audience: '' }}
            proposedCount={editingRow?.proposedTo.length ?? 0}
            onDone={(outcome) => {
              setOutcomeMessage(outcome === 'saved' ? 'Talk saved. Nothing has been sent.' : 'Talk deleted.');
              close();
            }}
            onCancel={close}
          />
        </SidePanel>
      )}
    </section>
  );
}
