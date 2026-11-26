'use client';
import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { NAME, SCENES, SONG, photo } from '@/lib/data';

// Full-screen reel: photos change on the beat of the song, then the site opens.
// The parent can call ref.current.play() (e.g. from the "Reel" link) to replay it.
const IntroReel = forwardRef(function IntroReel({ onFinish }, ref) {
  const [phase, setPhase] = useState('start'); // start | play | done
  const [idx, setIdx] = useState(0);
  const [fade, setFade] = useState(false);
  const bar = useRef(null);
  const audio = useRef(null);
  const raf = useRef(0);
  const run = useRef({ done: true });

  // Decode every reel photo up front so the quick cuts never stutter.
  useEffect(() => {
    SCENES.forEach((s) => {
      const im = new Image();
      im.src = photo(s.photo);
      im.decode?.().catch(() => {});
    });
    return stop;
  }, []);

  // Lock page scroll while the reel is on screen.
  useEffect(() => {
    document.body.style.overflow = phase === 'done' ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [phase]);

  function stop() {
    cancelAnimationFrame(raf.current);
    run.current.done = true;
    if (audio.current) {
      audio.current.onended = null;
      audio.current.pause();
    }
  }

  // Must run inside a click handler so the browser allows the sound.
  function play() {
    stop();
    const r = { done: false, cur: -1, t0: performance.now() };
    run.current = r;
    const a = new Audio(SONG);
    audio.current = a;

    const finish = () => {
      if (r.done) return;
      r.done = true;
      cancelAnimationFrame(raf.current);
      a.onended = null;
      a.pause();
      setFade(true);
      setTimeout(() => {
        setPhase('done');
        onFinish?.();
      }, 900);
    };
    r.finish = finish;
    a.onended = finish;
    a.play().catch(() => {});

    setFade(false);
    setIdx(0);
    setPhase('play');

    const last = SCENES[SCENES.length - 1].at;
    const loop = () => {
      if (r.done) return;
      const t = !a.paused ? a.currentTime : (performance.now() - r.t0) / 1000;
      const dur = isFinite(a.duration) && a.duration ? a.duration : last + 1.5;
      let k = 0;
      for (let i = 0; i < SCENES.length; i++) if (SCENES[i].at <= t + 0.03) k = i;
      if (k !== r.cur) {
        r.cur = k;
        setIdx(k);
      }
      if (bar.current) bar.current.style.width = Math.min(100, (t / dur) * 100) + '%';
      if (t >= dur) return finish();
      raf.current = requestAnimationFrame(loop);
    };
    loop();
  }

  useImperativeHandle(ref, () => ({ play }));

  if (phase === 'done') return null;
  const sc = SCENES[idx];

  return (
    <div id="vid" style={{ opacity: fade ? 0 : 1 }}>
      <div id="vst">
        <div
          className="vl"
          style={{
            backgroundImage: `url(${photo(sc.photo)})`,
            backgroundPosition: sc.pos,
            filter: sc.dim ? 'brightness(.5)' : undefined,
            opacity: 1,
          }}
        />
        <div id="vcap" className={sc.big ? 'vbig' : ''} style={{ opacity: sc.cap ? 1 : 0 }}>
          {sc.cap}
        </div>
        <div id="vbar"><i ref={bar} /></div>
      </div>

      {phase === 'play' && (
        <button id="vskip" onClick={() => run.current.finish?.()}>SKIP ▸</button>
      )}

      {phase === 'start' && (
        <div id="vstart">
          <div className="eye">A special video for you</div>
          <h1 className="serif" id="vt">For {NAME}</h1>
          <p>Turn your sound on, then tap play. Your surprise begins now.</p>
          <button className="pbtn" id="vplay" aria-label="Play" onClick={play}>▶</button>
        </div>
      )}
    </div>
  );
});

export default IntroReel;
