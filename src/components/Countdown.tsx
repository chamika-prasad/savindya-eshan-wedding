import Reveal from './Reveal';
import { useCountdown } from '../hooks';
import { weddingDateISO, couple, countdownTitle } from '../weddingData';

interface Unit {
  label: string;
  value: number;
}

export default function Countdown() {
  const { days, hours, minutes, seconds, isPast } = useCountdown(weddingDateISO);

  const units: Unit[] = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Minutes', value: minutes },
    { label: 'Seconds', value: seconds },
  ];

  return (
    <section className="section section--peach">
      <div className="section-inner" style={{ textAlign: 'center' }}>
        <Reveal>
          <span className="eyebrow">Counting Down</span>
          <h2 className="section-title" style={{ margin: '0 auto' }}>
            {isPast ? `${couple.bride} & ${couple.groom} are married!` : countdownTitle}
          </h2>

          {!isPast && (
            <div className="countdown-grid" role="timer" aria-live="polite">
              {units.map((u) => (
                <div className="countdown-unit" key={u.label}>
                  <span className="countdown-number">{String(u.value).padStart(2, '0')}</span>
                  <span className="countdown-label">{u.label}</span>
                </div>
              ))}
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
