// Everything on the site that changes often is in this one file.
// Change it here once and every page, the brief form included, shows the new value.

export const contact = {
  email: 'hello@eyashsharma.com',
  phone: '+91 93033 75287', // for messages on WhatsApp
  links: [
    { name: 'GitHub', url: 'https://github.com/eyashsharma' },
    { name: 'YouTube', url: 'https://www.youtube.com/@eyashsharma' },
    { name: 'Instagram', url: 'https://www.instagram.com/eyashsharma' },
  ],
};

// Prices in rupees, only the number: 15000, not ₹15,000.
export const prices = {
  month: 15000, // I run your page for a month
  reel: 1700,
  urgentReel: 2400,
  sameDayReel: 3200,
  post: 600,
  urgentPost: 900,
  story: 200,
  aiVideo: 2000, // shown as "From ₹2,000"
  extraChange: 200,
  extraShoot: 800,
};

export const monthIncludes = [
  '7 reels and 8 posts',
  'Ideas, scripts and the full plan',
  'Shooting, editing and posting',
  'Page analysis and a monthly report',
  'Up to 2 changes on each reel or post',
];

// Finished reels. Put the video and its picture in public/reels/.
// While the list is empty, this part of the page stays hidden.
export const reels: { video: string; picture: string; title: string }[] = [
  // { video: '/reels/clothing.mp4', picture: '/reels/clothing.webp', title: 'Clothing' },
];

export const home = {
  headline: 'I turn my imagination into reality.',
  intro: 'I’m Yash Sharma, a developer. I build AI tools, apps and 3D videos.',
  aboutHeadline: 'I imagine it first. Then I build it.',
  about: 'I’m from Madhya Pradesh, India. I learn by making things, and I share what I learn on the way.',
  now: [
    { name: 'Aura Call', state: 'Improving it' },
    { name: 'Aura Studio', state: 'Building it' },
    { name: 'Aura Trade', state: 'Coming soon' },
  ],
  tools: ['Claude Code', 'Android', 'Blender', 'GitHub'],
};

export const projects = {
  auraCall: {
    name: 'Aura Call',
    text: 'An open-source Android app that lets Claude call you. The phone rings, you pick up and talk.',
    state: 'On GitHub now',
    link: 'https://github.com/eyashsharma/aura-call',
    button: 'Open the code',
  },
  auraStudio: {
    name: 'Aura Studio',
    text: 'Describe a thing and it gets made in 3D, with Claude Code and Blender.',
    state: 'In the making',
  },
  auraTrade: {
    name: 'Aura Trade',
    text: 'Crypto charts, heatmaps and strategy testing in one place.',
    state: 'Coming soon',
  },
};

export const rupees = (n: number) => '₹' + n.toLocaleString('en-IN');

// Questions on the AI reels page.
export const questions = [
  { q: 'What do I need to send?', a: 'Your idea and a few details about your business. If you have a logo, brand colours, photos or a pitch deck, add those too.' },
  { q: 'I don’t have a logo or a name yet. Is that fine?', a: 'Yes. Choose the AI option in the brief and I’ll suggest a name, tagline, logo or colours.' },
  { q: 'When do you start, and when do I get it?', a: 'You pick the start date in the brief. If I run your page, it runs for 30 days from that date. A single reel takes 2 to 3 days. The clock starts once I have your payment and all the details.' },
  { q: 'When do I see my content calendar?', a: 'Right after you send your brief. It shows the date of each reel and post. Timings can change based on your page insights.' },
  { q: 'How many changes can I ask for?', a: `Up to 2 on each reel or post. After that, each change is ${rupees(prices.extraChange)}. Urgent work includes one change.` },
  { q: 'How do I give you my page?', a: 'You give me access from inside the app, not your password. I’ll show you how. The page stays yours, and you can take my access away any time.' },
  { q: 'Which platforms do you handle?', a: 'Instagram, Facebook, LinkedIn, YouTube, X and WhatsApp Business.' },
];
