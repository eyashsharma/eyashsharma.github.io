'use client';
import { useEffect, useRef, useState, type ComponentProps, type ReactNode } from 'react';
import { contact } from '@/data';
import { after, fromToday, say, when } from '@/lib/brief-days';
import { FIELDS, KINDS, PLANS, STEPS, kindAnswer, type Field, type Plan } from '@/lib/brief-fields';
import { logoColours } from '@/lib/logo-colours';
import { whatsapp } from './footer';

// The Google script that saves each brief in Yash's own Sheet and Drive. It only takes briefs in, it never gives any out.
const SEND_TO = 'https://script.google.com/macros/s/AKfycbxKEdWh8M1eMVYWMAmnDw6d8HoYm2gKVzacKs7fDsbm3C-1TA-BXxrpZowFTD0mHeFOVw/exec';
const KEY = 'reels-brief', MB = 1048576, EACH = 8, TOTAL = 20;

type Answers = { id?: string; plan?: Plan; kind?: string; start?: string; agree?: boolean; colours?: string[]; rivals?: string[][]; platforms?: Record<string, string>; [key: string]: any };
type Files = Record<string, File>;
type Sent = { text: string; days: string }; // days: start of the month, or '' for a single order

const text = (v: unknown) => String(v ?? '').trim();
const mine = (step: number, a: Answers) => !STEPS[step].month || a.plan === 'month';
const next = (n: number, a: Answers) => { do n++; while (n < STEPS.length && !mine(n, a)); return n };
const previous = (n: number, a: Answers) => { do n--; while (n > 0 && !mine(n, a)); return n };
const asked = (f: Field, a: Answers) => !f.only || a[f.only[0]] === f.only[1];

// What is wrong with an answer, or ''.
function fault(f: Field, a: Answers) {
  if (!asked(f, a)) return '';
  const v = a[f.k];
  if (f.t === 'agree') return v ? '' : 'Please tick this so I can keep your brief.';
  if (f.need && !a[f.k + '_ai'] && !text(v)) return f.t === 'day' ? 'Choose a date.' : ['pick', 'plan', 'kind'].includes(f.t) ? 'Choose one.' : f.ai ? 'Write the name, or choose the AI option.' : 'Please fill this in.';
  if (f.t === 'day' && (v < fromToday(0) || v > fromToday(180))) return 'Choose a date from today to six months from now.';
  if (f.k === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text(v))) return 'This email doesn’t look right.';
  if (f.k === 'phone' && v.replace(/\D/g, '').length < 8) return 'This number looks too short.';
  if (f.k === 'year' && v && !/^\d{4}$/.test(text(v))) return 'Write the year in four digits, like 2024.';
  return '';
}

// The answers as the words that go into the Google Sheet.
function toSend(a: Answers) {
  const out: Record<string, string> = {};
  for (const f of FIELDS) {
    if ((f.month && a.plan !== 'month') || !asked(f, a)) continue;
    let v = a[f.k];
    if (a[f.k + '_ai']) v = f.ai;
    else if (f.t === 'file') continue;
    else if (f.t === 'plan') v = PLANS[a.plan!].answer;
    else if (f.t === 'kind') v = kindAnswer(a.kind!);
    else if (f.t === 'agree') v = 'Yes';
    else if (f.t === 'rivals') v = (a.rivals ?? []).filter(r => r[0] || r[1]).map(r => r.filter(Boolean).join(': ')).join('\n');
    else if (f.t === 'plats') v = Object.entries(a.platforms ?? {}).map(([name, handle]) => handle ? `${name}: ${handle}` : name).join('\n');
    else if (Array.isArray(v)) v = v.join(', ');
    if (text(v)) out[f.k] = text(v);
  }
  return out;
}

// Answers kept on this device. Older ones hold the price inside the choice, so it is taken off.
function kept(): Answers {
  try {
    const a: Answers = JSON.parse(localStorage.getItem(KEY) ?? '') ?? {};
    const plan = String(a.plan ?? '');
    a.plan = /^(month$|Run my page)/.test(plan) ? 'month' : /^(one$|A single)/.test(plan) ? 'one' : undefined;
    const kind = String(a.kind ?? '').split(', ₹')[0];
    a.kind = kind in KINDS ? kind : undefined;
    return a;
  } catch { return {} }
}

const base64 = (file: File) => new Promise<string>((done, fail) => {
  const r = new FileReader();
  r.onload = () => done(String(r.result).split(',')[1] ?? '');
  r.onerror = fail;
  r.readAsDataURL(file);
});

const Tick = () => <svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>;
const Mail = () => <a href={`mailto:${contact.email}`}>{contact.email}</a>;

export function BriefForm() {
  const [a, setA] = useState<Answers>({});
  const [files, setFiles] = useState<Files>({});
  const [at, setAt] = useState(0);
  const [bad, setBad] = useState<Record<string, string>>({});
  const [problem, setProblem] = useState<ReactNode>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState<Sent>();
  const [ready, setReady] = useState(false); // true once the kept answers are in
  const [canKeep, setCanKeep] = useState(true);
  const form = useRef<HTMLFormElement>(null), trap = useRef<HTMLInputElement>(null), thanks = useRef<HTMLHeadingElement>(null);
  const focus = useRef<'step' | 'fault' | null>(null);

  useEffect(() => {
    const old = kept();
    if (location.hash === '#monthly') old.plan = 'month';
    if (location.hash === '#single') old.plan = 'one';
    setA(old);
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready || sent) return;
    try { localStorage.setItem(KEY, JSON.stringify(a)) } catch { setCanKeep(false) }
  }, [a, ready, sent]);

  // After a step changes, or a must-have answer is missing, the page goes to that place.
  useEffect(() => {
    const want = focus.current;
    focus.current = null;
    if (want === 'step') {
      document.getElementById('brief')!.scrollIntoView();
      form.current!.querySelector<HTMLElement>('.step:not([hidden]) h3')!.focus({ preventScroll: true });
    } else if (want === 'fault') {
      const box = form.current!.querySelector('.step:not([hidden]) .bad');
      box?.querySelector<HTMLElement>('input:not([type=radio]),textarea,select,input')?.focus();
      box?.scrollIntoView({ block: 'center' });
    }
  });
  useEffect(() => {
    if (!sent) return;
    document.getElementById('brief')!.scrollIntoView();
    thanks.current!.focus({ preventScroll: true });
  }, [sent]);

  // An open list closes with a click outside it, or with Escape.
  useEffect(() => {
    const open = () => [...document.querySelectorAll<HTMLDetailsElement>('.drop[open]')];
    const click = (e: MouseEvent) => open().forEach(d => { if (!d.contains(e.target as Node)) d.open = false });
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') open().forEach(d => { d.open = false; d.querySelector('summary')!.focus() }) };
    document.addEventListener('click', click);
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('click', click); document.removeEventListener('keydown', key) };
  }, []);

  const set = (change: Answers) => {
    const now = { ...a, ...change };
    setA(now);
    setBad(b => Object.fromEntries(Object.entries(b).filter(([k]) => fault(FIELDS.find(f => f.k === k)!, now))));
  };
  // True if every must-have answer of a step is there. If not, the form goes to that step and shows what is missing.
  const check = (n: number) => {
    const found = Object.fromEntries(STEPS[n].fields.map(f => [f.k, fault(f, a)]).filter(([, m]) => m));
    if (!Object.keys(found).length) return true;
    setBad(found);
    setAt(n);
    focus.current = 'fault';
    return false;
  };
  const go = (n: number) => { setAt(n); setBad({}); setProblem(null); focus.current = 'step' };
  // Going forward checks every step on the way, so a must-have answer can't be skipped.
  const reach = (n: number) => {
    for (let i = at; i < n; i = next(i, a)) if (!check(i)) return;
    go(n);
  };

  const choose = (f: Field, file?: File) => {
    if (!file) return;
    const others = Object.entries(files).reduce((sum, [k, x]) => sum + (k === f.k ? 0 : x.size), 0);
    const wrong = !f.accept!.split(',').some(end => file.name.toLowerCase().endsWith(end)) ? `This file type won’t work. Use ${f.accept!.replaceAll('.', '').replaceAll(',', ', ')}.`
      : file.size > EACH * MB ? `This file is over ${EACH} MB. Please make it smaller, or share a link in your last answer.`
      : others + file.size > TOTAL * MB ? `All files together can be up to ${TOTAL} MB.` : '';
    if (wrong) drop(f.k); else setFiles(x => ({ ...x, [f.k]: file }));
    setBad(({ [f.k]: _, ...b }) => wrong ? { ...b, [f.k]: wrong } : b);
  };
  const drop = (k: string) => setFiles(({ [k]: _, ...x }) => x);

  const send = async () => {
    setSending(true);
    setProblem(null);
    try {
      const id = a.id ?? [...crypto.getRandomValues(new Uint8Array(12))].map(b => b.toString(16).padStart(2, '0')).join('');
      setA(x => ({ ...x, id })); // the same id on a second try, so a brief is never saved twice
      const up = [];
      for (const [key, file] of Object.entries(files)) {
        const f = FIELDS.find(x => x.k === key)!;
        if (a[key + '_ai'] || !asked(f, a)) continue;
        up.push({ key, name: file.name, data: await base64(file) });
      }
      // Sent as plain text because a Google script can't answer the browser's permission check for JSON.
      const r = await fetch(SEND_TO, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ id, trap: trap.current!.value, answers: toSend(a), files: up }) });
      const reply = await r.json();
      if (!reply.ok) throw new Error(reply.error);
      const to = text(a.email);
      setSent({
        text: `${when(a.start, a.plan, a.kind)} ${reply.mailed ? `I’ve sent the details to ${to}. If you don’t see the email, look in spam.` : `I’ll write to you at ${to}.`}`,
        days: a.plan === 'month' ? a.start! : '',
      });
      try { localStorage.removeItem(KEY) } catch {}
    } catch (e) {
      setProblem((e as Error).message === 'full'
        ? <>The form has taken all it can today. Please try tomorrow, or write to <Mail />.</>
        : <>Your brief didn’t go through. Your answers are still here, so please try again, or write to <Mail />.</>);
    }
    setSending(false);
  };
  const submit = () => {
    if (sending) return;
    if (at < STEPS.length - 1) { if (check(at)) go(next(at, a)); return }
    for (let i = 0; i < STEPS.length; i = next(i, a)) if (!check(i)) return;
    send();
  };

  if (sent) return (
    <div className="frame row">
      <div className="c3 steps" />
      <div className="cell c9 brief">
        <h3 tabIndex={-1} ref={thanks}>Your brief is with me.</h3>
        <p>{sent.text}</p>
        <p>Need to tell me something? <a href={whatsapp} style={{ textDecoration: 'underline' }}>Message me on {contact.phone}</a>.</p>
        {sent.days && <Month start={sent.days} />}
      </div>
    </div>
  );

  const steps = STEPS.map((_, i) => i).filter(i => mine(i, a)), place = steps.indexOf(at) + 1;
  return (
    <div className="frame row">
      <div className="c3 steps">
        <ol>
          {STEPS.map((s, i) => (
            <li key={s.name} hidden={!mine(i, a)}>
              <button type="button" className={i < at ? 'ok' : undefined} aria-current={i === at ? 'step' : undefined} onClick={() => { if (!sending) i <= at ? go(i) : reach(i) }}>{s.name}<Tick /></button>
            </li>
          ))}
        </ol>
      </div>
      <div className="cell c9 brief">
        <form ref={form} noValidate onSubmit={e => { e.preventDefault(); submit() }}>
          <p className="count">{a.plan ? `Step ${place} of ${steps.length}` : 'First question'}</p>
          <div className="bar"><i style={{ width: (a.plan ? place / steps.length : .04) * 100 + '%' }} /></div>
          {STEPS.map((s, i) => (
            <div className="step" key={s.name} hidden={i !== at}>
              <h3 tabIndex={-1}>{s.name}</h3>
              <p>{s.intro}</p>
              <div className="grid">{s.fields.map(f => <Question key={f.k} f={f} a={a} set={set} problem={bad[f.k]} file={files[f.k]} logo={files.logo} choose={choose} drop={drop} warn={m => setBad(b => ({ ...b, [f.k]: m }))} />)}</div>
            </div>
          ))}
          <div className="trap" aria-hidden="true"><label>Leave this empty <input ref={trap} tabIndex={-1} autoComplete="off" /></label></div>
          <div className="go">
            <button type="button" className="btn" hidden={!at} disabled={sending} onClick={() => go(previous(at, a))}>Back</button>
            <button type="submit" className="btn full" disabled={sending || !ready}>{sending ? 'Sending' : at === STEPS.length - 1 ? 'Send brief' : 'Next'}</button>
            {canKeep && <p>Your answers are kept on this device until you send them. If you leave, choose your files again.</p>}
          </div>
          <div id="msg" role="alert">{problem}</div>
        </form>
        <noscript><p>This form needs JavaScript. You can write to {contact.email} instead.</p></noscript>
      </div>
    </div>
  );
}

// The month: every second day has a post or a reel, in turns.
const Month = ({ start }: { start: string }) => (
  <div id="month">
    <h3>Your month of content</h3>
    <p>7 reels and 8 posts. Timings can change based on your page insights.</p>
    <ol id="days">
      {Array.from({ length: 15 }, (_, i) => {
        const reel = i % 2 === 1;
        return <li key={i} className={reel ? 'reel' : 'post'} style={{ animationDelay: `${i * 30}ms` }}><span>{say(after(start, i * 2), { weekday: 'short', day: 'numeric', month: 'short' })}</span><b>{reel ? 'Reel' : 'Post'}</b><small>{reel ? '7 PM' : '1 PM'}</small></li>;
      })}
    </ol>
  </div>
);

type QuestionProps = { f: Field; a: Answers; set: (change: Answers) => void; problem?: string; file?: File; logo?: File; choose: (f: Field, file?: File) => void; drop: (k: string) => void; warn: (message: string) => void };

function Question(props: QuestionProps) {
  const { f, a, set, problem } = props;
  const error = <span className="err" id={f.k + '-e'}>{problem}</span>;
  const box = `f${f.half ? ' half' : ''}${problem ? ' bad' : ''}`;
  if (f.t === 'agree') return (
    <div className={box}>
      <label className="agree"><input type="checkbox" id="agree" checked={!!a.agree} aria-invalid={!!problem} aria-describedby={problem && 'agree-e'} onChange={e => set({ agree: e.target.checked })} /><span>{f.l}</span></label>{error}
    </div>
  );
  const label = <>{f.l}{!f.need && <small>Optional</small>}</>, ai = !!a[f.k + '_ai'], hidden = !asked(f, a);
  const hint = f.h && <span className="hint">{f.h}</span>;
  if (!f.ai && ['text', 'area', 'pick', 'kind', 'day'].includes(f.t)) return (
    <div className={box} hidden={hidden}><label className="lab" htmlFor={f.k}>{label}</label><Input {...props} />{hint}{error}</div>
  );
  return (
    <fieldset className={box} hidden={hidden}>
      <legend className="lab">{label}</legend>
      {f.ai ? <>
        <div className="seg">
          <label><input type="radio" name={f.k + '_ai'} checked={!ai} onChange={() => set({ [f.k + '_ai']: '' })} />I have it</label>
          <label><input type="radio" name={f.k + '_ai'} checked={ai} onChange={() => set({ [f.k + '_ai']: '1' })} />{f.ai}</label>
        </div>
        {ai ? <p className="note">I’ll send you a few options based on your answers.</p> : <div><Input {...props} /></div>}
      </> : <Input {...props} />}
      {hint}{error}
    </fieldset>
  );
}

// The limits are set in the browser: the page itself is made at build time, when today was another day.
function DateInput(props: ComponentProps<'input'>) {
  const [limits, setLimits] = useState({});
  useEffect(() => setLimits({ min: fromToday(0), max: fromToday(180) }), []);
  return <input {...props} {...limits} type="date" />;
}

function Input({ f, a, set, problem, file, logo, choose, drop, warn }: QuestionProps) {
  const v = a[f.k];
  const field = { id: f.k, value: v ?? '', 'aria-invalid': !!problem, 'aria-describedby': problem && f.k + '-e', onChange: (e: { target: { value: string } }) => set({ [f.k]: e.target.value }) };
  const list: string[] = Array.isArray(v) ? v : [];
  const boxes = () => f.o!.map(o => (
    <label key={o}><input type="checkbox" checked={list.includes(o)} onChange={e => set({ [f.k]: f.o!.filter(x => x === o ? e.target.checked : list.includes(x)) })} />{o}</label>
  ));
  switch (f.t) {
    case 'text': return <input {...field} type={f.type ?? 'text'} maxLength={300} autoComplete={f.auto} inputMode={f.mode} placeholder={f.ph} aria-label={f.ai && f.l} />;
    case 'area': return <textarea {...field} maxLength={4000} />;
    case 'pick': return <select {...field}><option value="">Choose one</option>{f.o!.map(o => <option key={o}>{o}</option>)}</select>;
    case 'kind': return <select {...field}><option value="">Choose one</option>{Object.keys(KINDS).map(k => <option key={k} value={k}>{kindAnswer(k)}</option>)}</select>;
    case 'day': {
      const dates = when(a.start, a.plan, a.kind);
      return <><DateInput {...field} /><span className="hint">{dates && dates + ' The dates hold if your payment reaches me by the start date.'}</span></>;
    }
    case 'plan': return (
      <div className="cards">
        {(Object.keys(PLANS) as Plan[]).map(p => <label key={p}><input type="radio" name="plan" checked={v === p} onChange={() => set({ plan: p })} /><b>{PLANS[p].title}</b><strong>{PLANS[p].price}</strong><span>{PLANS[p].text}</span></label>)}
      </div>
    );
    case 'chips': return <div className="chips">{boxes()}</div>;
    case 'many': return <details className="drop"><summary aria-label={f.l}><span>{list.join(', ') || 'Choose any'}</span></summary><div>{boxes()}</div></details>;
    case 'file': return <>
      {/* The key empties the browser's own file box when a file is removed. */}
      <div className="file"><span>{file?.name ?? 'Choose a file'}</span><em>Up to {EACH} MB</em><input key={file?.name ?? ''} type="file" id={f.k} accept={f.accept} aria-label={f.l} onChange={e => { choose(f, e.target.files?.[0]); e.target.value = '' }} /></div>
      {file && <button type="button" className="link" onClick={() => drop(f.k)}>Remove file</button>}
    </>;
    case 'cols': {
      const change = (colours: string[]) => set({ colours });
      return <>
        <div className="cols">
          {list.map((c, i) => <span className="sw" key={i}><input type="color" value={c} aria-label={`Colour ${i + 1}`} onChange={e => change(list.with(i, e.target.value))} /><code>{c}</code><button type="button" aria-label={`Remove colour ${i + 1}`} onClick={() => change(list.toSpliced(i, 1))}>×</button></span>)}
          {list.length < 6 && <button type="button" className="link" onClick={() => change([...list, '#1d16ff'])}>Add a colour</button>}
        </div>
        {logo && !/pdf$/i.test(logo.name) && <button type="button" className="link" onClick={() => logoColours(logo).then(change, () => warn('I couldn’t read colours from this file. Add them by hand.'))}>Pick colours from my logo</button>}
      </>;
    }
    case 'rivals': return Array.from({ length: 5 }, (_, i) => (
      <div className="pair" key={i}>
        {['Name', '@handle'].map((p, j) => <input key={p} maxLength={200} placeholder={p} aria-label={`Competitor ${i + 1}: ${p}`} value={a.rivals?.[i]?.[j] ?? ''} onChange={e => {
          const rivals = Array.from({ length: 5 }, (_, n) => [...(a.rivals?.[n] ?? ['', ''])]);
          rivals[i][j] = e.target.value;
          set({ rivals });
        }} />)}
      </div>
    ));
    case 'plats': return f.o!.map(o => {
      const { [o]: handle, ...others } = a.platforms ?? {};
      return (
        <div className="plat" key={o}>
          <label><input type="checkbox" checked={handle !== undefined} onChange={e => set({ platforms: e.target.checked ? { ...others, [o]: '' } : others })} />{o}</label>
          {handle !== undefined && <div><input maxLength={200} aria-label={`${o} handle, link or number`} placeholder="Handle, link or number" value={handle} onChange={e => set({ platforms: { ...a.platforms, [o]: e.target.value } })} /></div>}
        </div>
      );
    });
  }
}
