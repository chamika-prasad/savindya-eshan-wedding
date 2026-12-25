import { useEffect, useRef, useState } from 'react';
import { IconMusic, IconMusicOff } from './Icons';
import { musicSrc, musicTitle, musicVolume } from '../weddingData';

/** Events that count as "the guest has interacted", unblocking audio. */
const GESTURES = ['pointerdown', 'keydown', 'touchstart'] as const;

/**
 * Background music with a floating play/pause button.
 *
 * Tries to start on load. Browsers block audio that the guest didn't ask
 * for, so when that happens we quietly wait and start on their first tap
 * instead (opening the invitation counts). Once they pause it deliberately,
 * we stay paused — no surprise restarts.
 *
 * If the audio file is missing or won't decode, the button removes itself
 * rather than sitting there doing nothing.
 */
export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const stoppedByUser = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  // Browsers block audio until the guest interacts, so on the cover screen
  // the button just sits there looking switched off. Until it has played
  // once, give it a gentle pulse so it reads as "tap me", not "broken".
  const [hasPlayed, setHasPlayed] = useState(false);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    el.volume = musicVolume;

    const onPlay = () => {
      setPlaying(true);
      setHasPlayed(true);
    };
    const onPause = () => setPlaying(false);
    const onError = () => {
      setPlaying(false);
      setUnavailable(true);
    };

    el.addEventListener('play', onPlay);
    el.addEventListener('pause', onPause);
    el.addEventListener('error', onError);

    // Removes the gesture fallback once it has done its job.
    let releaseGestures = () => {};

    const startOnFirstGesture = () => {
      releaseGestures();
      if (stoppedByUser.current) return;
      void el.play().catch(() => {
        /* still blocked — the button is always there as a manual fallback */
      });
    };

    // Attempt 1: straight away, for browsers that allow it.
    void el.play().catch(() => {
      // Attempt 2: blocked, so wait for the guest to touch the page.
      GESTURES.forEach((evt) =>
        document.addEventListener(evt, startOnFirstGesture, { passive: true })
      );
      releaseGestures = () => {
        GESTURES.forEach((evt) => document.removeEventListener(evt, startOnFirstGesture));
        releaseGestures = () => {};
      };
    });

    return () => {
      el.removeEventListener('play', onPlay);
      el.removeEventListener('pause', onPause);
      el.removeEventListener('error', onError);
      releaseGestures();
    };
  }, []);

  if (!musicSrc || unavailable) return null;

  const toggle = () => {
    const el = audioRef.current;
    if (!el) return;

    if (el.paused) {
      stoppedByUser.current = false;
      void el.play().catch(() => setPlaying(false));
    } else {
      // Remember this, so the gesture fallback doesn't restart it later.
      stoppedByUser.current = true;
      el.pause();
    }
  };

  return (
    <>
      {/* `auto` so the track is ready to start the moment it's allowed to. */}
      <audio ref={audioRef} src={musicSrc} loop preload="auto" />
      <button
        type="button"
        className={`music-toggle ${playing ? 'is-playing' : ''} ${
          !playing && !hasPlayed ? 'is-waiting' : ''
        }`}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? `Turn off ${musicTitle}` : `Turn on ${musicTitle}`}
        title={playing ? `Turn off ${musicTitle}` : `Turn on ${musicTitle}`}
      >
        {playing ? <IconMusic /> : <IconMusicOff />}
      </button>
    </>
  );
}
