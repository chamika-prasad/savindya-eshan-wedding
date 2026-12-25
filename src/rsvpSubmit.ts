import { rsvpConfig } from './weddingData';

export type Attending = 'yes' | 'no';

export interface RsvpAnswers {
  code: string;
  fullName: string;
  attending: Attending;
}

const ENTRY_PATTERN = /^entry\.\d+$/;

function isRealFieldId(id: string): boolean {
  return ENTRY_PATTERN.test(id) && !/^entry\.0+$/.test(id);
}

function fieldIdsAreValid(): boolean {
  const { code, fullName, attending } = rsvpConfig.fields;
  const ids = [code, fullName, attending];
  return ids.every(isRealFieldId) && new Set(ids).size === ids.length;
}

export function isRsvpConfigured(): boolean {
  return Boolean(rsvpConfig.endpoint) && fieldIdsAreValid();
}

export async function submitRsvp(answers: RsvpAnswers): Promise<void> {
  const { endpoint, fields } = rsvpConfig;

  if (!endpoint || !fieldIdsAreValid()) {
    throw new Error(
      'RSVP submission is not configured. Set the Google Form endpoint and three distinct entry IDs in weddingData.ts.'
    );
  }

  const body = new URLSearchParams();
  body.set(fields.code, answers.code);
  body.set(fields.fullName, answers.fullName);
  body.set(fields.attending, answers.attending);

  await fetch(endpoint, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  });
}
