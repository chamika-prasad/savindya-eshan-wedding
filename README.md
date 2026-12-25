# Savindya & Eshan — Wedding Invitation

A single-page, mobile-responsive digital wedding invitation built with
React + TypeScript + Vite. Ready to deploy to Vercel, Cloudflare Pages or Netlify.

## What's inside

- Full-screen cover photo → tap to open the invitation
- Formal invitation wording
- Live countdown to the big day
- Engagement photo slideshow ("Our Story")
- Wedding day timeline with real clock times
- Venue section with an embedded Google Map + "Get Directions" button
- Code-based RSVP form (guest name and attendance) posting to a Google Sheet
- Background music with a play/pause button
- Floating hearts drifting across the whole invitation

## 1. Invitation settings

Open **`src/weddingData.ts`**. It's a plain-English config file — names,
date, venue, timeline, photos, music, and RSVP wiring. Guest invitation codes
and names are managed separately in `src/rsvpGuests.ts`.

## Collecting RSVPs

Edit **`src/rsvpGuests.ts`** to add one unique code and guest name for each
invitee (the file can hold all 400 guests):

```ts
export const guestNamesByCode: Readonly<Record<string, string>> = {
  GM8LXM: 'Manny Guest',
  AB12CD: 'Alex Example',
  // Add the rest of your codes and names here.
};
```

Send each guest a link containing their code in the `code` query parameter,
such as `https://savindya-eshan-wedding.vercel.app/?code=GM8LXM`. Codes are matched without
regard to letter case. The form looks up the name and asks only whether that
person will attend. Submitting sends the code, matched name, and answer to the
Google Form; each will appear as a separate column in its response sheet.

Open `/user-list` on the deployed site to view each guest's code and name and
copy a personalized invitation message with that guest's RSVP link.

### Configure Google Forms submission

Create a Google Form with these three questions, in this order:

1. **Invitation code** — short answer
2. **Guest name** — short answer
3. **Will you attend?** — multiple choice with the exact options `yes` and
   `no` (lowercase)

Link the form to a Google Sheet. Get the entry IDs by using **Get pre-filled
link** in the form, then copy the endpoint ending in `/formResponse` and the
three `entry.NNNNNNN` IDs into `rsvpConfig` in `src/weddingData.ts`. The
website continues to display `Joyfully accepts` and `Regretfully declines`;
the submission code sends `yes` or `no` to match the Google Form choices. The
RSVP submission stays disabled until the endpoint and three distinct entry IDs
are configured.

Google Forms does not expose a readable success response to the browser. Test
both attendance choices and confirm the rows appear in the Sheet before
sending invitations.

The guest list is included in the public website bundle, so anyone who
inspects the site can access its codes and names. Do not treat invitation
codes as secure authentication.

### Add your real photos
Drop image files into the `public/` folder, e.g. `public/cover.jpg`,
`public/engagement-1.jpg`, then point to them in `weddingData.ts`:

```ts
export const coverPhotoSrc: string | null = '/cover.jpg';

export const engagementSlides: readonly Slide[] = [
  { photoSrc: '/engagement-1.jpg', caption: 'The proposal, sunset by the sea' },
  // ...
];
```

Every field is typed, so a typo (`photoSource` instead of `photoSrc`) or a
missing caption is caught before you deploy:

```bash
npm run typecheck
```

### Add your background music

The music button (top-right) needs an audio file. Drop one into `public/`
and point `musicSrc` at it in `src/weddingData.ts`:

```ts
export const musicSrc: string | null = '/music.mp3';
```

Until that file exists the button hides itself automatically, so nothing
looks broken. Set `musicSrc` to `null` if you'd rather have no music at all,
and `musicVolume` (0–1) to change how loud it sits.

The music tries to start as soon as the page loads. Browsers block audio
that the visitor didn't ask for, so when that happens it starts on their
first tap instead — which is the "Open Invitation" button anyway, so in
practice it begins right as the invitation opens. Guests can switch it off
at any time with the button, and it won't restart on them after that.

### About the cover photo

The cover photo fills the entire entrance screen behind the names, so pick a
**portrait/vertical** shot with the couple near the centre. On phones the
image is cropped to fill, and anything near the edges may be cut off.

Until you add real photos, the site shows tasteful placeholder frames so
nothing looks broken.

## 2. Run it locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

## 3. Deploy

Config files for both hosts are included — `vercel.json` and `netlify.toml`.
Whichever you use ignores the other, so you can keep both or delete one.

**Vercel (no branding on the free plan):**
1. Push this folder to a GitHub repo.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo, click Deploy.
3. Settings come from `vercel.json`. Every future `git push` redeploys.

**Cloudflare Pages (no branding, unlimited bandwidth):**
Import the repo, set build command `npm run build` and output directory `dist`.

**Netlify:** import the repo and it reads `netlify.toml`. Note that the free
Starter plan displays a "Powered by Netlify" badge on your site; removing it
requires a paid plan.

**No GitHub? Drag & drop:** run `npm run build`, then drag the generated
`dist` folder onto [app.netlify.com/drop](https://app.netlify.com/drop). Quick,
but you must rebuild and re-drag for *every* change — nothing updates by itself.

Either way, `npm run build` type-checks first, so a broken build fails the
deploy instead of publishing a broken site.

## 4. Customize the look

Colors and type live as CSS variables at the top of `src/styles.css`
(`:root { --forest: #1a4f03; ... }`). Change a value there and it updates
everywhere.
