import type { Metadata } from 'next';
import { Art } from '@/components/art';
import { Clock } from '@/components/clock';
import { Edge } from '@/components/edge';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { contact, home, projects } from '@/data';
import './home.css';

const title = 'Yash Sharma (eyashsharma)', short = 'I turn my imagination into reality. AI tools, apps and 3D videos.';

export const metadata: Metadata = {
  title: 'Yash Sharma (eyashsharma) | Developer portfolio',
  description: 'Yash Sharma (eyashsharma) is a developer from India who builds AI tools, apps and 3D videos. See Aura Call, Aura Studio and Aura Trade.',
  alternates: { canonical: '/' },
  openGraph: { type: 'profile', siteName: 'eyashsharma', title, description: short, url: '/', images: [{ url: '/share.png', width: 1200, height: 630 }] },
};
export const viewport = { themeColor: '#e9e9e6' };

// Tells Google who this site belongs to.
const profile = {
  '@context': 'https://schema.org', '@type': 'ProfilePage', url: 'https://eyashsharma.com/', name: title, inLanguage: 'en',
  mainEntity: {
    '@type': 'Person', '@id': 'https://eyashsharma.com/#person', name: 'Yash Sharma', alternateName: 'eyashsharma', url: 'https://eyashsharma.com/',
    email: `mailto:${contact.email}`, jobTitle: 'Developer', description: short, sameAs: contact.links.map(l => l.url),
  },
};

const Arrow = () => <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2 12L12 2M4 2h8v8" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>;

export default function Home() {
  const { auraCall, auraStudio, auraTrade } = projects;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
      <Header field="day" home="#home" links={[{ text: 'Work', href: '#work' }, { text: 'AI reels', href: '/reels/' }, { text: 'About', href: '#about', hide: true }, { text: 'Contact', href: '#contact' }]} />
      <main id="home">
        <section className="hero day">
          <canvas id="land" role="img" aria-label="The eyashsharma mark, a letter e that turns into a ring, built from squares" />
          <div className="frame">
            <div className="say" id="say">
              <h1>{home.headline}</h1>
              <p>{home.intro}</p>
              <div className="acts"><a className="btn full" href="#work">See my work</a><a className="btn" href="#contact">Say hello</a></div>
            </div>
          </div>
        </section>
        <section className="band night links" aria-label="Profiles">
          <div className="frame row" id="links">
            {[...contact.links, { name: 'Email', url: '#contact' }].map(l => <a key={l.name} className="cell c3" href={l.url}>{l.name}<Arrow /></a>)}
          </div>
        </section>
        <section className="band night" id="work" style={{ paddingTop: 0 }}>
          <div className="frame">
            <div className="row">
              <div className="cell c7 day app">
                <div>
                  <h2 className="name">{auraCall.name}</h2>
                  <p>{auraCall.text}</p>
                  <span className="tag on">{auraCall.state}</span>
                  <a className="btn full" href={auraCall.link}>{auraCall.button}</a>
                </div>
                <div className="shots night">
                  <img src="/aura-call-alarms.webp" width={397} height={840} alt="Aura Call alarms screen with a 7:00 AM wake-up call" />
                  <img src="/aura-call-home.webp" width={397} height={840} alt="Aura Call home screen with a clock, a calendar and a Call Claude button" />
                </div>
              </div>
              <div className="c5 stack">
                <div className="cell"><h3>Talk, don’t type</h3><canvas id="voice" role="img" aria-label="A moving voice wave" /></div>
                <div className="cell">
                  <h3>An alarm that calls you</h3>
                  <pre>{'{\n  "type": '}<b>{'"alarm"'}</b>{',\n  "kind": '}<b>{'"call"'}</b>{',\n  "time": '}<em>{'"07:00"'}</em>{',\n  "wake": '}<em>true</em>{'\n}'}</pre>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="cell c6 pic">
                <div className="screen"><canvas id="solid" role="img" aria-label="A slowly turning solid made of squares" /></div>
                <div><h2 className="name">{auraStudio.name}</h2><p>{auraStudio.text}</p><span className="tag">{auraStudio.state}</span></div>
              </div>
              <div className="cell c6 pic">
                <div className="screen"><canvas id="chart" role="img" aria-label="A moving candle chart with sample data" /><small>Sample chart</small></div>
                <div><h2 className="name">{auraTrade.name}</h2><p>{auraTrade.text}</p><span className="tag">{auraTrade.state}</span></div>
              </div>
            </div>
          </div>
        </section>
        <Edge from="night" to="blue" />
        <section className="band blue" id="reels">
          <div className="frame row reels">
            <div className="c7"><h2>AI reels</h2><p>I make reels with AI and run social media for brands, with automations I build myself.</p><a className="btn full" href="/reels/">See how it works</a></div>
            <div className="c5"><canvas id="signs" aria-hidden="true" /></div>
          </div>
        </section>
        <Edge from="blue" to="day" />
        <section className="band day" id="about">
          <div className="frame">
            <div className="row">
              <div className="c7 me"><h2>{home.aboutHeadline}</h2><p>{home.about}</p></div>
              <div className="cell c5 now"><h3>What I’m on now</h3><ul>{home.now.map(n => <li key={n.name}>{n.name}<span>{n.state}</span></li>)}</ul></div>
            </div>
            <div className="row kit" id="kit" aria-label="Tools I build with" style={{ marginTop: 'clamp(28px,4vw,56px)' }}>
              {home.tools.map(t => <div key={t} className="cell c3">{t}</div>)}
            </div>
          </div>
        </section>
        <Edge from="day" to="night" />
        <section className="band night mail" id="contact">
          <div className="frame"><h2><a href={`mailto:${contact.email}`}>{contact.email}</a></h2><canvas id="hum" aria-hidden="true" /></div>
        </section>
      </main>
      <Footer><span>India <Clock /></span></Footer>
      <Art of="home" />
    </>
  );
}
