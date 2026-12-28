// The phone story and the small loops on the AI reels page.
import {Pixels} from './pixels';

const $=i=>document.getElementById(i),all=(s,e=document)=>[...e.querySelectorAll(s)],{calm}=Pixels;
// How strongly each poster around the phone moves and how big it is. The places are in reels-drawings.ts.
const DEPTH=[.9,1,.8,.85,1,.9];

const range=$('cmp').querySelector('input');range.addEventListener('input',()=>$('cmp').style.setProperty('--cut',range.value+'%'));

// Loops outside the screen are paused, so the page stays light.
const rest=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('idle',!e.isIntersecting)));all('.demo,.cmp').forEach(e=>rest.observe(e));

// The story. p goes from 0 to 1 while the page scrolls past it, and every part reads its place from p.
const story=$('story'),pin=story.firstElementChild,phone=$('phone'),scr=all('.scr'),fly=all('.fly'),walk=all('#walk li'),jobs=all('.job'),words=all('[data-type]'),push=all('.push'),slots=all('.slot i'),frames=all('#around figure'),told=all('.told')[0],skip=all('.skip')[0],bar=all('.load i')[0],board=$('board');
const part=(p,a,b)=>{const x=Math.max(0,Math.min(1,(p-a)/(b-a)));return x*x*(3-2*x)};
const CUT=[.1,.34,.54,.76];
let W,H,size,was=-1;
const draw=p=>{
 const rise=part(p,0,.1),out=part(p,.02,.09),end=part(p,.76,.84);
 $('open').style.cssText=`opacity:${1-out};transform:translateY(${-out*90}px);visibility:${out>=1?'hidden':'visible'}`;
 const low=Math.max(0,$('open').offsetHeight+28-(H-size)/2);
 phone.style.transform=`translateY(${(1-rise)*low}px) scale(${1+end*.05})`;
 const now=p<.07?-1:CUT.findLastIndex(c=>p>=c-.03);
 walk.forEach((e,i)=>e.classList.toggle('on',i===Math.max(0,now)));$('walk').style.opacity=part(p,.08,.12)*(W<1240&&W>1020?1-end:1);skip.style.opacity=part(p,.08,.12)*(1-end);skip.style.visibility=p>.08&&p<.8?'visible':'hidden';
 scr.forEach((e,i)=>{const a=i?part(p,CUT[i]-.02,CUT[i]+.02):1,b=i<3?part(p,CUT[i+1]-.02,CUT[i+1]+.02):0;e.style.opacity=i===3?a:a*(1-b);e.style.transform=`translateX(${((1-a)-b)*(i===3?0:12)}%)`});
 scr[3].classList.toggle('idle',p<.72);
 words.forEach((e,i)=>{const s=e.dataset.type,k=part(p,.11+i*.055,.16+i*.055);e.textContent=s.slice(0,Math.round(s.length*k))});
 push[0].classList.toggle('on',p>.295);push[1].classList.toggle('on',p>.5);
 fly.forEach((e,i)=>{const k=part(p,.36+i*.04,.43+i*.04),gone=part(p,.52,.55),s=slots[i],g=s.getBoundingClientRect(),q=pin.getBoundingClientRect(),X=g.left+g.width/2-q.left-W/2-e.offsetWidth/2,Y=g.top+g.height/2-q.top-H/2-e.offsetHeight/2-(parseFloat(getComputedStyle(e).marginTop)||0),side=i%2?-1:1,x0=side*W*.42,y0=(i-1)*H*.2;
  e.style.opacity=part(p,.33+i*.04,.37+i*.04)*(1-gone);e.style.transform=`translate(${x0+(X-x0)*k}px,${y0+(Y-y0)*k-Math.sin(k*Math.PI)*60}px) rotate(${side*(1-k)*22}deg) scale(${1.9-.9*k})`});
 jobs.forEach((e,i)=>e.classList.toggle('on',p>.59+i*.035));bar.style.transform=`scaleX(${part(p,.56,.73)})`;
 [...board.children].forEach((e,i)=>e.style.opacity=.12+.88*part(p,.56+i*.04,.61+i*.04));
 frames.forEach((e,i)=>{const k=part(p,.79+i*.018,.86+i*.018),left=i<3;const hide=W>=1240?i===1:W<760&&(i===0||i===5);e.style.opacity=hide?0:k*.9;e.style.transform=`translate(${(left?-1:1)*(1-k)*-W*.18}px,${(1-k)*40-(p-.9)*140*DEPTH[i]}px) scale(${DEPTH[i]*(.7+.3*k)})`});
 told.style.opacity=part(p,.82,.88)};
Pixels.board($('hum'),Pixels.hum);
// The story fills up with blue squares from the bottom as it goes on.
const fill=$('fill'),sea=p=>{const[w,h,d]=Pixels.size(fill);if(!w)return;const s=Math.round((W<760?16:26)*d),g=fill.getContext('2d'),R=Math.ceil(h/s);g.clearRect(0,0,w,h);g.fillStyle=getComputedStyle(fill).color;g.beginPath();
 for(let x=0;x*s<w;x++){const side=Math.abs(x*s/w-.5)*2,top=p*R*(.25+side*.55)+(Pixels.smooth(x/3,6)-.5)*3*Math.min(1,p*5)+(Pixels.rnd(x,3)-.5)*1.5;for(let y=0;y<R;y++){const k=Pixels.rnd(x,y,4);if(y<top&&!(y>top-1.5&&k<.25)||(p>.02&&y<top+2&&k>.84))g.rect(x*s,h-(y+1)*s,s,s)}}g.fill()};
if(calm){walk.forEach(e=>e.classList.add('on'));scr[3].style.opacity=1}
else{
 const fit=()=>{W=pin.clientWidth;H=pin.clientHeight;size=phone.offsetHeight;was=-1;ask()};
 let due=false;const ask=()=>{if(due)return;due=true;requestAnimationFrame(()=>{due=false;const r=story.getBoundingClientRect(),p=Math.max(0,Math.min(1,(61-r.top)/(r.height-H)));if(p!==was){was=p;draw(p);sea(p)}})};
 addEventListener('scroll',ask,{passive:true});new ResizeObserver(fit).observe(pin);document.fonts?.ready.then(fit);fit()}
