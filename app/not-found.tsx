import { Art } from '@/components/art';
import { Edge } from '@/components/edge';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';

export const metadata = { title: 'Page not found | Yash Sharma (eyashsharma)' };

export default function NotFound() {
  return (
    <>
      <Header field="day" links={[{ text: 'Work', href: '/#work' }, { text: 'AI reels', href: '/reels/' }]} />
      <main>
        <section className="band day"><div className="frame"><h1 style={{ fontSize: 'clamp(42px,5.4vw,78px)' }}>This page isn’t here.</h1><p style={{ margin: '20px 0 32px' }}>The link may be old, or typed wrong.</p><a className="btn full" href="/">Go to the home page</a></div></section>
        <Edge from="day" to="night" />
      </main>
      <Footer />
      <Art of="edges" />
    </>
  );
}
