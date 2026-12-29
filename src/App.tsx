import { useState } from 'react';
import FloatingHearts from './components/FloatingHearts';
import MusicToggle from './components/MusicToggle';
import Cover from './components/Cover';
import Invitation from './components/Invitation';
// import Countdown from './components/Countdown';
// import Slideshow from './components/Slideshow';
import Timeline from './components/Timeline';
import Venue from './components/Venue';
import RSVP from './components/RSVP';
import Footer from './components/Footer';
import UserList from './components/UserList';

function InvitationPage() {
  const [opened, setOpened] = useState(false);

  return (
    <>
      {/* One drift layer for the whole invitation — cover and every section
          below it — rather than per-section instances. */}
      <FloatingHearts count={10} className="hearts--global" />
      <MusicToggle />

      <Cover hidden={opened} onOpen={() => setOpened(true)} />

      {opened && (
        <main>
          <Invitation />
          <section className="section section--cream couple-photo-section">
            <div className="section-inner">
              <img src="/eshan-savindya.jpeg" alt="Eshan and Savindya together" />
            </div>
          </section>
          {/* <Countdown /> */}
          {/* <Slideshow /> */}
          <Timeline />
          <Venue />
          <RSVP />
          <Footer />
        </main>
      )}
    </>
  );
}

export default function App() {
  return window.location.pathname.replace(/\/+$/, '') === '/user-list' ? (
    <UserList />
  ) : (
    <InvitationPage />
  );
}
