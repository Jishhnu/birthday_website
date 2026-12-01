'use client';
import Reveal from './Reveal';
import useInView from './useInView';
import { LETTER, SIGNATURE } from '@/lib/data';

function Paragraph({ item }) {
  const [ref, seen] = useInView(0.2);
  const quote = Boolean(item.q);
  return (
    <p
      ref={ref}
      className={`lp ${quote ? 'lq' : ''} ${item.semibold ? 'lsb' : ''} ${seen ? 'in' : ''}`}
    >
      {item.q || (
        <>
          {item.t}
          {item.bold && <span className="lsb">{item.bold}</span>}
          {item.after}
        </>
      )}
    </p>
  );
}

export default function Letter() {
  return (
    <Reveal as="section" id="letter">
      <div className="ht">♡</div>
      <div className="eye">A letter, just for you</div>
      <h2 className="serif" id="lh">The Bond I Never Wanted to Lose... ❤️</h2>
      <div id="lb">
        {LETTER.map((item, i) => (
          <Paragraph key={i} item={item} />
        ))}
      </div>
      <div className="sig serif" id="sg">{SIGNATURE}</div>
    </Reveal>
  );
}
