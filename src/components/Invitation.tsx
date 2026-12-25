import Reveal from './Reveal';
import { IconHeartSolid } from './Icons';
import { couple, weddingDateDisplay, ceremonyTimeDisplay, venue } from '../weddingData';

export default function Invitation() {
  return (
    <section className="section section--cream">
      <div className="section-inner invitation-card">
        <Reveal>
          <span className="eyebrow">The Invitation</span>
          <p className="section-lede" style={{ margin: '0 auto' }}>
            With hearts full of joy, we invite you to witness the beginning
            of our forever.
          </p>

          <h2 className="invitation-names">
            {couple.bride}
            <span className="amp">&amp;</span>
            {couple.groom}
          </h2>

          <div className="divider">
            <span className="line" />
            <IconHeartSolid />
            <span className="line right" />
          </div>

          <p className="section-lede" style={{ margin: '0 auto' }}>
            request the pleasure of your company at our wedding
            on <strong>{weddingDateDisplay}</strong>, {ceremonyTimeDisplay}, at the{' '}
            <strong>{venue.hall}</strong>, <strong>{venue.name}</strong>, {venue.city}.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
