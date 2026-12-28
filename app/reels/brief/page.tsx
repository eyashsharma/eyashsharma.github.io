import type { Metadata } from 'next';
import { Art } from '@/components/art';
import { BriefForm } from '@/components/brief-form';
import { Edge } from '@/components/edge';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import './brief.css';

export const metadata: Metadata = {
  title: 'Send your brief | Yash Sharma (eyashsharma)',
  description: 'Tell Yash Sharma about your brand and what you need: AI reels, social media or a brand identity.',
  alternates: { canonical: '/reels/brief/' },
  openGraph: { type: 'website', siteName: 'eyashsharma', title: 'Send your brief to Yash Sharma', description: 'Reels made with AI, and social media run with automations. Send your brief.', url: '/reels/brief/', images: [{ url: '/share.png', width: 1200, height: 630 }] },
};
export const viewport = { themeColor: '#131313' };

export default function Brief() {
  return (
    <>
      <Header field="night" links={[{ text: 'AI reels', href: '/reels/' }]} />
      <main>
        <section className="night lead"><div className="frame"><h1>Tell me about your brand.</h1><p>Fill in what you have. If you don’t have a logo, tagline or colours yet, I’ll suggest them.</p></div></section>
        <Edge from="night" to="day" />
        <section className="band day" id="brief"><BriefForm /></section>
      </main>
      <Footer />
      <Art of="edges" />
    </>
  );
}
