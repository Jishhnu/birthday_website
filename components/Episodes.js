'use client';
import { useState } from 'react';
import Reveal from './Reveal';
import { EPISODES, photo } from '@/lib/data';

export default function Episodes() {
  const [open, setOpen] = useState(null);
  const ep = open !== null ? EPISODES[open] : null;
  const close = () => setOpen(null);

  return (
    <section id="story">
      <Reveal className="sh">
        <div className="eye">Now showing</div>
        <h2 className="serif">Episodes from our story</h2>
      </Reveal>

      <Reveal className="row" id="eps">
        {EPISODES.map((e, i) => (
          <div
            key={e.title}
            className="card"
            style={{ backgroundImage: `url(${photo(e.photo)})`, backgroundPosition: 'center 25%' }}
            onClick={() => setOpen(i)}
          >
            <div className="ov">
              <small>Episode 0{i + 1}</small>
              <h3 className="serif">{e.title}</h3>
              <p>{e.tag}</p>
            </div>
          </div>
        ))}
      </Reveal>

      <div
        className="ovl"
        id="epo"
        style={{ display: ep ? 'flex' : 'none' }}
        onClick={(e) => {
          if (e.target.id === 'epo') close();
        }}
      >
        <div className="x" id="epx" onClick={close}>✕</div>
        {ep && (
          <div id="ep">
            <div
              id="epi"
              style={{ backgroundImage: `url(${photo(ep.photo)})`, backgroundPosition: 'center 25%' }}
            />
            <div id="ept">
              <div className="eye">Episode 0{open + 1}</div>
              <h3 className="serif">{ep.title}</h3>
              <p>{ep.story}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
