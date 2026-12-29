import Reveal from './Reveal';
import { IconPin, IconArrow } from './Icons';
import { venue } from '../weddingData';

export default function Venue() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    venue.mapEmbedQuery
  )}&output=embed`;

  return (
    <section className="section section--cream" id="venue">
      <div className="section-inner venue-grid">
        <Reveal className="venue-info">
          <span className="eyebrow">The Venue</span>
          <h2 className="venue-name">{venue.name}</h2>
          <p className="venue-hall">{venue.hall}</p>
          <p className="venue-address">
            <IconPin style={{ width: 15, height: 15, verticalAlign: '-2px', marginRight: 6 }} />
            {venue.addressLine}
          </p>
        </Reveal>

        <Reveal className="venue-photo">
          <img src="/vinrich-lake-resort.jpeg" alt={`${venue.name}`} />
        </Reveal>

        <Reveal className="map-frame">
          <iframe
            src={mapSrc}
            title={`Map to ${venue.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </Reveal>

        <Reveal className="venue-actions">
          <a
            className="btn btn--dark"
            href={venue.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get Directions <IconArrow style={{ width: 15, height: 15 }} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
