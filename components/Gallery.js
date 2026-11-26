'use client';
import { useState } from 'react';
import Reveal from './Reveal';
import { GALLERY, photo } from '@/lib/data';

export default function Gallery() {
  const [open, setOpen] = useState(null);

  return (
    <section id="gallery">
      <Reveal className="sh">
        <div className="eye">Added · Every glance</div>
        <h2 className="serif">Our gallery</h2>
      </Reveal>

      <Reveal className="gal">
        {GALLERY.map((g, i) => (
          <div
            key={i}
            className="g"
            style={{
              aspectRatio: g.ratio,
              backgroundImage: `url(${photo(g.photo)})`,
              backgroundPosition: 'center 25%',
            }}
            onClick={() => setOpen(g.photo)}
          />
        ))}
      </Reveal>
      <div className="note" />

      <div className="ovl" id="lbo" style={{ display: open ? 'flex' : 'none' }} onClick={() => setOpen(null)}>
        <div className="x">✕</div>
        {open && <div id="lbi" style={{ backgroundImage: `url(${photo(open)})` }} />}
      </div>
    </section>
  );
}
