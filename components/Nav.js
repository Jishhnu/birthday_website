'use client';
import { useEffect, useRef, useState } from 'react';
import { NAME } from '@/lib/data';

export default function Nav({ onReel, onSecret }) {
  const [solid, setSolid] = useState(false);
  const taps = useRef(0);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Tapping the title 5 times reveals the secret.
  const tapTitle = () => {
    taps.current += 1;
    if (taps.current >= 5) {
      taps.current = 0;
      onSecret();
    }
  };

  return (
    <nav className={solid ? 's' : ''}>
      <b onClick={tapTitle}>For <span>{NAME}</span></b>
      <div>
        <a href="#story">Story</a>
        <a href="#gallery">Gallery</a>
        <a href="#letter">Letter</a>
        <a
          href="#"
          id="reel"
          onClick={(e) => {
            e.preventDefault();
            onReel();
          }}
        >
          ▶ Reel
        </a>
      </div>
    </nav>
  );
}
