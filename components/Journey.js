import Reveal from './Reveal';
import { JOURNEY, photo } from '@/lib/data';

export default function Journey() {
  return (
    <section id="journey">
      <Reveal className="sh">
        <div className="eye">Chapter by chapter</div>
        <h2 className="serif">Our journey</h2>
      </Reveal>
      <Reveal className="jn" id="jn">
        {JOURNEY.map((j) => (
          <div className="jc" key={j.title}>
            <div
              className="jimg"
              style={{ backgroundImage: `url(${photo(j.photo)})`, backgroundPosition: j.pos }}
            />
            <small>{j.title}</small>
            <p>{j.text}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
