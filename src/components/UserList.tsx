import { useState } from 'react';
import { guestNamesByCode } from '../rsvpGuests';
import { IconCheck, IconCopy, IconSearch } from './Icons';

const invitationUrl = 'https://savindya-eshan-wedding.vercel.app';

function createInvitationMessage(code: string, name: string): string {
  const firstName = name.trim().split(/\s+/)[0] ?? name;

  return `*Dear ${firstName}* ❤️

With great joy, we invite you to celebrate our special day with us! 💍✨

📅 *Friday, 22nd January 2027*
📍 *Lakewood Chateau Ballroom Piliyandala*
⏰ *9:00 AM onwards*

Please RSVP here:
🔗 ${invitationUrl}?code=${encodeURIComponent(code)}

Kindly RSVP on or before *10th January 2027*.

We would be truly delighted to have you with us as we begin this beautiful journey together. ❤️`;
}

export default function UserList() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [copyErrorCode, setCopyErrorCode] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const copyInvitation = async (code: string, name: string) => {
    setCopiedCode(null);
    setCopyErrorCode(null);

    try {
      await navigator.clipboard.writeText(createInvitationMessage(code, name));
      setCopiedCode(code);
    } catch {
      setCopyErrorCode(code);
    }
  };

  const normalizedSearch = searchTerm.trim().toLocaleLowerCase();
  const guests = Object.entries(guestNamesByCode).filter(([code, name]) => (
    code.toLocaleLowerCase().includes(normalizedSearch) ||
    name.toLocaleLowerCase().includes(normalizedSearch)
  ));
  const guestCount = Object.keys(guestNamesByCode).length;

  return (
    <main className="user-list-page section section--peach">
      <div className="user-list-inner">
        <header className="user-list-header">
          <div>
            <span className="eyebrow">Wedding invitations</span>
            <h1 className="section-title">Guest list</h1>
            <p className="user-list-intro">
              Find a guest and copy their personalized invitation message.
            </p>
          </div>
          <div className="user-list-count" aria-live="polite">
            <strong>{guests.length}</strong>
            <span>{guests.length === 1 ? 'guest found' : 'guests found'}</span>
          </div>
        </header>

        <section className="user-list-card" aria-label="Guest directory">
          <div className="user-list-toolbar">
            <label htmlFor="guest-search">Search guests</label>
            <div className="user-list-search">
              <IconSearch aria-hidden="true" />
              <input
                id="guest-search"
                type="search"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search by name or code"
              />
            </div>
            <span className="user-list-total">Total: {guestCount}</span>
          </div>

          <div className="user-list-table-wrap">
            <table className="user-list-table">
              <thead>
                <tr>
                  <th scope="col">Invitation code</th>
                  <th scope="col">Guest name</th>
                  <th scope="col" className="user-list-action-heading">Copy</th>
                </tr>
              </thead>
              <tbody>
                {guests.length === 0 && (
                  <tr>
                    <td colSpan={3} className="user-list-empty">
                      <strong>No guests found</strong>
                      <span>Try searching with another name or code.</span>
                    </td>
                  </tr>
                )}
                {guests.map(([code, name]) => (
                  <tr key={code}>
                    <td><span className="user-list-code">{code}</span></td>
                    <td className="user-list-name">{name}</td>
                    <td className="user-list-action">
                      <button
                        className={`user-list-copy${copiedCode === code ? ' is-copied' : ''}`}
                        type="button"
                        aria-label={
                          copiedCode === code
                            ? `Invitation copied for ${name}`
                            : `Copy invitation message for ${name}`
                        }
                        title={copiedCode === code ? 'Copied' : 'Copy invitation message'}
                        onClick={() => void copyInvitation(code, name)}
                      >
                        {copiedCode === code ? (
                          <IconCheck aria-hidden="true" />
                        ) : (
                          <IconCopy aria-hidden="true" />
                        )}
                      </button>
                      {copyErrorCode === code && (
                        <span className="user-list-copy-error" role="alert">
                          Could not copy. Please try again.
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
