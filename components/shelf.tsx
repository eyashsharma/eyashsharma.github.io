'use client';
import { useRef } from 'react';
import { reels } from '@/data';

const Arrow = () => <svg viewBox="0 0 16 12" aria-hidden="true"><path d="M0 6h14M9 1l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>;

// The sideways strip of finished reels.
export function Shelf() {
  const strip = useRef<HTMLDivElement>(null);
  const move = (way: 1 | -1) => {
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
    strip.current?.scrollBy({ left: way * (strip.current.firstElementChild as HTMLElement).offsetWidth, behavior: calm ? 'auto' : 'smooth' });
  };
  return (
    <>
      <section id="reels">
        <div className="head">
          <div><h2>Reels I’ve made</h2></div>
          <div className="arrows">
            <button type="button" aria-label="Previous reels" onClick={() => move(-1)}><Arrow /></button>
            <button type="button" aria-label="Next reels" onClick={() => move(1)}><Arrow /></button>
          </div>
        </div>
      </section>
      <section aria-label="Reels" style={{ marginBottom: 'clamp(48px,7vw,104px)' }}>
        <div className="strip" tabIndex={0} ref={strip}>
          {reels.map(r => <div className="reel" key={r.video}><video src={r.video} poster={r.picture} aria-label={r.title} controls playsInline preload="none" /><span>{r.title}</span></div>)}
        </div>
      </section>
    </>
  );
}
