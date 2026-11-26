'use client';
import { useRef, useState } from 'react';
import Reveal from './Reveal';
import { useBurst } from './Confetti';
import { BALLOON_COLORS, BALLOON_MESSAGES, BOXES, NAME } from '@/lib/data';

const center = (el) => {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2, top: r.top };
};

function MysteryBoxes() {
  const burst = useBurst();
  const [flipped, setFlipped] = useState([]);
  return (
    <Reveal className="row" id="s1">
      {BOXES.map((text, i) => (
        <div
          key={i}
          className={`mb ${flipped.includes(i) ? 'f' : ''}`}
          onClick={(e) => {
            if (flipped.includes(i)) return;
            setFlipped([...flipped, i]);
            const c = center(e.currentTarget);
            burst(c.x, c.y, 40);
          }}
        >
          <div className="in">
            <div className="fa">🎁</div>
            <div className="fb">{text}</div>
          </div>
        </div>
      ))}
    </Reveal>
  );
}

// Tap 1 blows out the candles, tap 2 cuts the cake, tap 3 starts over.
function Cake() {
  const burst = useBurst();
  const ref = useRef(null);
  const [stage, setStage] = useState(0); // 0 lit, 1 blown out, 2 cut

  const tap = () => {
    const c = center(ref.current);
    if (stage === 0) {
      setStage(1);
      burst(c.x, c.top + 20, 80);
    } else if (stage === 1) {
      setStage(2);
      setTimeout(() => {
        burst(c.x, c.y, 110);
        burst(window.innerWidth * 0.25, c.y, 60);
        burst(window.innerWidth * 0.75, c.y, 60);
      }, 900);
    } else {
      setStage(0);
    }
  };

  const caption = [
    'Tap the cake to blow out the candles 🕯️',
    'Wish made ✨ Now tap the cake to cut it 🔪',
    'Tap the cake again to start over',
  ][stage];

  return (
    <Reveal className="cakew">
      <div ref={ref} className={`cake ${stage >= 1 ? 'out' : ''} ${stage === 2 ? 'cut' : ''}`} onClick={tap}>
        <div className="knife" />
        <div className="candles">
          {[0, 1, 2, 3, 4].map((i) => (
            <i className="candle" key={i}><b className="flame" /></i>
          ))}
        </div>
        <div className="cb">
          <div className="half l"><i className="ct2" /><i className="ct1" /></div>
          <div className="half r"><i className="ct2" /><i className="ct1" /></div>
        </div>
        <div className="plate" />
      </div>
      <div className="hbt">
        {stage === 2 && (<>Happy Birthday,<br />{NAME}! 🎂</>)}
      </div>
      <p className="cap">{caption}</p>
    </Reveal>
  );
}

function Balloons() {
  const burst = useBurst();
  const [popped, setPopped] = useState([]);
  const [msg, setMsg] = useState('');
  const [show, setShow] = useState(false);
  const timer = useRef(null);

  const pop = (i, el) => {
    if (popped.includes(i)) return;
    const next = [...popped, i];
    setPopped(next);
    const c = center(el);
    burst(c.x, c.y, 35);
    setMsg(BALLOON_MESSAGES[i]);
    setShow(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setShow(false), 1800);
    if (next.length === BALLOON_MESSAGES.length) {
      burst(window.innerWidth / 2, window.innerHeight * 0.4, 140);
      setTimeout(() => setPopped([]), 3200);
    }
  };

  const total = BALLOON_MESSAGES.length;
  const caption =
    popped.length === 0
      ? `Pop all ${total} for a surprise`
      : popped.length < total
      ? `Popped ${popped.length} of ${total}`
      : `All popped! You’re the best, ${NAME} ♥`;

  return (
    <Reveal>
      <div className="bl">
        <div className={`bmsg ${show ? 'on' : ''}`}>{msg}</div>
        {BALLOON_MESSAGES.map((_, i) => (
          <div
            key={i}
            className={`bln ${popped.includes(i) ? 'pop' : ''}`}
            style={{
              left: `${4 + i * 11.6}%`,
              bottom: `${14 + (i % 3) * 18}px`,
              animationDelay: `${i * 0.35}s`,
              background: `radial-gradient(circle at 35% 30%,rgba(255,255,255,.6),${BALLOON_COLORS[i]} 55%)`,
            }}
            onClick={(e) => pop(i, e.currentTarget)}
          />
        ))}
      </div>
      <p className="cap">{caption}</p>
    </Reveal>
  );
}

function GreetingCard() {
  const burst = useBurst();
  const [open, setOpen] = useState(false);
  return (
    <Reveal className="cardw">
      <div
        className={`gcard ${open ? 'open' : ''}`}
        onClick={(e) => {
          if (!open) {
            const c = center(e.currentTarget);
            burst(c.x, c.top + e.currentTarget.getBoundingClientRect().height / 3, 70);
          }
          setOpen(!open);
        }}
      >
        <div className="inside">
          <div className="serif" style={{ fontSize: '1.7rem', marginBottom: 8 }}>Dear {NAME},</div>
          <p>
            Happy Birthday! Thank you for every laugh, every memory and every moment. You make my world
            brighter. I hope this year is as beautiful as you are.
          </p>
          <div className="serif" style={{ fontStyle: 'italic', marginTop: 10 }}>With love, your best friend ♥</div>
        </div>
        <div className="cover">
          <div style={{ fontSize: '3.2rem' }}>🎂</div>
          <div className="serif" style={{ fontSize: '1.9rem', margin: '6px 0' }}>Happy Birthday</div>
          <small style={{ letterSpacing: '.25em', opacity: 0.85 }}>TAP TO OPEN</small>
        </div>
      </div>
    </Reveal>
  );
}

export default function Surprises() {
  return (
    <section id="surprises">
      <Reveal className="sh">
        <div className="eye">Bonus content</div>
        <h2 className="serif">Surprises just for you</h2>
      </Reveal>

      <Reveal className="sh" style={{ marginTop: 6 }}>
        <div className="eye">🎁 Mystery boxes · Tap to open</div>
      </Reveal>
      <MysteryBoxes />

      <Reveal className="sh"><div className="eye">🎂 Make a wish</div></Reveal>
      <Cake />

      <Reveal className="sh"><div className="eye">🎈 Pop the balloons</div></Reveal>
      <Balloons />

      <Reveal className="sh"><div className="eye">💌 Your birthday card</div></Reveal>
      <GreetingCard />
    </section>
  );
}
