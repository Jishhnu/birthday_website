import { HERO_PHOTO, photo } from '@/lib/data';

export default function Hero() {
  return (
    <header className="hero">
      <div
        className="hbg"
        style={{ backgroundImage: `url(${photo(HERO_PHOTO)})`, backgroundPosition: 'center 25%' }}
      />
      <div className="hc">
        <div className="eye">Birthday Special · Her Day</div>
        <h1 className="serif">A story I’d <em>watch forever.</em></h1>
        <p>
          Not a perfect story. Just ours. Every laugh, every late-night talk, every silly moment became my
          favourite part of life. Told with love, respect and friendship.
        </p>
        <div className="btns">
          <a className="btn b1" href="#story">▶ Start our story</a>
          <a className="btn b2" href="#letter">My letter</a>
        </div>
      </div>
    </header>
  );
}
