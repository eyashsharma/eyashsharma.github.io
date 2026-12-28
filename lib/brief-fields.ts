// The questions of the brief form. The keys (k) are the columns in the Google Sheet, so don't rename them.
import { prices, rupees } from '@/data';

const DOCS = '.pdf,.ppt,.pptx,.doc,.docx,.png,.jpg,.jpeg,.webp', PICS = '.png,.jpg,.jpeg,.webp,.svg,.pdf';

export type Plan = 'month' | 'one';
export type Field = {
  k: string; l: string; // key and label
  // pick: dropdown, chips: checkboxes, many: dropdown with checkboxes, cols: colours, plats: platforms with a handle
  t: 'plan' | 'kind' | 'day' | 'text' | 'area' | 'pick' | 'chips' | 'many' | 'file' | 'cols' | 'rivals' | 'plats' | 'agree';
  o?: string[]; // choices
  need?: boolean; // must be filled
  half?: boolean; // takes half the width
  ai?: string; // the person can choose this instead of answering
  only?: [key: string, value: string]; // asked only after this answer
  h?: string; ph?: string; // hint and placeholder
  type?: string; auto?: string; mode?: 'numeric'; accept?: string;
};
export type Step = { name: string; intro: string; fields: Field[]; month?: boolean }; // month: only for people who hand over their page

// What the Google script gets as the answer. It knows these words, so only the price may change here.
export const PLANS: Record<Plan, { answer: string; title: string; price: string; text: string }> = {
  month: { answer: `Run my page for a month, ${rupees(prices.month)}`, title: 'Run my whole page', price: `${rupees(prices.month)} for a month`, text: 'You give me the page and forget about it. I plan, script, shoot, edit and post everything.' },
  one: { answer: 'A single reel or post', title: 'Make a reel or post', price: `From ${rupees(prices.post)}`, text: 'You run your page yourself. I make only what you order.' },
};
// Days each single order takes from the start date. A post has no fixed time.
export const KINDS: Record<string, { price: number; days?: number }> = {
  'Single reel': { price: prices.reel, days: 3 },
  'Urgent reel in 24 hours': { price: prices.urgentReel, days: 1 },
  'Same-day reel in 6 hours': { price: prices.sameDayReel, days: 0 },
  'Single post': { price: prices.post },
  'Urgent post, same day': { price: prices.urgentPost, days: 0 },
};
export const kindAnswer = (kind: string) => `${kind}, ${rupees(KINDS[kind].price)}`;

export const STEPS: Step[] = [
  { name: 'What you need', intro: 'Choose one. The next steps depend on it.', fields: [
    { k: 'plan', l: 'What should I do for you?', t: 'plan', need: true },
    { k: 'kind', l: 'Which one?', t: 'kind', need: true, only: ['plan', 'one'], h: 'Urgent work is taken only if a slot is free.' },
    { k: 'idea', l: 'What should it be about?', t: 'area', need: true, only: ['plan', 'one'] },
    { k: 'start', l: 'When should I start?', t: 'day', need: true },
  ] },
  { name: 'Business', intro: 'The basics, so I know who I’m working for.', fields: [
    { k: 'person', l: 'Your name', t: 'text', half: true, need: true, auto: 'name' },
    { k: 'email', l: 'Business email', t: 'text', type: 'email', half: true, need: true, auto: 'email' },
    { k: 'phone', l: 'Phone', t: 'text', type: 'tel', half: true, need: true, auto: 'tel', ph: '+91' },
    { k: 'industry', l: 'Industry', t: 'pick', half: true, need: true, o: ['Food and restaurants', 'Fashion and clothing', 'Beauty and salon', 'Health and fitness', 'Education and coaching', 'Real estate', 'Travel and hotels', 'Technology and software', 'Online store', 'Local shop', 'Finance', 'Events and entertainment', 'Manufacturing', 'Creator or personal brand', 'NGO', 'Other'] },
    { k: 'company', l: 'Company or brand name', t: 'text', ai: 'Suggest with AI', need: true, auto: 'organization' },
    { k: 'about', l: 'What does your business do?', t: 'area', need: true },
    { k: 'cities', l: 'Operating cities', t: 'text', half: true, ph: 'Bhopal, Indore, online' },
    { k: 'year', l: 'Year of establishment', t: 'text', mode: 'numeric', half: true },
    { k: 'registered', l: 'Is the company registered?', t: 'pick', o: ['Yes', 'In progress', 'No'] },
    { k: 'certificate', l: 'Registration certificate', t: 'file', accept: DOCS, only: ['registered', 'Yes'] },
  ] },
  { name: 'Brand look', intro: 'Upload what you have. For the rest, choose the AI option.', fields: [
    { k: 'logo', l: 'Logo', t: 'file', accept: PICS, ai: 'Create with AI' },
    { k: 'colours', l: 'Brand colours', t: 'cols', ai: 'Suggest with AI' },
    { k: 'tagline', l: 'Tagline or slogan', t: 'text', ai: 'Suggest with AI' },
    { k: 'guidelines', l: 'Brand guidelines', t: 'area', h: 'Fonts, patterns, and what to do or avoid.' },
    { k: 'guidelines_file', l: 'Brand guidelines file', t: 'file', accept: DOCS, half: true },
    { k: 'deck', l: 'Pitch deck', t: 'file', accept: DOCS, half: true },
    { k: 'website', l: 'Website or app link', t: 'text', type: 'url', ph: 'https://' },
  ] },
  { name: 'Story', intro: 'This decides how your reels sound.', month: true, fields: [
    { k: 'story', l: 'Brand story', t: 'area', h: 'How it started, and why.' },
    { k: 'vision', l: 'Vision', t: 'area', half: true, h: 'Where you want the brand to be.' },
    { k: 'mission', l: 'Mission', t: 'area', half: true, h: 'What you do every day to get there.' },
    { k: 'values', l: 'Core values', t: 'chips', o: ['Quality', 'Honesty', 'Innovation', 'Customer first', 'Affordability', 'Sustainability', 'Community', 'Tradition', 'Speed', 'Craft'] },
    { k: 'tone', l: 'Tone of voice', t: 'chips', o: ['Friendly', 'Professional', 'Funny', 'Bold', 'Calm', 'Inspiring', 'Educational', 'Luxury', 'Emotional', 'Straightforward'] },
    { k: 'personality', l: 'Brand personality', t: 'chips', o: ['Youthful', 'Trustworthy', 'Playful', 'Premium', 'Rebellious', 'Caring', 'Expert', 'Adventurous', 'Down to earth', 'Creative'] },
  ] },
  { name: 'Products', intro: 'What should people buy, book or ask for?', month: true, fields: [
    { k: 'products', l: 'Products or services', t: 'area', h: 'One per line, with a short description.' },
    { k: 'usp', l: 'What makes you different?', t: 'area' },
    { k: 'offers', l: 'Your prices or offers', t: 'area' },
    { k: 'pains', l: 'Customer problems you solve', t: 'area' },
    { k: 'launches', l: 'Upcoming launches or campaigns', t: 'area' },
  ] },
  { name: 'Audience', intro: 'Who should stop scrolling when they see you?', month: true, fields: [
    { k: 'age', l: 'Age range', t: 'many', half: true, o: ['13 to 17', '18 to 24', '25 to 34', '35 to 44', '45 to 54', '55 and above'] },
    { k: 'income', l: 'Income or occupation', t: 'many', half: true, o: ['Students', 'Salaried professionals', 'Business owners', 'Freelancers', 'Homemakers', 'Government employees', 'Farmers', 'Retired people', 'Lower income', 'Middle income', 'Upper middle income', 'High income'] },
    { k: 'gender', l: 'Gender', t: 'chips', o: ['Women', 'Men', 'Non-binary people', 'Everyone'] },
    { k: 'interests', l: 'Key interests', t: 'many', o: ['Food', 'Fashion', 'Beauty', 'Fitness', 'Technology', 'Gaming', 'Travel', 'Movies and music', 'Cricket and sports', 'Business and finance', 'Education', 'Parenting', 'Home and decor', 'Cars and bikes', 'Spirituality', 'Art and design'] },
    { k: 'found', l: 'How do customers find you now?', t: 'chips', o: ['Instagram', 'Facebook', 'YouTube', 'Google search', 'Google Maps', 'WhatsApp', 'Word of mouth', 'Walk-ins', 'Ads', 'Marketplaces', 'Events'] },
  ] },
  { name: 'Competitors', intro: 'Who are you up against, and whose content do you like?', month: true, fields: [
    { k: 'rivals', l: 'Top 3 to 5 competitors', t: 'rivals' },
    { k: 'inspiration', l: 'Brands whose social media you admire', t: 'area' },
    { k: 'opinion', l: 'What do you like or dislike about their content?', t: 'area' },
  ] },
  { name: 'Goals', intro: 'What would make this worth it for you?', month: true, fields: [
    { k: 'goals', l: 'Main goals with social media', t: 'chips', o: ['More followers', 'More sales', 'More leads', 'Brand awareness', 'Website visits', 'Store visits', 'Build a community', 'Launch a product', 'Customer support'] },
    { k: 'target', l: 'A goal we can measure', t: 'text', ph: '10k followers, or 500 leads a month' },
  ] },
  { name: 'Last details', intro: 'Almost done.', fields: [
    { k: 'platforms', l: 'Which pages should I run?', t: 'plats', only: ['plan', 'month'], o: ['Instagram', 'Facebook', 'LinkedIn', 'YouTube', 'X (Twitter)', 'WhatsApp Business'], h: 'Please don’t send passwords. I’ll tell you how to give me access without one. Your page always stays yours.' },
    { k: 'extra', l: 'Anything else I should know?', t: 'area' },
    { k: 'agree', t: 'agree', need: true, l: 'Yash Sharma can store these details and files privately to plan and make my content. I can ask for them to be deleted at hello@eyashsharma.com.' },
  ] },
];
export const FIELDS = STEPS.flatMap(s => s.fields.map(f => ({ ...f, month: s.month })));
