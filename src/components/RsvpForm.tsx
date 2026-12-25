import { useState } from 'react';
import type { FormEvent } from 'react';
import { IconEnvelope, IconHeart } from './Icons';
import { guestNamesByCode } from '../rsvpGuests';
import { isRsvpConfigured, submitRsvp } from '../rsvpSubmit';
import type { Attending } from '../rsvpSubmit';
import { rsvpConfig } from '../weddingData';

type Status = 'asking' | 'submitting' | 'done';

function getInvitation(): { code: string; name: string } | null {
  const code = new URLSearchParams(window.location.search).get('code')?.trim().toUpperCase();
  const name =
    code && Object.prototype.hasOwnProperty.call(guestNamesByCode, code)
      ? guestNamesByCode[code]
      : undefined;
  return code && name ? { code, name } : null;
}

export default function RsvpForm() {
  const [attending, setAttending] = useState<Attending | null>(null);
  const [status, setStatus] = useState<Status>('asking');
  const [submitError, setSubmitError] = useState<string | null>(null);
  const invitation = getInvitation();

  if (!invitation) {
    return (
      <div className="rsvp-panel">
        <p className="rsvp-panel-title">Invitation code not found</p>
        <p className="rsvp-panel-body">
          Please check that you opened the RSVP link sent with your invitation.
        </p>
      </div>
    );
  }

  if (status === 'done') {
    return (
      <div className="rsvp-panel">
        <IconHeart />
        <p className="rsvp-panel-title">Thank you, {invitation.name}!</p>
        <p className="rsvp-panel-body">Thank you for your response.</p>
      </div>
    );
  }

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!attending || status === 'submitting') return;

    setStatus('submitting');
    setSubmitError(null);
    try {
      await submitRsvp({
        code: invitation.code,
        fullName: invitation.name,
        attending,
      });
      setStatus('done');
    } catch (error) {
      setStatus('asking');
      setSubmitError(
        error instanceof Error && !isRsvpConfigured()
          ? 'RSVP submission is not set up yet. Please contact the couple.'
          : 'We couldn’t send your response. Please check your connection and try again.'
      );
    }
  };
  const submissionConfigured = isRsvpConfigured();

  return (
    <form className="rsvp-form" onSubmit={send} noValidate>
      <div className="rsvp-step">
        <p className="step-title">Will you join us, {invitation.name}?</p>
        <div className="choices" role="group" aria-label="Will you attend?">
          <label className="choice">
            <input
              type="radio"
              name="attending"
              value="yes"
              checked={attending === 'yes'}
              onChange={() => setAttending('yes')}
            />
            <span className="choice-box">
              <IconHeart className="choice-icon" />
              <span className="choice-title">{rsvpConfig.options.attendingYes}</span>
              <span className="choice-sub">I’ll be there</span>
            </span>
          </label>

          <label className="choice">
            <input
              type="radio"
              name="attending"
              value="no"
              checked={attending === 'no'}
              onChange={() => setAttending('no')}
            />
            <span className="choice-box">
              <IconEnvelope className="choice-icon" />
              <span className="choice-title">{rsvpConfig.options.attendingNo}</span>
              <span className="choice-sub">Sadly can’t make it</span>
            </span>
          </label>
        </div>
      </div>

      {submitError && (
        <p className="form-error" role="alert">
          {submitError}
        </p>
      )}

      {!submissionConfigured && (
        <p className="form-error" role="status">
          RSVP submission is not set up yet. Please contact the couple.
        </p>
      )}

      <button
        className="btn btn--solid rsvp-submit"
        type="submit"
        disabled={!attending || status === 'submitting' || !submissionConfigured}
      >
        {status === 'submitting' ? 'Sending…' : 'Send RSVP'}
      </button>
    </form>
  );
}
