// Links are plain <a>, so each page starts its own drawings fresh.
export type MenuLink = { text: string; href: string; hide?: boolean }; // hide: not on phones

export function Header({ field, home = '/', links }: { field: 'day' | 'night'; home?: string; links: MenuLink[] }) {
  return (
    <header className={`top ${field}`}>
      <nav className="frame" aria-label="Main">
        <a className="mark" href={home} aria-label="eyashsharma, home">
          <svg viewBox="-66 -66 132 132" aria-hidden="true"><path className="one" d="M-30 0H30A30 30 0 1 0 0 30C28 30 58 26 58 0A58 58 0 1 0 34 47" /></svg>
          <span aria-hidden="true">yashsharma</span>
        </a>
        {links.map(l => <a key={l.href} href={l.href} className={l.hide ? 'hide' : undefined}>{l.text}</a>)}
      </nav>
    </header>
  );
}
