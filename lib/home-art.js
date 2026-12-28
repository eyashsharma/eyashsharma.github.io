// The drawings on the home page.
import {Pixels} from './pixels';

const $=i=>document.getElementById(i),{calm,rnd,smooth,clamp,size,live,board}=Pixels;

// The first screen: dark land made of squares, with the mark written into it one square at a time.
// Light squares next to the land show how many dark neighbours they have, like Minesweeper.
{const c=$('land'),hero=c.parentElement,hot=new Map,waves=[];
 const path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('d','M-30 0H30A30 30 0 1 0 0 30C28 30 58 26 58 0A58 58 0 1 0 34 47');
 const line=[...new Set(Array.from({length:500},(_,i)=>{const p=path.getPointAtLength(path.getTotalLength()*i/499);return`${Math.floor((p.x+65)/10)},${Math.floor((p.y+65)/10)}`}))].map(k=>k.split(',').map(Number));
 const born=performance.now()/1000+.3;let s=1;
 live(c,t=>{const[w,h,d]=size(c);if(!w)return;const wide=c.clientWidth>860,g=c.getContext('2d');
  s=Math.round(wide?Math.min(w/40,h/17):w/17);const C=Math.ceil(w/s),R=Math.ceil(h/s);
  // The words keep clear ground around them.
  const r=$('say').getBoundingClientRect(),o=c.getBoundingClientRect(),X=Math.ceil((r.right-o.left)*d/s)+(wide?0:99),Y=Math.ceil((r.bottom-o.top)*d/s)+1;
  const ex=wide?Math.round(C-13-Math.max(1.5,(C-X-13)/2)):Math.round((C-13)/2),ey=wide?Math.round((R-13)/2)+1:R-14;
  const slow=calm?0:t*.35,shore=Array.from({length:C+2},(_,x)=>{const k=wide?clamp((x-X+1)/4):0,base=wide?(R-2)*(1-k)+1.6*k:Y+1.6;return base+(smooth(x/3,4)-.5)*(wide?2+k*2.4:2)+(rnd(x,2)-.5)*1.6+Math.sin(slow+rnd(x,5)*6.3)*.7});
  const dark=(x,y)=>{if(y>=R-1)return true;if(y<0||x<0||x>=C)return false;if(x<X&&y<Y)return false;const e=shore[x]-y,k=rnd(x,y,11);if(x>=ex-1&&x<=ex+13&&y>=ey-1)return true;return e<=0?!(e>-1.7&&k<.24):e<2.6&&k>.84};
  const M=new Uint8Array(C*R);for(let y=0;y<R;y++)for(let x=0;x<C;x++)M[y*C+x]=dark(x,y)?1:0;
  g.clearRect(0,0,w,h);g.fillStyle='#131313';g.beginPath();for(let i=0;i<M.length;i++)if(M[i])g.rect(i%C*s,(i/C|0)*s,s,s);g.fill();
  g.fillStyle='#8a8a85';g.font=`${Math.round(s*.3)}px "Stack Sans Text",Arial,sans-serif`;g.textAlign='center';g.textBaseline='middle';
  for(let y=0;y<R;y++)for(let x=0;x<C;x++){if(M[y*C+x]||(x<X&&y<Y))continue;let n=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const a=x+i,b=y+j;if(a>=0&&b>=0&&a<C&&b<R)n+=M[b*C+a]}if(n)g.fillText(n,(x+.5)*s,(y+.54)*s)}
  // Squares the pointer has touched, and the rings a click sends out, glow blue and fade.
  for(let i=waves.length;i--;){const[a,b,at]=waves[i],q=(t-at)*13;if(q>16){waves.splice(i,1);continue}for(let y=Math.max(0,b-16);y<Math.min(R,b+17);y++)for(let x=Math.max(0,a-16);x<Math.min(C,a+17);x++)if(Math.abs(Math.hypot(x-a,y-b)-q)<.6)hot.set(y*C+x,[t-.55,1.1*(1-q/16)])}
  for(const[k,[at,a]]of hot){const f=1-(t-at)/.9;if(f<=0||k>=M.length){hot.delete(k);continue}const x=k%C,y=k/C|0;if(x<X&&y<Y)continue;g.globalAlpha=a*f;g.fillStyle=M[k]?'#3a33ff':'#1d16ff';g.fillRect(x*s,y*s,s,s)}g.globalAlpha=1;
  const done=calm?line.length:Math.floor((t-born)*24),run=(done-line.length-30)%(line.length+50);
  line.forEach(([x,y],i)=>{if(i>=done)return;const near=!calm&&done>line.length&&run-i>=0&&run-i<7;g.fillStyle=near||(!calm&&i===done-1&&i<line.length-1)?'#4a44ff':'#f1f1ee';g.beginPath();g.roundRect((ex+x)*s+d*.6,(ey+y)*s+d*.6,s-d*1.2,s-d*1.2,s*.14);g.fill()});
 },20);
 if(!calm){const at=e=>{const r=c.getBoundingClientRect(),d=c.width/r.width;return[Math.floor((e.clientX-r.left)*d/s),Math.floor((e.clientY-r.top)*d/s)]};
  hero.addEventListener('pointermove',e=>{if(e.pointerType==='touch')return;const[x,y]=at(e),t=performance.now()/1000,C=Math.ceil(c.width/s);for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){if(x+i<0||x+i>=C||y+j<0)continue;const k=(y+j)*C+x+i,a=i||j?.3:.95;if(!(hot.get(k)?.[1]>a&&t-hot.get(k)[0]<.4))hot.set(k,[t,a])}},{passive:true});
  hero.addEventListener('click',e=>{if(!e.target.closest('a'))waves.push([...at(e),performance.now()/1000])})}}

board($('voice'),(v,C,R,t)=>{const m=(R-1)/2;for(let x=0;x<C;x++){const p=x/(C-1),env=Math.sin(Math.PI*p)**.6*(.8+.2*Math.sin(t*1.7)),a=Math.abs(Math.sin(p*19+t*3)*.65+Math.sin(p*43-t*4)*.35)*env*m;for(let y=0;y<R;y++)if(Math.abs(y-m)<=a+.5)v[y*C+x]=Math.abs(y-m)>a-.6&&a>1?2:1}});
board($('solid'),(v,C,R,t)=>{const f=(1+5**.5)/2,V=[];for(const a of[-1,1])for(const b of[-f,f])V.push([0,a,b],[a,b,0],[b,0,a]);
 const q=Math.min(C,R)*.24,c=Math.cos(t*.5),s=Math.sin(t*.5),k=Math.cos(.5),n=Math.sin(.5),P=V.map(([x,y,z])=>{const X=x*c-z*s,Z=x*s+z*c,Y=y*k-Z*n,D=y*n+Z*k,e=5/(5-D);return[C/2+X*q*e-.5,R/2+Y*q*e-.5,D]});
 const put=(x,y,l)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<C&&y<R)v[y*C+x]=l};
 for(let i=0;i<12;i++)for(let j=i+1;j<12;j++){if(Math.hypot(...V[i].map((a,m)=>a-V[j][m]))>2.1||P[i][2]+P[j][2]<=0)continue;const N=Math.ceil(Math.max(Math.abs(P[i][0]-P[j][0]),Math.abs(P[i][1]-P[j][1])));for(let a=0;a<=N;a++)put(P[i][0]+(P[j][0]-P[i][0])*a/N,P[i][1]+(P[j][1]-P[i][1])*a/N,1)}
 for(const p of P)if(p[2]>0)for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]])put(p[0]+a-.5,p[1]+b-.5,2)},8);
board($('chart'),(v,C,R,t)=>{const val=i=>.5+.2*Math.sin(i*.33)+.13*Math.sin(i*.91+2)+.06*Math.sin(i*2.7),n=Math.floor(C/4),o=Math.floor(t*1.2),Y=a=>Math.round((R-1)*(.94-a*.86));
 for(let i=0;i<n;i++){const a=val(o+i),b=a+(val(o+i+1)-a)*(i===n-1?t*1.2%1:1),l=b>=a?2:1,x=i*4+1;for(let y=Y(Math.max(a,b)+.07);y<=Y(Math.min(a,b)-.07);y++)if(y>=0&&y<R)v[y*C+x+(C%4>>1)]=l;for(let y=Y(Math.max(a,b));y<=Y(Math.min(a,b));y++)for(const j of[-1,0,1])v[y*C+x+j+(C%4>>1)]=l}},8);
// Play, heart, growth: each sign turns into the next, square by square.
const SIGNS=['000000000000 001100000000 001111000000 001111110000 001111111100 001111111111 001111111111 001111111100 001111110000 001111000000 001100000000 000000000000','000000000000 001110011100 011111111110 111111111111 111111111111 111111111111 011111111110 001111111100 000111111000 000011110000 000001100000 000000000000','000000000000 000000000111 000000000111 000000000111 000000110111 000000110111 000000110111 000110110111 000110110111 110110110111 110110110111 000000000000'].map(s=>s.split(' '));
board($('signs'),(v,C,R,t)=>{const k=Math.max(1,Math.floor(Math.min(C,R)/12)),x0=(C-12*k)>>1,y0=(R-12*k)>>1,n=Math.floor(t/3.2),p=calm?0:clamp((t/3.2%1-.68)/.3),A=SIGNS[n%3],B=SIGNS[(n+1)%3];
 for(let y=0;y<R;y++)for(let x=0;x<C;x++){const a=Math.floor((x-x0)/k),b=Math.floor((y-y0)/k),S=rnd(x,y,n)<p?B:A;if(S[b]?.[a]==='1')v[y*C+x]=1;else if(p>0&&p<1&&rnd(x,y,n+50)<.05*Math.sin(p*Math.PI))v[y*C+x]=1}},13);
board($('hum'),Pixels.hum);
