
(()=>{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.documentElement.classList.add('js');
const MAIL="allareafence@gmail.com";
// progress bar
const pb=document.createElement('div');pb.className='prog';pb.setAttribute('aria-hidden','true');document.body.appendChild(pb);
// intro: gates swing open (home only, once per session)
if(document.body.classList.contains('home')&&!RM&&!sessionStorage.aafGate){
  sessionStorage.aafGate=1;
  const it=document.createElement('div');it.className='intro';it.setAttribute('aria-hidden','true');
  const lg=$('.brand .lg');
  it.innerHTML='<span class="intro-leaf l"></span><span class="intro-leaf r"></span>'+(lg?'<img class="lg" src="'+lg.getAttribute('src')+'" alt="">':'')+'<span class="intro-skip">Click to skip</span>';
  document.body.appendChild(it);let done=false;
  const end=()=>{if(done)return;done=true;it.classList.add('open');setTimeout(()=>it.classList.add('done'),900);setTimeout(()=>it.remove(),1500)};
  setTimeout(()=>it.classList.add('open'),900);setTimeout(end,1500);
  it.addEventListener('click',end);addEventListener('keydown',end,{once:true});
}
// nav
const bg=$('#burger'),nav=$('#nav');
bg.addEventListener('click',()=>{const o=nav.classList.toggle('open');bg.setAttribute('aria-expanded',o);bg.setAttribute('aria-label',o?'Close menu':'Open menu')});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');bg.setAttribute('aria-expanded','false');bg.focus()}});
$$('.dd-btn').forEach(b=>b.addEventListener('click',()=>{const d=b.parentElement,o=d.classList.toggle('open');b.setAttribute('aria-expanded',o)}));
// scroll meter, mobile bar, process
const root=document.documentElement,mb=$('#mbar'),proc=$('.proc');let tk=false;
function sc(){const h=root.scrollHeight-innerHeight,p=h>0?scrollY/h:0;pb.style.setProperty('--sp',p);mb&&mb.classList.toggle('show',scrollY>420);
 if(proc){const r=proc.getBoundingClientRect();const q=Math.max(0,Math.min(1,(innerHeight*.75-r.top)/r.height));$$('.pstep',proc).forEach((s,i,a)=>{if(RM||q>=(i+.2)/a.length)s.classList.add('on')})}tk=false}
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(sc)}},{passive:true});sc();
const dm=$('#demo');dm&&$('button',dm).addEventListener('click',()=>dm.remove());
// reveals
const rv=$$('[data-r]');
if(RM||!('IntersectionObserver' in window))rv.forEach(e=>e.classList.add('in'));else{const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.08,rootMargin:'0px 0px -4% 0px'});rv.forEach(e=>io.observe(e))}
// tape-measure odometers
const setOd=c=>{$('.od-s',c).style.transform='translateY(-'+(+c.dataset.d)+'em)'};
const st=$('.stats');if(st){if(RM)$$('.od-c').forEach(setOd);else{const io=new IntersectionObserver(es=>{if(es[0].isIntersecting){$$('.od-c',st).forEach((c,i)=>{$('.od-s',c).style.transitionDelay=i*110+'ms';setOd(c)});io.disconnect()}},{threshold:.3});io.observe(st)}}
// magnetic
if(!RM&&matchMedia('(hover:hover)').matches)$$('.mag').forEach(b=>{b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform='translate('+(e.clientX-r.left-r.width/2)*.12+'px,'+(e.clientY-r.top-r.height/2)*.2+'px)'});b.addEventListener('mouseleave',()=>b.style.transform='')});
// gate prop
$$('.gateprop').forEach(g=>{const sl=$$('.gp-s',g),dots=$$('.gp-dot',g),cap=$('.gp-cap',g);let i=0,t=null;
 const open=()=>g.classList.add('open');
 if(RM)open();else setTimeout(open,700);
 const go=n=>{n=(n+sl.length)%sl.length;if(n===i)return;$('img',sl[n]).loading='eager';sl[i].classList.remove('on');sl[n].classList.add('on');i=n;cap.textContent=sl[n].dataset.cap;dots.forEach((d,j)=>{d.classList.toggle('on',j===i);d.setAttribute('aria-pressed',j===i)})};
 dots.forEach((d,j)=>d.addEventListener('click',()=>{stop();go(j)}));
 $$('.gp-b',g).forEach(b=>b.addEventListener('click',()=>{stop();go(i+ +b.dataset.d)}));
 const start=()=>{if(RM||t)return;t=setInterval(()=>go(i+1),5200)},stop=()=>{clearInterval(t);t=null};
 g.addEventListener('mouseenter',stop);g.addEventListener('focusin',stop);
 if('IntersectionObserver' in window)new IntersectionObserver(es=>{if(es[0].isIntersecting)start();else stop()}).observe(g);else start();
 setTimeout(()=>sl.forEach(s=>{$('img',s).loading='eager'}),1600);});
// drifting leaves / pollen
const cv=$('.dust');
if(cv){const x=cv.getContext('2d');let W,H,ps=[],raf,run=false;const C=['#a9d267','#7fb03c','#d9c58f','#ffffff'];
 const sz=()=>{const dp=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*dp;cv.height=H*dp;x.setTransform(dp,0,0,dp,0,0);const n=Math.min(70,Math.round(W*H/22000));ps=Array.from({length:n},()=>({x:Math.random()*W,y:Math.random()*H,r:2+Math.random()*3.5,vx:.2+Math.random()*.5,vy:.15+Math.random()*.4,a:.15+Math.random()*.4,p:Math.random()*6.28,c:C[Math.random()*4|0]}))};
 const draw=mv=>{x.clearRect(0,0,W,H);for(const p of ps){if(mv){p.p+=.02;p.x+=p.vx+Math.sin(p.p)*.4;p.y+=p.vy;if(p.x>W+6)p.x=-6;if(p.y>H+6)p.y=-6}x.save();x.globalAlpha=p.a;x.fillStyle=p.c;x.translate(p.x,p.y);x.rotate(p.p);x.beginPath();x.ellipse(0,0,p.r,p.r*.45,0,0,6.283);x.fill();x.restore()}};
 const loop=()=>{if(!run)return;draw(true);raf=requestAnimationFrame(loop)};sz();addEventListener('resize',()=>{sz();if(RM)draw(false)});
 if(RM)draw(false);else new IntersectionObserver(es=>{run=es[0].isIntersecting;cancelAnimationFrame(raf);if(run)loop()}).observe(cv)}
// gallery filters + lightbox
const fl=$$('.fchip');fl.forEach(b=>b.addEventListener('click',()=>{fl.forEach(c=>{c.classList.toggle('on',c===b);c.setAttribute('aria-pressed',c===b)});const f=b.dataset.f;$$('.gi').forEach(g=>g.hidden=!(f==='all'||g.dataset.cat===f))}));
const lb=$('#lbx');
if(lb){const im=$('img',lb);let k=0,last=null,items=[];
 const open=n=>{k=(n+items.length)%items.length;im.src=items[k].dataset.full;im.alt=items[k].dataset.alt;lb.hidden=false;$('.lbx-x',lb).focus()};
 const close=()=>{lb.hidden=true;im.removeAttribute('src');last&&last.focus()};
 $$('.gi').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();last=a;items=$$('.gi').filter(g=>!g.hidden);open(items.indexOf(a))}));
 $('.lbx-x',lb).onclick=close;$('.lbx-p',lb).onclick=()=>open(k-1);$('.lbx-n',lb).onclick=()=>open(k+1);lb.addEventListener('click',e=>{if(e.target===lb)close()});
 addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')open(k-1);if(e.key==='ArrowRight')open(k+1);if(e.key==='Tab'){const f=$$('button',lb),a=f.indexOf(document.activeElement);e.preventDefault();f[(a+(e.shiftKey?-1:1)+f.length)%f.length].focus()}});
 let sx=0;lb.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});lb.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)open(k+(dx<0?1:-1))})}
// quote stake -> mailto
const f=$('#qf');
if(f){const out=$('#out'),ml=$('#ml');$('#qfno').textContent=String(1+Math.floor(Math.random()*99)).padStart(2,'0');
 const q=new URLSearchParams(location.search).get('svc');
 const map={'wood-fences':'Wood fence','vinyl-fences':'Vinyl fence','chain-link-fences':'Chain link fence','gates':'Gate','decks-outdoor-structures':'Deck','fence-repair':'Fence repair'};
 if(q&&map[q])f.svc.value=map[q];
 const build=()=>{const n=f.nm.value.trim(),tw=f.town.value.trim(),s=f.svc.value,l=f.len.value.trim(),nt=f.note.value.trim();
  const m='Hi All Area Fence, '+(n?'this is '+n+'. ':'')+'I\'d like a free quote for: '+s.toLowerCase()+'.'+(tw?' I\'m in '+tw+'.':'')+(l?' Size: '+l+'.':'')+(nt?' '+nt:'');
  out.value=m;ml.href='mailto:'+MAIL+'?subject='+encodeURIComponent('Free quote request: '+s)+'&body='+encodeURIComponent(m)};
 f.addEventListener('input',build);f.addEventListener('change',build);build();
 $('#cp').addEventListener('click',async e=>{try{await navigator.clipboard.writeText(out.value)}catch(_){out.select();document.execCommand('copy')}e.target.textContent='Copied';setTimeout(()=>e.target.textContent='Copy text',1800)})}
// easter egg: FENCE
let sq='';addEventListener('keydown',e=>{if(e.target.closest&&e.target.closest('input,textarea,select'))return;sq=(sq+(e.key||'').toLowerCase()).slice(-5);if(sq==='fence'){sq='';const g=document.createElement('div');g.className='egg';g.setAttribute('aria-hidden','true');const C=['#b98a52','#7a5230','#7fb03c','#0d2149','#f5c542'];if(!RM)g.innerHTML=Array.from({length:36},()=>'<i style="--c:'+C[Math.random()*5|0]+';--x:'+(Math.random()*800-400)+'px;--y:'+(Math.random()*600-300)+'px"></i>').join('');g.innerHTML+='<b>Built to last!</b>';document.body.appendChild(g);setTimeout(()=>g.remove(),2000)}});
})();
