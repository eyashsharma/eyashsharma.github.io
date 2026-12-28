// Drawn samples for the AI reels page. All of it is our own fixed SVG, nothing from visitors.
const chai = '<rect y="112" width="90" height="48" fill="#7a2c16"/><ellipse cx="45" cy="137" rx="27" ry="5" fill="#571b0d"/><path d="M26 84h38l-5 52H31z" fill="#b9662c"/><path d="M26.500 90h37l-.6 6H27z" fill="#e3a05c"/><path d="M24 74h42l-6 63H30z" fill="#fff3dc" fill-opacity=".2" stroke="#fff3dc" stroke-width="1.600" stroke-linejoin="round"/><path d="M33 82l3 46" stroke="#fff3dc" stroke-width="2" stroke-opacity=".6" stroke-linecap="round"/>';

export const scene = '<div class="scene"><svg viewBox="0 0 90 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle class="sun" cx="45" cy="76" r="37" fill="#ffc247"/>' + chai + '<g class="steam" fill="none" stroke="#fff3dc" stroke-width="2.400" stroke-linecap="round"><path d="M36 71c-5-6 5-9 0-16s4-8 1-14"/><path d="M45 71c-5-6 5-9 0-16s4-8 1-14"/><path d="M54 71c-5-6 5-9 0-16s4-8 1-14"/></g></svg><p class="say"><b>Fresh</b> <b>chai.</b><br><b>Every</b> <b>single</b><br><b>morning</b></p></div>';

// Small posters for other kinds of business: background, drawing, words, colour of the words.
const posters = [
  ['#1f6f63', '<path d="M31 58l9-6h10l9 6 13 15-9 8-5-5v55H32V76l-5 5-9-8z" fill="#f3dfb6"/><path d="M40 52q5 9 10 0M45 58v24" fill="none" stroke="#c4472a" stroke-width="2.500"/><path d="M32 121h26M32 126h26" stroke="#c4472a" stroke-width="2"/>', 'New in', '#f3dfb6'],
  ['#ffc247', '<path d="M14 92h62" stroke="#231a12" stroke-width="6"/><path d="M20 72h9v40h-9zM61 72h9v40h-9zM11 80h8v24h-8zM71 80h8v24h-8z" fill="#231a12"/>', 'Lift', '#231a12'],
  ['#2c3f73', '<path d="M12 90l33-30 33 30v46H12z" fill="#f3dfb6"/><path d="M37 104h16v32H37z" fill="#d9572b"/><path d="M20 98h11v13H20zM59 98h11v13H59z" fill="#2c3f73"/>', 'Move in', '#f3dfb6'],
  ['#f0b3a0', '<circle cx="45" cy="104" r="25" fill="none" stroke="#b3781b" stroke-width="7"/><path d="M33 66h24l7 9-19 17-19-17z" fill="#fff3dc" stroke="#7a2c16" stroke-width="1.500"/><path d="M26 75h38M39 75l6 17 6-17-6-9z" fill="none" stroke="#7a2c16" stroke-width="1.500"/>', 'Say yes', '#7a2c16'],
  ['#7fd0c0', '<path d="M18 62h54v70H18z" fill="#fff3dc"/><path d="M26 76h38M26 88h38M26 100h24" stroke="#1d4a43" stroke-width="3.500"/><path d="M55 124l19-22 6 5-19 22-8 3z" fill="#d9572b"/>', 'Learn it', '#123631'],
  ['#5a2747', '<path d="M30 78h30v54H30z" fill="#f0b3a0"/><path d="M38 60h14v18H38z" fill="#fff3dc"/><path d="M34 94h22v20H34z" fill="#fff3dc"/>', 'Glow', '#f0b3a0'],
].map(([back, drawing, words, colour]) => `<svg viewBox="0 0 90 160" preserveAspectRatio="xMidYMid slice"><rect width="90" height="160" fill="${back}"/>${drawing}<text x="45" y="30" text-anchor="middle" font-family="Stack Sans Headline,Arial,sans-serif" font-weight="700" font-size="17" letter-spacing="-.8" fill="${colour}">${words}</text></svg>`);

// Left and top of each poster around the phone, in percent.
const places = [[23, 5], [2, 48], [22, 62], [66, 60], [86, 46], [69, 7]];
export const around = posters.map((p, i) => `<figure style="left:${places[i][0]}%;top:${places[i][1]}%">${p}</figure>`).join('');

export const shots = `<svg viewBox="0 0 90 160"><rect width="90" height="160" fill="#d9572b"/><circle cx="45" cy="76" r="37" fill="#ffc247"/>${chai}</svg>${posters[0]}${posters[2]}`;

const line = 'fill="none" stroke="#a5a5a0" stroke-width="2.500"';
export const board = [
  `<path ${line} d="M28 40h34l-5 52H33zM36 28c-4-6 4-8 0-14M50 28c-4-6 4-8 0-14"/>`,
  `<path ${line} d="M8 98h74M20 98V60h50v38M14 60l31-26 31 26"/>`,
  `<circle ${line} cx="45" cy="48" r="17"/><path ${line} d="M14 108c3-26 59-26 62 0"/>`,
].map(d => `<svg viewBox="0 0 90 130">${d}</svg>`).join('');

export const wave = Array.from({ length: 27 }, (_, i) => ({ height: (.2 + .75 * Math.abs(Math.sin(i * 1.7) * Math.sin((i + 1) / 28 * Math.PI))).toFixed(2), delay: (-(i * .37 % 1.3)).toFixed(2) + 's' }));

// Days with a post in the small calendar.
export const postDays = [1, 4, 8, 10, 13, 16, 19, 22, 25];
