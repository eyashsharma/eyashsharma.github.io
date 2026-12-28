// The price words the brief form uses, for the Google script that saves briefs. It reads them from here,
// so a price is changed only in data.ts, and a client can't send a price of their own.
import { KINDS, PLANS, kindAnswer } from '@/lib/brief-fields';

export const dynamic = 'force-static';
export const GET = () => Response.json({ month: PLANS.month.answer, kinds: Object.keys(KINDS).map(kindAnswer) });
