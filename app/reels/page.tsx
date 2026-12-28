import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import { Art } from '@/components/art';
import { Edge } from '@/components/edge';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { Shelf } from '@/components/shelf';
import { monthIncludes, prices, questions, reels, rupees } from '@/data';
import { around, board, postDays, scene, shots, wave } from '@/lib/reels-drawings';
import './reels.css';

const short = 'Send an idea, get a reel. Made with AI.';

export const metadata: Metadata = {
  title: 'AI reels and social media | Yash Sharma (eyashsharma)',
  description: 'Send an idea, get a reel. Yash Sharma makes reels with AI and runs social media for brands with automations.',
  alternates: { canonical: '/reels/' },
  openGraph: { type: 'website', siteName: 'eyashsharma', title: 'AI reels and social media by Yash Sharma', description: short, url: '/reels/', images: [{ url: '/share.png', width: 1200, height: 630 }] },
};
export const viewport = { themeColor: '#131313' };

const RATES: [name: string, note: string, price: string][] = [
  ['Single reel', '2 to 3 days', rupees(prices.reel)],
  ['Urgent reel', 'Within 24 hours', rupees(prices.urgentReel)],
  ['Same-day reel', 'Within 6 hours', rupees(prices.sameDayReel)],
  ['Single post', '', rupees(prices.post)],
  ['Urgent post', 'Same day', rupees(prices.urgentPost)],
  ['Story', 'Not part of the package', rupees(prices.story)],
  ['AI-generated video', 'Added to the price of a reel', 'From ' + rupees(prices.aiVideo)],
  ['Extra change', 'After the first 2', rupees(prices.extraChange)],
  ['Extra shoot visit', '', rupees(prices.extraShoot)],
  ['WhatsApp messages', '', 'At actual cost'],
];

const STEPS = [
  ['I learn your brand', 'You fill in one brief. I study your products, your customers and your competitors.'],
  ['I decide what to post', 'Which reel goes up, on which day, and why. You get the calendar right after your brief.'],
  ['I write and make it', 'Ideas, scripts, shoots, edits and captions for 7 reels and 8 posts.'],
  ['I post it', 'Everything goes out on time from your page.'],
  ['I show you the results', 'A report every month on how your page did.'],
];

const html = (__html: string) => ({ dangerouslySetInnerHTML: { __html } });
const Check = () => <svg viewBox="0 0 14 14"><path d="M1 7l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" /></svg>;

// The phone that stays in place while the page scrolls. lib/reels-art.js moves it.
const Story = () => (
  <section className="story night" id="story" aria-label="How a reel gets made">
    <div className="pin">
      <canvas className="fill" id="fill" aria-hidden="true" />
      <div className="around" id="around" aria-hidden="true" {...html(around)} />
      <div className="open" id="open">
        <h1>Send an idea.<br />Get a reel.</h1>
        <p>I’m Yash Sharma. I make reels with AI. Need one? Order one. Want to forget about your page? I’ll run it for you.</p>
        <div className="acts">
          <a className="btn full" href="/reels/brief/">Send your brief</a>
          {reels.length > 0 && <a className="btn" href="#reels">See the reels</a>}
          <a className="btn" href="#prices">See prices</a>
        </div>
      </div>
      <ol className="walk" id="walk"><li>You send a brief</li><li>You add your logo and photos</li><li>I make it, with AI</li><li>You get the reel</li></ol>
      <div className="phone" id="phone" aria-hidden="true">
        <div className="glass">
          <div className="scr">
            <h3>New brief</h3>
            {[['Business', 'Chai shop'], ['The idea', 'Fresh chai, every single morning'], ['Where it goes', 'Instagram']].map(([k, v]) => <div className="box" key={k}><small>{k}</small><b data-type={v} /></div>)}
            <div className="push">Send brief</div>
          </div>
          <div className="scr"><h3>Your files</h3>{['Logo', 'Photo', 'Colours'].map(n => <div className="slot" key={n}><span>{n}</span><i /></div>)}<div className="push">Start</div></div>
          <div className="scr">
            <h3>Making your reel</h3>
            <div className="board" id="board" {...html(board)} />
            <div>{['Script written', 'Shots made', 'Voice added', 'Captions timed'].map(t => <div className="job" key={t}><Check />{t}</div>)}</div>
            <div className="load"><i /></div>
          </div>
          <div className="scr play" {...html(scene)} />
        </div>
      </div>
      <div className="fly" aria-hidden="true"><svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#d9572b" /><path d="M11 12h15l-2 17H13zM26 15h5v7h-6" fill="none" stroke="#fff3dc" strokeWidth="2.6" /></svg></div>
      <div className="fly" aria-hidden="true"><svg viewBox="0 0 40 40"><rect width="40" height="40" fill="#ffc247" /><circle cx="29" cy="12" r="5" fill="#fff3dc" /><path d="M0 34l13-15 9 10 6-6 12 12v5H0z" fill="#7a2c16" /></svg></div>
      <div className="fly" aria-hidden="true"><span className="pal">{['#d9572b', '#ffc247', '#7a2c16', '#fff3dc'].map(c => <i key={c} style={{ background: c }} />)}</span></div>
      <p className="told">Drawn samples, not client work</p>
      <a className="skip" href="#get">Skip this</a>
    </div>
  </section>
);

const Get = () => (
  <section className="band day" id="get">
    <div className="frame">
      <h2>You bring the idea. I do the rest.</h2>
      <div className="row get">
        <div className="cell c4"><div className="demo"><div className="type"><i /><i /><i /><i /><i /></div></div><h3>A script that hooks</h3><p>I turn your idea into a short script with a strong first line.</p></div>
        <div className="cell c4"><div className="demo"><div className="shot3" {...html(shots)} /></div><h3>Real shoots or AI video</h3><p>I shoot your product and place, or make whole scenes with AI. AI video costs extra.</p></div>
        <div className="cell c4"><div className="demo"><div className="wave">{wave.map((w, i) => <i key={i} style={{ '--h': w.height, animationDelay: w.delay } as CSSProperties} />)}</div></div><h3>Voice and music</h3><p>A clear voice with a track under it.</p></div>
      </div>
      <div className="row get">
        <div className="cell c4"><div className="demo"><p className="capt"><b>Every</b> <b>word</b><br /><b>on</b> <b>time</b></p></div><h3>Captions, word by word</h3><p>People can follow with the sound off.</p></div>
        <div className="cell c4"><div className="demo"><div className="brand"><span /><span /><span /></div></div><h3>Your brand on it</h3><p>Your logo, your colours, your tone. No logo yet? I’ll suggest one with AI.</p></div>
        <div className="cell c4">
          <div className="demo"><div className="cal">{Array.from({ length: 28 }, (_, i) => { const n = postDays.indexOf(i); return n < 0 ? <i key={i} /> : <i key={i} className="x" style={{ '--n': n } as CSSProperties} /> })}</div></div>
          <h3>Posted on schedule</h3><p>If I run your social media, every post gets a date and goes out on it.</p>
        </div>
      </div>
    </div>
  </section>
);

const Compare = () => (
  <section className="row" style={{ alignItems: 'center' }}>
    <div className="cell plain c6">
      <div><h2>From a note<br />to a reel.</h2><p style={{ margin: '20px 0', maxWidth: '38ch', fontSize: 19 }}>Left is the kind of note you send me. Right is what it can become. Drag the line.</p></div>
      <p style={{ fontSize: 15 }}>A drawn sample, not client work.</p>
    </div>
    <div className="c6 vs">
      <div className="cmp" id="cmp">
        <div {...html(scene)} />
        <div className="idea"><b>Reel idea</b>Chai shop<br />Morning crowd<br />Show the steam!<br />Orange, our colour<br />Say: fresh, every<br />single morning</div>
        <em><svg viewBox="0 0 20 12" aria-hidden="true"><path d="M5 1L1 6l4 5M15 1l4 5-4 5M1 6h18" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg></em>
        <input type="range" min="0" max="100" defaultValue="68" aria-label="Compare the note with the reel" />
      </div>
    </div>
  </section>
);

const Prices = () => (
  <section className="band day" id="prices">
    <div className="frame">
      <h2>Prices</h2>
      <div className="row" style={{ marginTop: 'clamp(28px,4vw,52px)' }}>
        <div className="cell c5 blue price">
          <h3>I run your page</h3><strong>{rupees(prices.month)}</strong><p>For one month, paid in advance.</p>
          <ul>{monthIncludes.map(t => <li key={t}>{t}</li>)}</ul>
          <a className="btn full" href="/reels/brief/#monthly">Hand over your page</a>
        </div>
        <div className="cell c7 rates">
          <h3>Just need a reel or post?</h3>
          <ul>{RATES.map(([name, note, price]) => <li key={name}><b>{name}{note && <small>{note}</small>}</b><span>{price}</span></li>)}</ul>
          <a className="btn" href="/reels/brief/#single" style={{ marginTop: 26 }}>Order one</a>
          <p>Urgent work is taken only if a slot is free. It needs full payment in advance and includes one change.</p>
        </div>
      </div>
    </div>
  </section>
);

export default function Reels() {
  return (
    <>
      <Header field="night" links={[{ text: 'Work', href: '/#work', hide: true }, ...(reels.length ? [{ text: 'Reels', href: '#reels', hide: true }] : []), { text: 'Prices', href: '#prices', hide: true }, { text: 'Send a brief', href: '/reels/brief/' }]} />
      <main>
        <Story />
        <Edge from="night" to="day" />
        <Get />
        <Edge from="day" to="night" />
        <div className="band night"><div className="frame">{reels.length > 0 && <Shelf />}<Compare /></div></div>
        <Edge from="night" to="blue" />
        <section className="band blue" id="how">
          <div className="frame row">
            <div className="cell plain c5" style={{ paddingBlock: 0 }}>
              <h2>Give me your page. Forget about it.</h2>
              <p>Pay {rupees(prices.month)} once and I run your page for a month. What to post, when, how and why is my headache, not yours.</p>
              <p>The page stays yours. The work is mine.</p>
            </div>
            <ol className="c7 flow">{STEPS.map(([title, text]) => <li key={title}><b>{title}</b><span>{text}</span></li>)}</ol>
          </div>
        </section>
        <Edge from="blue" to="day" />
        <Prices />
        <Edge from="day" to="night" />
        <section className="band night">
          <div className="frame row">
            <div className="c4"><h2>Good to know</h2></div>
            <div className="c8 ask">{questions.map(({ q, a }, i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
          </div>
        </section>
        <section className="band night last" style={{ paddingBottom: 0 }}><div className="frame"><h2>Got an idea?</h2><a className="btn full" href="/reels/brief/">Send your brief</a><canvas id="hum" aria-hidden="true" /></div></section>
      </main>
      <Footer />
      <Art of="reels" />
    </>
  );
}
