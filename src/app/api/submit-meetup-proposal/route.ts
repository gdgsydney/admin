import { NextRequest, NextResponse } from 'next/server';
import { gdgSiteCorsHeaders } from '@/lib/gdgSiteOrigins';
import { claimMeetupProposalSlot, type MeetupProposalAllowance } from '@/lib/meetupProposalLimits';
import { fileMeetupProposal, validateMeetupProposal, type MeetupProposalFields } from '@/lib/proposalFiling';

// Talk proposals for GDG Sydney's monthly meetups, from the /speak form on gdgsydney.com
// (a separate, static Astro site). Stage 5 of the "One GDG Sydney Site" plan in PM.md:
// meetup proposals go through this app like the CfS does, instead of a Google Sheet.
//
// The form posts across domains, so this route answers CORS for the GDG Sydney site only.
// Writes go through the Admin SDK into `meetupProposals`, which has no client create path
// in firestore.rules.

function corsHeaders(origin: string | null): Record<string, string> {
  return gdgSiteCorsHeaders(origin, 'POST, OPTIONS');
}

export function OPTIONS(request: NextRequest) {
  const headers = corsHeaders(request.headers.get('origin'));
  return new NextResponse(null, { status: Object.keys(headers).length ? 204 : 403, headers });
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  const headers = corsHeaders(origin);
  // Proposals come from the form, sent by the person. Browsers always send Origin on this
  // cross-origin POST, so a request without one is a script or an agent posting directly.
  // Origin can be faked outside a browser, so this only stops the simple ones; the rate limits
  // below cover the rest. The message is written for an agent to act on.
  if (!origin) {
    return NextResponse.json(
      { message: 'Proposals can only be sent from the form at https://gdgsydney.com/speak, by the person proposing the talk.' },
      { status: 403 }
    );
  }
  // A browser on any other site is refused outright.
  if (!Object.keys(headers).length) {
    return NextResponse.json({ message: 'Not allowed.' }, { status: 403 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: 'Invalid request.' }, { status: 400, headers });
  }

  // Honeypot: a field people never see. Anything in it is a bot, so pretend it worked
  // and store nothing, rather than teaching it what got it caught.
  if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim()) {
    return NextResponse.json({ ok: true }, { status: 201, headers });
  }

  let proposal: MeetupProposalFields;
  try {
    proposal = validateMeetupProposal(body);
  } catch (err) {
    return NextResponse.json(
      { message: err instanceof Error ? err.message : 'Invalid request.' },
      { status: 400, headers }
    );
  }

  // Public and unauthenticated, so limited per address and site-wide;
  // see src/lib/meetupProposalLimits.ts.
  let allowance: MeetupProposalAllowance;
  try {
    allowance = await claimMeetupProposalSlot(proposal.email);
  } catch (err) {
    console.error('Rate limit check failed for meetup proposal:', proposal.email, err);
    return NextResponse.json(
      { message: "We couldn't save your proposal. Please try again in a moment." },
      { status: 500, headers }
    );
  }
  if (!allowance.allowed) {
    return NextResponse.json(
      {
        message:
          "We've had a lot of proposals in a short time, from this address or from everyone. Please try again later, or email hello@gdgsydney.com.",
        retryAfterSeconds: allowance.retryAfterSeconds,
      },
      { status: 429, headers: { ...headers, 'Retry-After': String(allowance.retryAfterSeconds) } }
    );
  }

  try {
    // The bcc on the confirmation is how organisers hear about new proposals. One marked
    // via: 'webmcp' was filled in by the /speak page's WebMCP tool, so it is filed under its
    // own source for organisers to tell apart. A hint, not proof: an agent driving the form
    // like a person looks like the form.
    const source = body.via === 'webmcp' ? 'webmcp' : 'gdgsydney.com/speak';
    await fileMeetupProposal(proposal, source);
  } catch (err) {
    console.error('Firestore write failed for meetup proposal:', proposal.email, err);
    return NextResponse.json(
      { message: "We couldn't save your proposal. Please try again in a moment." },
      { status: 500, headers }
    );
  }

  return NextResponse.json({ ok: true }, { status: 201, headers });
}
