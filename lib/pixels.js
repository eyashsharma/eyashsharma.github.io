// Pixel drawing shared by every page. Plain 2D canvas: nothing is drawn while it is off the screen.
export const Pixels=(()=>{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// The same place always gives the same number from 0 to 1, so a shape stays the same between frames.
const rnd=(x,y=0,s=7)=>{let n=Math.imul(x+101,374761393)^Math.imul(y+57,668265263)^Math.imul(s,2147483647);n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967296};
const smooth=(x,s)=>{const i=Math.floor(x),f=x-i,k=f*f*(3-2*f);return rnd(i,0,s)*(1-k)+rnd(i+1,0,s)*k};
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
const size=c=>{const d=Math.min(2,devicePixelRatio||1),w=Math.round(c.clientWidth*d),h=Math.round(c.clientHeight*d);if(c.width!==w||c.height!==h){c.width=w;c.height=h}return[w,h,d]};
const css=(e,n)=>getComputedStyle(e).getPropertyValue(n).trim();

// Runs draw(seconds) a few times a second, only while the canvas is on the screen.
const live=(c,draw,fps=14)=>{
 let on=false,last=0,id=0;
 const loop=m=>{id=requestAnimationFrame(loop);if(m-last<1000/fps-4)return;last=m;draw(m/1000)};
 new ResizeObserver(()=>draw(calm?3:performance.now()/1000)).observe(c);
 if(!calm)new IntersectionObserver(es=>{const e=es.at(-1);if(e.isIntersecting===on)return;on=e.isIntersecting;on?id=requestAnimationFrame(loop):cancelAnimationFrame(id)}).observe(c)};

// Where two fields meet. The lower one climbs into the upper one, square by square, while the page scrolls.
const edges=()=>{
 const list=[...document.querySelectorAll('canvas.edge')];if(!list.length)return;
 const R=7,seen=new Set;
 const draw=(c,n)=>{const r=c.getBoundingClientRect(),p=calm?.6:clamp((innerHeight-r.top)/(innerHeight*.85));if(c._p===p&&c._w===r.width)return;c._p=p;c._w=r.width;
  const[w,h]=size(c),s=Math.ceil(h/R),g=c.getContext('2d');g.clearRect(0,0,w,h);g.fillStyle=getComputedStyle(c).color;g.beginPath();
  for(let x=0;x*s<w;x++){const top=.5+p*3.1+(smooth(x/3.5,n+3)-.5)*5.2*p+(rnd(x,1,n)-.5)*1.9;
   for(let y=0;y<R;y++){const k=rnd(x,y,n+9);if(y===0||(y<top&&!(y>top-1.6&&k<.26))||(y<top+2.6*p&&k>.77))g.rect(x*s,h-(y+1)*s,s,s)}}
  g.fill()};
 let due=false;const ask=()=>{if(due)return;due=true;requestAnimationFrame(()=>{due=false;seen.forEach(c=>draw(c,list.indexOf(c)*31+5))})};
 const io=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?seen.add(e.target):seen.delete(e.target));ask()},{rootMargin:'80px'});
 list.forEach(c=>io.observe(c));addEventListener('scroll',ask,{passive:true});addEventListener('resize',ask)};

// A board of small squares. fill(g,C,R,t) sets each to 0 (off), 1 (ink) or 2 (accent).
const board=(c,fill,step=10)=>live(c,t=>{const[w,h,d]=size(c);if(!w)return;
 const s=Math.round(step*d),q=Math.round(s*.62),C=Math.floor((w+s-q)/s),R=Math.floor((h+s-q)/s),ox=Math.round((w-(C*s-s+q))/2),oy=Math.round((h-(R*s-s+q))/2),v=new Uint8Array(C*R);
 fill(v,C,R,t);const g=c.getContext('2d');g.clearRect(0,0,w,h);
 [css(c,'--off')||css(c,'--rule'),css(c,'--ink'),css(c,'--hit')].forEach((f,l)=>{g.fillStyle=f;g.beginPath();for(let i=0;i<v.length;i++)if(v[i]===l)g.rect(ox+i%C*s,oy+(i/C|0)*s,q,q);g.fill()})});

// The low blue wave at the end of a page.
const hum=(v,C,R,t)=>{const s=Math.floor(t*5);for(let x=0;x<C;x++){const a=(smooth(x/5+t*.35,3)*.7+smooth(x/2-t*.5,8)*.35)*R*.72;for(let y=0;y<R;y++){const u=R-1-y;if(u<a&&(u<a*.45||rnd(x,y,s>>2)<.62)||(u<a+4&&rnd(x,y,s>>2)>.95))v[y*C+x]=2}}};

return{hum,calm,rnd,smooth,clamp,size,css,live,edges,board}})();
Pixels.edges();
