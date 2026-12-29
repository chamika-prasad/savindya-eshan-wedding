// ─────────────────────────────────────────────────────────────
// Edit everything about the invitation from this one file.
// No need to touch component code for day-to-day changes.
//
// Every value below is type-checked: if you misspell a field or
// forget one, `npm run typecheck` tells you before you deploy.
// ─────────────────────────────────────────────────────────────

export interface Couple {
  bride: string;
  groom: string;
}

export interface Venue {
  name: string;
  /** The room within the venue, e.g. 'Diamond Ball Room'. */
  hall: string;
  city: string;
  addressLine: string;
  /** Free-text query used to build the embedded Google Map. */
  mapEmbedQuery: string;
  mapsDirectionsUrl: string;
}

export interface Slide {
  /** Path under /public, e.g. '/1.jpeg'. `null` shows a placeholder frame. */
  photoSrc: string | null;
  caption: string;
}

/** Pick any of these for a timeline entry's `icon`. */
export type TimelineIcon =
  | 'glass'
  | 'rings'
  | 'camera'
  | 'cake'
  | 'music'
  | 'sparkles'
  | 'clock';

export interface TimelineEntry {
  time: string;
  title: string;
  detail: string;
  icon: TimelineIcon;
}

/**
 * Wiring for the RSVP form. Replies are posted straight to a Google Form,
 * which drops each one as a row in a Google Sheet (File → Download →
 * Microsoft Excel, if you want it as a spreadsheet).
 *
 * See the "Collecting RSVPs" section of the README for setup instructions.
 */
export interface RsvpConfig {
  endpoint: string | null;
  /** Google Form entry IDs for the code, guest name, and attendance questions. */
  fields: {
    code: string;
    fullName: string;
    attending: string;
  };
  /** Guest-facing labels. Google Forms stores the corresponding "yes" or "no". */
  options: {
    attendingYes: string;
    attendingNo: string;
  };
}

export const couple: Couple = {
  bride: 'Savindya',
  groom: 'Eshan',
};

// ISO string used by the countdown + "add to calendar" links.
// Kept in Asia/Colombo local time (+05:30).
export const weddingDateISO = '2027-01-22T09:00:00+05:30';
export const weddingDateDisplay = 'Friday, 22nd January 2027';
export const ceremonyTimeDisplay = '9.00 AM onwards';

// Heading above the countdown clock. Some alternatives if you'd like a
// different tone: 'Until we become one', 'Until we step onto the poruwa',
// 'Until we take each other’s hands', 'Counting down to forever'.
export const countdownTitle = 'Until we begin forever';

export const venue: Venue = {
  name: 'Vinrich Lake Resort',
  hall: 'Lakewood Chateau Ballroom',
  city: 'Piliyandala',
  addressLine: 'No. 18/3, Duwawatta Road, Madapatha, Piliyandala 10300, Sri Lanka',
  mapEmbedQuery: 'Vinrich Lake Resort Piliyandala',
  mapsDirectionsUrl:
    ' https://maps.app.goo.gl/1q3tsHWRonPWnzze6?g_st=iw',
}

export const rsvpDeadlineDisplay = '15th January 2027';

// ── RSVP form wiring ─────────────────────────────────────────────
// Set these using the Google Form's formResponse URL and the entry IDs for
// its Code, Name, and Attendance questions. See README → "Collecting RSVPs".
export const rsvpConfig: RsvpConfig = {
  endpoint: 'https://docs.google.com/forms/d/e/1FAIpQLSdlRJP3FcM23QIjVHK-IzDX5RnE0ilR-p1pSXVEloNazyncPg/formResponse',

  fields: {
    code: 'entry.2042312834', // ← question 1: Invitation code
    fullName: 'entry.1652404721', // ← question 2: Guest name
    attending: 'entry.1482460186', // ← question 3: Will you attend?
  },

  // These strings must match the Google Form choices exactly.
  options: {
    attendingYes: 'Joyfully accepts',
    attendingNo: 'Regretfully declines',
  },
};

// Cover / hero photo — fills the whole entrance screen behind the names.
// Drop a file into /public (e.g. public/cover.jpeg) and point to it here.
// Set to null to use the illustrated placeholder.
// Tip: a portrait/vertical shot with the couple near the centre works best,
// since the photo is cropped to fill the screen on phones.
export const coverPhotoSrc: string | null = '/cover.jpeg';

// Optional second cover photo used only on landscape screens (desktop,
// laptop, phone turned sideways).
//
// A portrait photo has to be blown up a long way to fill a wide screen,
// which looks zoomed in and soft — so give this a WIDE (landscape) photo
// and the cover stays sharp on both. Set to null to use coverPhotoSrc
// everywhere.
export const coverPhotoWideSrc: string | null = '/cover_desktop.jpg';

// The small line above the names on the entrance screen.
export const coverTagline = "We're getting married";

// Background music. Drop an audio file into /public (e.g. public/music.mp3)
// and point to it here. Set to null to hide the music button entirely.
// It starts on load where the browser allows it, and otherwise on the
// guest's first tap. Either way they can switch it off with the button.
export const musicSrc: string | null = '/music.mp3';
export const musicTitle = 'Wedding music';
/** Playback volume, 0 to 1. Background music should sit under the moment. */
export const musicVolume = 0.55;

// Engagement slideshow. Add as many as you like — same pattern as above.
export const engagementSlides: readonly Slide[] = [
  { photoSrc: '/8.jpeg', caption: 'The Engagement' },
  { photoSrc: '/1.jpeg', caption: 'Our first trip together' },
  { photoSrc: '/3.jpeg', caption: 'Awrudu at University' },
  { photoSrc: '/4.jpeg', caption: 'Last day at University' },
  { photoSrc: '/5.jpeg', caption: 'Batch Photo Day at University' },
  { photoSrc: '/6.jpeg', caption: 'The sea & us' },
  { photoSrc: '/7.jpeg', caption: 'Our Graduation Day' },
];

// Heading above the photo slideshow. Alternatives: 'The years in between',
// 'Where it all began', 'From then to now', 'Long before the poruwa'.
export const ourStoryTitle = 'How we got here';

// One entry per paragraph — add or remove lines freely.
export const ourStory: readonly string[] = [
  'We first met at university in 2020, being in the same batch. It wasn’t love at first sight, but by the second sight, we were falling for each other 🤭❤️',
  'Eshan’s first move? Becoming Savindya’s dance partner at a university event 😂 And from then on, we started doing almost everything together.',
  'Somehow, we became lovers and best friends at the same time — sharing laughter, tears, dreams, responsibilities, and countless memories.',
  'Now, we’re ready to begin our forever. ❤️',
  'We can’t wait to celebrate our love with the people who mean the most to us. ✨',
];

// Real clock times — the order and gaps are information the guest needs.
export const timeline: readonly TimelineEntry[] = [
  { time: '09.00 AM', title: 'Guest Arrival', detail: 'Welcome drinks by the banquet hall', icon: 'glass' },
  { time: '09.30 AM', title: 'Poruwa Ceremony', detail: 'Traditional ceremony under the poruwa', icon: 'rings' },
  { time: '11.00 AM', title: 'Photographs', detail: 'Family portraits & well-wishing', icon: 'camera' },
  { time: '12.00 PM', title: 'Lunch & Dancing', detail: 'Buffet lunch, bar opens, dance floor live', icon: 'music' },
  { time: '04.00 PM', title: 'Send-off', detail: 'Sparkler farewell for the newlyweds', icon: 'sparkles' },
];
