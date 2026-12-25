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

export default function App() {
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
