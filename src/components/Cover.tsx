import { IconHeart } from './Icons';
import {
  couple,
  weddingDateDisplay,
  coverPhotoSrc,
  coverPhotoWideSrc,
  coverTagline,
} from '../weddingData';

export interface CoverProps {
  onOpen: () => void;
  hidden: boolean;
}

export default function Cover({ onOpen, hidden }: CoverProps) {
  return (
    <section className={`cover ${hidden ? 'is-hidden' : ''}`} aria-hidden={hidden}>
      {coverPhotoSrc ? (
        /* The browser picks the wide photo on landscape screens and the
           portrait one otherwise, so neither gets blown up to fit. */
        <picture className="cover-picture">
          {coverPhotoWideSrc && (
            <source media="(min-aspect-ratio: 1/1)" srcSet={coverPhotoWideSrc} />
          )}
          <img
            className={`cover-photo ${coverPhotoWideSrc ? 'has-wide' : ''}`}
            src={coverPhotoSrc}
            alt={`${couple.bride} and ${couple.groom}`}
            // This is the first thing a guest sees — it goes to the front of
            // the queue, ahead of the slideshow photos and the music file.
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      ) : (
        <div className="cover-fallback" aria-hidden="true">
          <IconHeart />
        </div>
      )}

      <div className="cover-scrim" aria-hidden="true" />

      <div className="cover-content">
        <span className="cover-eyebrow">{coverTagline}</span>

        <h1 className="cover-names">
          <span className="cover-name">{couple.bride}</span>
          <span className="amp">&amp;</span>
          <span className="cover-name">{couple.groom}</span>
        </h1>

        <p className="cover-date">{weddingDateDisplay}</p>

        <div className="cover-cta">
          <button className="btn btn--solid" onClick={onOpen}>
            Open Invitation
          </button>
        </div>
      </div>
    </section>
  );
}
