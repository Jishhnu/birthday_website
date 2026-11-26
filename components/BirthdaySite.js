'use client';
import { useRef, useState } from 'react';
import ConfettiProvider, { useBurst } from './Confetti';
import IntroReel from './IntroReel';
import Nav from './Nav';
import Hero from './Hero';
import Episodes from './Episodes';
import Gallery from './Gallery';
import Journey from './Journey';
import Surprises from './Surprises';
import Letter from './Letter';
import Footer from './Footer';
import { SECRET_TEXT, SECRET_TITLE } from '@/lib/data';

function Site() {
  const burst = useBurst();
  const reel = useRef(null);
  const [secret, setSecret] = useState(false);

  return (
    <>
      <IntroReel
        ref={reel}
        onFinish={() => {
          window.scrollTo(0, 0);
          burst(window.innerWidth / 2, window.innerHeight * 0.4, 90);
        }}
      />

      <Nav
        onReel={() => reel.current?.play()}
        onSecret={() => {
          setSecret(true);
          burst(window.innerWidth / 2, window.innerHeight * 0.4, 100);
        }}
      />

      <Hero />
      <Episodes />
      <Gallery />
      <Journey />
      <Surprises />
      <Letter />
      <Footer />

      <div
        id="sm"
        style={{ display: secret ? 'flex' : 'none' }}
        onClick={(e) => {
          if (e.target.id === 'sm') setSecret(false);
        }}
      >
        <div id="sc">
          <button id="sx" onClick={() => setSecret(false)}>✕</button>
          <h3 className="serif" id="sh3">{SECRET_TITLE}</h3>
          <div id="sb"><p>{SECRET_TEXT}</p></div>
        </div>
      </div>
    </>
  );
}

export default function BirthdaySite() {
  return (
    <ConfettiProvider>
      <Site />
    </ConfettiProvider>
  );
}
