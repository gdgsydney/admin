// Accept, then send the acceptance email, for Accept's "Email them the acceptance now"
// (DecisionButtons.tsx). Two server actions run in turn rather than one combined action, so
// each keeps its own checks and records; if the email fails the acceptance stands, the card
// shows "Accepted, not emailed", and its Send email button is the retry.

type ActionResult = { error?: string };

export async function acceptThenEmail(
  accept: () => Promise<ActionResult>,
  sendEmail: (() => Promise<ActionResult>) | null
): Promise<ActionResult> {
  const accepted = await accept();
  if (accepted.error || !sendEmail) return accepted;
  const sent = await sendEmail();
  if (sent.error) return { error: `Accepted, but the acceptance email didn't go out. ${sent.error}` };
  return {};
}
