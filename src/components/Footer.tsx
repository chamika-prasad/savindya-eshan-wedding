import { IconHeart } from './Icons';
import { couple, weddingDateDisplay } from '../weddingData';

export default function Footer() {
  const names = `${couple.bride} & ${couple.groom}`;

  return (
    <footer className="footer">
      <IconHeart />
      <p className="footer-thanks">Thank You!</p>
      <p className="footer-names">{names}</p>
      <p className="footer-meta">
        {names} · {weddingDateDisplay}
      </p>
    </footer>
  );
}
