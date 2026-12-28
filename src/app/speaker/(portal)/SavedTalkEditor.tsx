'use client';

import { useCallback, useRef, useState, useTransition, type FormEvent } from 'react';
import FormattingHelp from '@/components/FormattingHelp';
import { useRouter } from 'next/navigation';
import Alert from '@/components/Alert';
import { FormProgress, SidePanelBody, SidePanelFooter, useSidePanelForm } from '@/components/SidePanel';
import { errorClass, hintClass, inputError, inputNormal, labelClass } from '@/lib/formStyles';
import { findSavedTalkError, SAVED_TALK_LIMITS, type SavedTalkFields } from '@/lib/portalLabels';
import { deleteSavedTalk, saveTalkForLater } from './actions';
import { dangerButton, dangerOutlineButton, primaryButton, secondaryButton } from './portalStyles';

interface SavedTalkEditorProps {
  // Null for a new talk.
  savedTalkId: string | null;
  initialFields: SavedTalkFields;
  // Where it has been proposed, to explain that those proposals won't change.
  proposedCount: number;
  // Called after a save or a delete, once the dashboard has been asked to refresh, with what
  // happened, for the section to say. The panel then plays its exit and closes through onCancel.
  onDone: (outcome: 'saved' | 'deleted') => void;
  onCancel: () => void;
}

// The saved-talk form, opened in a side panel on the dashboard (SavedTalksSection) to add a
// talk or edit one. The panel opens focused on its title field (data-autofocus). The fields
// scroll; the progress bar and buttons stay at the bottom of the panel. Saving or deleting refreshes the dashboard around it rather than leaving the page.
export default function SavedTalkEditor({ savedTalkId, initialFields, proposedCount, onDone, onCancel }: SavedTalkEditorProps) {
  const router = useRouter();
  const [fields, setFields] = useState<SavedTalkFields>(initialFields);
  const [isConfirmingDelete, setIsConfirmingDelete] = useState(false);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [titleError, setTitleError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const dismissAlert = useCallback(() => setAlertMessage(null), []);
  const titleInput = useRef<HTMLInputElement>(null);
  // Closing with something typed asks first (SidePanel); a save or delete closes it anyway.
  const [hasEdits, setHasEdits] = useState(false);
  const { requestClose, dismiss } = useSidePanelForm({ isBusy: isPending, hasUnsavedChanges: hasEdits }, onCancel);

  const filledCount = [fields.talkTitle, fields.abstract, fields.audience].filter((value) => value.trim()).length;

  function update(key: keyof SavedTalkFields, value: string) {
    setFields((previous) => ({ ...previous, [key]: value }));
    if (key === 'talkTitle') setTitleError(null);
  }

  function handleSave(event: FormEvent) {
    event.preventDefault();
    setAlertMessage(null);
    if (!fields.talkTitle.trim()) {
      setTitleError('Give the talk a title to save it.');
      titleInput.current?.focus();
      return;
    }
    const problem = findSavedTalkError(fields);
    if (problem) {
      setAlertMessage(problem);
      return;
    }
    startTransition(async () => {
      const result = await saveTalkForLater(savedTalkId, fields);
      if ('error' in result) setAlertMessage(result.error);
      else {
        router.refresh();
        onDone('saved');
        dismiss();
      }
    });
  }

  function handleDelete() {
    if (!savedTalkId) return;
    setAlertMessage(null);
    startTransition(async () => {
      const result = await deleteSavedTalk(savedTalkId);
      if (result.error) {
        setAlertMessage(result.error);
        setIsConfirmingDelete(false);
      } else {
        router.refresh();
        onDone('deleted');
        dismiss();
      }
    });
  }

  return (
    <>
      <form onSubmit={handleSave} onChange={() => setHasEdits(true)} noValidate className="flex-1 min-h-0 flex flex-col">
        <SidePanelBody>
          <div className="space-y-6">
            <div>
              <label htmlFor="saved-title" className={labelClass}>
                Title <span className="text-google-red-light" aria-hidden="true">*</span>
              </label>
              <input
                ref={titleInput}
                data-autofocus
                id="saved-title"
                value={fields.talkTitle}
                required
                maxLength={SAVED_TALK_LIMITS.talkTitle}
                aria-invalid={titleError ? true : undefined}
                aria-describedby={titleError ? 'saved-title-error' : undefined}
                onChange={(event) => update('talkTitle', event.target.value)}
                className={titleError ? inputError : inputNormal}
              />
              {titleError && <p id="saved-title-error" className={errorClass}>{titleError}</p>}
            </div>
            <div>
              <label htmlFor="saved-abstract" className={labelClass}>Abstract</label>
              <textarea id="saved-abstract" rows={5} value={fields.abstract} maxLength={SAVED_TALK_LIMITS.abstract} aria-describedby="saved-abstract-hint saved-abstract-format" onChange={(event) => update('abstract', event.target.value)} className={`${inputNormal} resize-y`} />
              <p id="saved-abstract-hint" className={hintClass}>
                What the session is about and what people take away. {fields.abstract.length} of {SAVED_TALK_LIMITS.abstract} characters.
              </p>
              <FormattingHelp id="saved-abstract-format" label="talk abstract" value={fields.abstract} />
            </div>
            <div>
              <label htmlFor="saved-audience" className={labelClass}>Who is it for?</label>
              <textarea id="saved-audience" rows={3} value={fields.audience} maxLength={SAVED_TALK_LIMITS.audience} aria-describedby="saved-audience-hint saved-audience-format" onChange={(event) => update('audience', event.target.value)} className={`${inputNormal} resize-y`} />
              <p id="saved-audience-hint" className={hintClass}>Optional. The level and background you have in mind.</p>
              <FormattingHelp id="saved-audience-format" label="target audience" value={fields.audience} />
            </div>

            {proposedCount > 0 && (
              <p className="text-sm text-white/60 leading-relaxed">
                You&rsquo;ve proposed this talk {proposedCount === 1 ? 'once' : `${proposedCount} times`}. Changes here are for
                future proposals; the ones already sent stay as they were.
              </p>
            )}
          </div>
        </SidePanelBody>

        {/* Only the title is required, but a saved talk is ready to propose once all three are in. */}
        <SidePanelFooter progress={<FormProgress done={filledCount} total={3} label="Filled in" />}>
          <button type="submit" disabled={isPending} aria-label="Save this talk" className={primaryButton}>
            {isPending ? 'Saving…' : 'Save talk'}
          </button>
          <button type="button" disabled={isPending} onClick={requestClose} aria-label={savedTalkId ? 'Cancel editing this talk' : 'Cancel adding a talk'} className={secondaryButton}>
            Cancel
          </button>
          {savedTalkId && (
            <span className="sm:ml-auto flex flex-wrap gap-3">
              {isConfirmingDelete ? (
                <>
                  <button type="button" disabled={isPending} onClick={handleDelete} aria-label="Yes, delete this saved talk" className={dangerButton}>
                    Yes, delete it
                  </button>
                  <button type="button" disabled={isPending} onClick={() => setIsConfirmingDelete(false)} aria-label="Keep this saved talk" className={secondaryButton}>
                    Keep it
                  </button>
                </>
              ) : (
                <button type="button" disabled={isPending} onClick={() => setIsConfirmingDelete(true)} aria-label="Delete this saved talk" className={dangerOutlineButton}>
                  Delete
                </button>
              )}
            </span>
          )}
        </SidePanelFooter>
      </form>
      {alertMessage && <Alert message={alertMessage} onDismiss={dismissAlert} />}
    </>
  );
}
