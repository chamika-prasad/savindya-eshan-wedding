import Reveal from './Reveal';
import RsvpForm from './RsvpForm';

export default function RSVP() {
  return (
    <section className="section section--peach" id="rsvp">
      <div className="section-inner rsvp">
        <Reveal>
          <RsvpForm />
        </Reveal>
      </div>
    </section>
  );
}
