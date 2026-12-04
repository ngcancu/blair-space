{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const C={pink:'#ffa3a5',rasp:'#d81159',rose:'#f26a8d',olive:'#606c38',sage:'#adc178',butter:'#ffee9d',plum:'#a53860'};
const NS='http://www.w3.org/2000/svg';
const KEY='blairspace.v1';
const lsGet=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}};
const lsSet=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
let mine=lsGet(KEY,[]);if(!Array.isArray(mine))mine=[];
const persist=()=>lsSet(KEY,mine);
const today=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fmt=s=>{const[y,m,d]=String(s).split('-').map(Number);return d+' '+MON[(m||1)-1]+' '+y};
const uid=()=>'u'+Date.now().toString(36)+Math.floor(Math.random()*1e5).toString(36);
const hsh=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))%2147483647;return h||1};
const rng=seed=>{let s=seed%2147483647||1;return()=>(s=s*16807%2147483647)/2147483647};
const textOf=html=>new DOMParser().parseFromString(String(html||'').replace(/<\/(p|h2|li|blockquote|div)>|<br\s*\/?>/gi,' $&'),'text/html').body.textContent.replace(/\s+/g,' ').trim();
const r1=n=>Math.round(n*10)/10;
const STAGE={seedling:'Seedling',growing:'In bloom',pressed:'Pressed'};
const FAM={'Caveat':"'Patrick Hand',cursive",'Patrick Hand':"'Patrick Hand',cursive",'Dancing Script':"'Dancing Script',cursive",'Montserrat':"Montserrat,sans-serif",'Club Lithographer':"'Club Lithographer',Chonburi,serif",'Times New Roman':"'Times New Roman',Tinos,Times,serif"};

/* drawing helpers: shaded, layered botanicals */
const GR=[['pr','#7d0934','#d81159','#ff9ab8'],['pk','#d9507a','#ffa3a5','#fff0ef'],['pl','#4f1530','#a53860','#f4b3cf'],['bt','#d99a22','#ffe27a','#fffbe6'],['ro','#a8264f','#f26a8d','#ffd9e3']];
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
${GR.map(([k,a,b,c])=>`<linearGradient id="g-${k}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`).join('')}
<linearGradient id="g-lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a441c"/><stop offset=".55" stop-color="#606c38"/><stop offset="1" stop-color="#b3c77c"/></linearGradient>
<linearGradient id="g-lf2" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#606c38"/><stop offset=".6" stop-color="#9fb46a"/><stop offset="1" stop-color="#dfe9bd"/></linearGradient>
<radialGradient id="g-cn" cx=".4" cy=".35"><stop offset="0" stop-color="#fff6c2"/><stop offset=".5" stop-color="#f0c040"/><stop offset="1" stop-color="#7a4a10"/></radialGradient>
<linearGradient id="g-wing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".85"/><stop offset=".35" stop-color="#f26a8d" stop-opacity=".38"/><stop offset=".65" stop-color="#9fe0d0" stop-opacity=".35"/><stop offset="1" stop-color="#a53860" stop-opacity=".5"/></linearGradient>
<linearGradient id="g-body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fa89a"/><stop offset=".5" stop-color="#2f5f5a"/><stop offset="1" stop-color="#173430"/></linearGradient>
<linearGradient id="g-rib" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe1ea"/><stop offset=".45" stop-color="#f26a8d"/><stop offset="1" stop-color="#9c2c55"/></linearGradient>
<radialGradient id="g-spk"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#fff6c8"/><stop offset="1" stop-color="#ffd36b"/></radialGradient>
<linearGradient id="g-lace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#f7e8ea"/></linearGradient>
<filter id="f-lace" x="-2%" y="-20%" width="104%" height="160%"><feDropShadow dx="0" dy="2.5" stdDeviation="1.8" flood-color="#5a1430" flood-opacity=".35"/></filter>
</defs></svg>`);
const cosP=(L,w)=>`M0 0C${r1(w*.55)} ${r1(-L*.15)} ${r1(w)} ${r1(-L*.55)} ${r1(w*.92)} ${r1(-L*.9)}L${r1(w*.5)} ${r1(-L*.97)}L${r1(w*.22)} ${r1(-L*.9)}L0 ${r1(-L)}L${r1(-w*.22)} ${r1(-L*.9)}L${r1(-w*.5)} ${r1(-L*.97)}L${r1(-w*.92)} ${r1(-L*.9)}C${r1(-w)} ${r1(-L*.55)} ${r1(-w*.55)} ${r1(-L*.15)} 0 0Z`;
function flower(seed,R,g){const r=rng(seed),n=8,a0=r()*45;let s='<g class="petals">';
  for(let i=0;i<n;i++){const L=R*(.84+r()*.2),w=R*(.29+r()*.07),a=a0+i*360/n+(r()-.5)*9;
    s+=`<g transform="rotate(${r1(a)})"><path d="${cosP(L,w)}" fill="url(#g-${g})" stroke="rgba(70,10,30,.3)" stroke-width="${r1(Math.max(.5,R*.012))}"/><path d="M0 ${r1(-L*.12)}L0 ${r1(-L*.86)}M0 ${r1(-L*.15)}Q${r1(w*.25)} ${r1(-L*.5)} ${r1(w*.5)} ${r1(-L*.86)}M0 ${r1(-L*.15)}Q${r1(-w*.25)} ${r1(-L*.5)} ${r1(-w*.5)} ${r1(-L*.86)}" stroke="rgba(90,10,40,.22)" stroke-width="${r1(Math.max(.4,R*.01))}" fill="none"/></g>`}
  s+=`</g><circle r="${r1(R*.23)}" fill="url(#g-cn)"/>`;
  for(let i=0;i<26;i++){const a=r()*6.283,d=Math.sqrt(r())*R*.21;s+=`<circle cx="${r1(Math.cos(a)*d)}" cy="${r1(Math.sin(a)*d)}" r="${r1(Math.max(.5,R*.022))}" fill="${r()<.5?'#7a4a10':'#fff3b0'}"/>`}
  return s}
function peony(seed,R,g,g2){const r=rng(seed);let s='<g class="petals">';
  const ring=(n,L,w,gg,a0,cup)=>{for(let i=0;i<n;i++){const a=a0+i*360/n+(r()-.5)*12,l=L*(.9+r()*.16);s+=`<path d="M0 0C${r1(w)} ${r1(-l*.2)} ${r1(w*1.15)} ${r1(-l*.85)} ${r1(w*.3)} ${r1(-l)}Q0 ${r1(-l*(1-cup))} ${r1(-w*.3)} ${r1(-l)}C${r1(-w*1.15)} ${r1(-l*.85)} ${r1(-w)} ${r1(-l*.2)} 0 0Z" fill="url(#g-${gg})" stroke="rgba(80,10,35,.24)" stroke-width="${r1(R*.008)}" transform="rotate(${r1(a)})"/>`}};
  ring(10,R,R*.42,g,r()*40,.08);ring(9,R*.8,R*.36,g2,r()*40+20,.1);ring(8,R*.6,R*.29,g,r()*40,.12);ring(7,R*.42,R*.22,g2,r()*40+15,.15);ring(5,R*.26,R*.15,g,r()*40,.2);
  for(let i=0;i<8;i++){const a=r()*6.283,d=r()*R*.13;s+=`<path d="M${r1(Math.cos(a)*d-R*.08)} ${r1(Math.sin(a)*d)}q${r1(R*.08)} ${r1(-R*.1)} ${r1(R*.17)} 0" stroke="rgba(110,10,45,.4)" stroke-width="${r1(R*.012)}" fill="none"/>`}
  return s+`</g><ellipse cx="${r1(-R*.32)}" cy="${r1(-R*.38)}" rx="${r1(R*.42)}" ry="${r1(R*.26)}" fill="#fff" opacity=".13"/>`}
const bud=(R,g)=>`<path d="M0 0C${r1(R*.55)} ${r1(-R*.3)} ${r1(R*.42)} ${r1(-R)} 0 ${r1(-R*1.3)}C${r1(-R*.42)} ${r1(-R)} ${r1(-R*.55)} ${r1(-R*.3)} 0 0Z" fill="url(#g-${g})" stroke="rgba(80,10,35,.3)" stroke-width=".7"/><path d="M0 ${r1(-R*.2)}Q${r1(R*.1)} ${r1(-R*.7)} 0 ${r1(-R*1.25)}" stroke="rgba(90,10,40,.25)" fill="none" stroke-width=".7"/><path d="M0 3C${r1(R*.55)} ${r1(-R*.1)} ${r1(R*.6)} ${r1(-R*.5)} ${r1(R*.24)} ${r1(-R*.8)}C${r1(R*.28)} ${r1(-R*.35)} ${r1(R*.1)} ${r1(-R*.15)} 0 3ZM0 3C${r1(-R*.55)} ${r1(-R*.1)} ${r1(-R*.6)} ${r1(-R*.5)} ${r1(-R*.24)} ${r1(-R*.8)}C${r1(-R*.28)} ${r1(-R*.35)} ${r1(-R*.1)} ${r1(-R*.15)} 0 3Z" fill="url(#g-lf)"/>`;
const leaf=(x,y,L,a,g='lf')=>`<g transform="translate(${r1(x)} ${r1(y)}) rotate(${r1(a)})"><path d="M0 0C${r1(L*.3)} ${r1(-L*.24)} ${r1(L*.72)} ${r1(-L*.2)} ${L} 0C${r1(L*.7)} ${r1(L*.16)} ${r1(L*.3)} ${r1(L*.21)} 0 0Z" fill="url(#g-${g})"/><path d="M1 0Q${r1(L*.5)} ${r1(-L*.02)} ${r1(L*.95)} 0${[.22,.42,.62].map(t=>`M${r1(L*t)} 0l${r1(L*.13)} ${r1(-L*.11)}M${r1(L*t)} 0l${r1(L*.13)} ${r1(L*.1)}`).join('')}" stroke="#eef4d0" stroke-opacity=".5" stroke-width="${r1(Math.max(.5,L*.016))}" fill="none"/></g>`;
const sprig=(seed,g)=>{const r=rng(seed);return `<path d="M0 62C${r1(-8+r()*16)} 30 ${r1(-6+r()*12)} 10 0 -8" stroke="#55612e" stroke-width="2.4" fill="none" stroke-linecap="round"/>${leaf(0,36,27,-28-r()*20)}${leaf(0,46,24,205+r()*20,'lf2')}<g transform="translate(0 -14)">${flower(seed,28,g)}</g>`};
const breath=(x,y,seed,n)=>{const r=rng(seed);let s='';for(let i=0;i<n;i++){const a=-Math.PI/2+(r()-.5)*2,l=24+r()*46,ex=x+Math.cos(a)*l,ey=y+Math.sin(a)*l;s+=`<path d="M${x} ${y}Q${r1((x+ex)/2+(r()-.5)*14)} ${r1((y+ey)/2)} ${r1(ex)} ${r1(ey)}" stroke="#7d8a48" stroke-width=".9" fill="none"/>`;for(let k=0;k<3;k++)s+=`<circle cx="${r1(ex+(r()-.5)*8)}" cy="${r1(ey+(r()-.5)*8)}" r="${r1(1.8+r()*1.8)}" fill="#fffdf8" stroke="#e3c4cf" stroke-width=".5"/>`}return s};
function sketchStar(R,seed){const g=rng(seed);let d='';for(let pass=0;pass<2;pass++){for(let i=0;i<=10;i++){const k=i%10,a=-Math.PI/2+k*Math.PI/5+(pass?.04:0),rr=(k%2?R*.44:R)*(.86+g()*.26);d+=(i?'L':'M')+r1(Math.cos(a)*rr+(g()-.5)*R*.08)+' '+r1(Math.sin(a)*rr+(g()-.5)*R*.08)}}return d}
const sparkle=R=>`M0 ${-R}Q${r1(R*.12)} ${r1(-R*.12)} ${R} 0Q${r1(R*.12)} ${r1(R*.12)} 0 ${R}Q${r1(-R*.12)} ${r1(R*.12)} ${-R} 0Q${r1(-R*.12)} ${r1(-R*.12)} 0 ${-R}Z`;
function starField(el,spots,seed){const r=rng(seed);el.innerHTML=spots.map(([x,y,t,R],i)=>t==='s'
  ?`<svg x="${x}%" y="${y}%" overflow="visible"><path class="sk" style="animation-delay:${r1(-r()*7)}s" d="${sketchStar(R,seed+i*7)}" fill="${['#ffee9d','#ffd6e0','none'][i%3]}" fill-opacity=".55" stroke="${['#d81159','#a53860','#606c38','#ffee9d'][i%4]}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/></svg>`
  :`<svg x="${x}%" y="${y}%" overflow="visible"><path class="tw" style="animation-delay:${r1(-r()*3.2)}s" d="${sparkle(R)}" fill="url(#g-spk)" stroke="#f26a8d" stroke-opacity=".5" stroke-width=".8"/></svg>`).join('')}
/* realistic lace trim */
const LT=(()=>{const w=96,hole=(cx,cy,r)=>`M${r1(cx-r)} ${r1(cy)}a${r} ${r} 0 1 0 ${r1(2*r)} 0a${r} ${r} 0 1 0 ${r1(-2*r)} 0Z`;
  const tear=(cx,cy,a,ra,rb,wd)=>{const ux=Math.cos(a),uy=Math.sin(a),nx=-uy,ny=ux,p1=[cx+ux*ra,cy+uy*ra],p2=[cx+ux*rb,cy+uy*rb],m=[(p1[0]+p2[0])/2,(p1[1]+p2[1])/2];return `M${r1(p1[0])} ${r1(p1[1])}Q${r1(m[0]+nx*wd)} ${r1(m[1]+ny*wd)} ${r1(p2[0])} ${r1(p2[1])}Q${r1(m[0]-nx*wd)} ${r1(m[1]-ny*wd)} ${r1(p1[0])} ${r1(p1[1])}Z`};
  const cub=(t)=>{const a=[96,30],b=[92,78],c=[4,78],d=[0,30],u=1-t;return[u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]};
  let d=`M0 14H${w}V30C92 78 4 78 0 30Z`;
  for(const x of [12,36,60,84])d+=hole(x,22,3.4);
  for(let i=0;i<9;i++)d+=tear(48,30,Math.PI*(.12+i*.095),14,29,3);
  d+=hole(48,35,2.6);for(let i=0;i<6;i++){const a=i*Math.PI/3;d+=hole(48+Math.cos(a)*7,35+Math.sin(a)*7,1.5)}
  for(let t=.05;t<.96;t+=.075){const[x,y]=cub(t);d+=hole(x,y+2.4,1.9)}
  let net='';for(let x=-16;x<w+16;x+=8)net+=`M${x} 0L${x+14} 14M${x+14} 0L${x} 14`;
  return{d,net,stitch:'M90 30C86 70 10 70 6 30M0 16H96M0 28H96'}})();
const laceSVG=id=>`<svg width="100%" height="80" aria-hidden="true"><defs><pattern id="${id}" width="96" height="80" patternUnits="userSpaceOnUse"><path d="${LT.net}" stroke="#fffaf6" stroke-opacity=".8" stroke-width=".55" fill="none"/><path d="${LT.d}" fill="url(#g-lace)" fill-rule="evenodd" stroke="rgba(170,110,125,.4)" stroke-width=".5"/><path d="${LT.stitch}" stroke="rgba(190,130,145,.55)" stroke-width=".6" stroke-dasharray="1.4 2.2" fill="none"/></pattern></defs><rect width="100%" height="80" fill="url(#${id})" filter="url(#f-lace)"/></svg>`;

function drawBouquet(){const r=rng(11);let back='',stems='',leaves='',heads='';
  const bez=(a,b,c,d,t)=>{const u=1-t;return[u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]};
  const B=[['bud',112,150,26,'pr'],['bud',410,104,30,'pk'],['bud',528,170,22,'pl'],['cos',148,272,80,'pr'],['cos',466,262,84,'pl'],['cos',226,392,56,'bt'],['cos',392,396,58,'ro'],['peony',300,206,120,'pk','pr']];
  back+=breath(205,330,3,7)+breath(415,320,9,7)+breath(300,300,5,6);
  B.forEach(([t,x,y,R,g,g2],i)=>{const bx=300+(i-3.5)*3,P=[[bx,640],[bx,540],[x+(bx-x)*.35,y+(600-y)*.5],[x,y]];
    stems+=`<path d="M${r1(P[0][0])} 640C${r1(P[1][0])} 540 ${r1(P[2][0])} ${r1(P[2][1])} ${x} ${y}" stroke="#55612e" stroke-width="${t==='peony'?4.5:3}" fill="none" stroke-linecap="round"/><path d="M${r1(P[0][0]+1)} 640C${r1(P[1][0]+1)} 540 ${r1(P[2][0]+1)} ${r1(P[2][1])} ${x+1} ${y}" stroke="#a8b874" stroke-opacity=".5" stroke-width="1" fill="none"/>`;
    if(t!=='bud'){const side=x<300?-1:1,[lx,ly]=bez(...P,.55),[mx,my]=bez(...P,.75);leaves+=leaf(lx,ly,40+r()*20,side<0?200+r()*25:-25-r()*25)+leaf(mx,my,30+r()*14,side<0?-30-r()*20:205+r()*20,'lf2')}
    heads+=`<g transform="translate(${x} ${y})${t==='cos'?` rotate(${r1((r()-.5)*30)}) scale(1 ${r1(.86+r()*.1)})`:''}">${t==='peony'?peony(i*31+2,R,g,g2):t==='bud'?bud(R,g):flower(i*97+5,R,g)}</g>`});
  const W='M0 0C-4 -24 20 -50 54 -46C68 -42 48 -12 4 0Z',V='M4 -2C16 -18 32 -34 50 -42M10 -4C24 -14 38 -22 52 -30M20 -8L28 -30M34 -14L40 -34';
  const wing=(x,s,c)=>`<g transform="translate(${x} 0) scale(${s})" ${c?'class="wing"':''}><path d="${W}" fill="url(#g-wing)" stroke="rgba(110,40,75,.55)" stroke-width=".7"/><path d="${V}" stroke="#fff" stroke-opacity=".55" stroke-width=".5" fill="none"/></g>`;
  let body='';for(let i=0;i<9;i++)body+=`<ellipse cx="${30+i*7.4}" cy="0" rx="4.6" ry="${r1(3.4-i*.16)}" fill="url(#g-body)" stroke="rgba(0,0,0,.2)" stroke-width=".4"/>`;
  const df=`<g transform="translate(96 92) rotate(-22)"><g class="df">${wing(12,1,1)}${wing(20,.92,1)}<g transform="scale(1 -1)">${wing(12,1,0)}${wing(20,.92,0)}</g>${body}<ellipse cx="17" cy="0" rx="10" ry="6" fill="url(#g-body)"/><circle cx="3" cy="0" r="6.4" fill="#2f5f5a"/><circle cx="1" cy="-3.4" r="3.6" fill="#173430"/><circle cx="1" cy="3.4" r="3.6" fill="#173430"/><circle cx="0" cy="-4.4" r="1.1" fill="#fff"/></g></g>`;
  const bow=`<g transform="translate(300 520)"><path d="M0 0C-30 -44 -96 -34 -74 2C-62 16 -22 10 0 0Z" fill="url(#g-rib)" stroke="rgba(120,20,60,.35)" stroke-width=".8"/><path d="M0 0C30 -44 96 -34 74 2C62 16 22 10 0 0Z" fill="url(#g-rib)" stroke="rgba(120,20,60,.35)" stroke-width=".8"/><path d="M-5 4C-20 40 -34 80 -52 104L-36 99L-28 114C-15 74 -6 38 4 7Z" fill="url(#g-rib)"/><path d="M5 4C18 40 30 72 46 98L30 96L24 110C13 72 4 40 -3 7Z" fill="url(#g-rib)"/><ellipse rx="11" ry="13" fill="#d81159"/><ellipse cx="-3" cy="-4" rx="4" ry="5" fill="#fff" opacity=".35"/><path d="M-62 -8C-48 -24 -24 -18 -10 -5M62 -8C48 -24 24 -18 10 -5" stroke="#fff" stroke-opacity=".5" stroke-width="2" fill="none"/></g>`;
  $('#bouquet').innerHTML=back+stems+leaves+heads+bow+df;
  $('#aboutArt').innerHTML=`<rect x="10" y="10" width="240" height="280" rx="6" fill="#fffaf3" stroke="${C.olive}" stroke-width="2"/><rect x="24" y="24" width="212" height="252" fill="none" stroke="${C.sage}" stroke-dasharray="3 6"/><g transform="translate(130 136) scale(1.8)">${sprig(77,'pr')}</g><text x="130" y="270" text-anchor="middle" font-family="Patrick Hand" font-size="18" fill="${C.olive}">specimen no. 1, the gardener</text>`;
  starField($('#stars'),[[3,46,'d',10],[45,9,'s',14],[48,52,'d',12],[61,92,'s',13],[96,10,'d',14],[97,62,'s',12],[34,94,'d',9],[74,5,'s',11],[3,92,'s',14],[22,94,'d',10],[86,90,'d',12],[52,28,'d',7]],5);
  starField($('#stars2'),[[4,30,'s',16],[93,22,'d',14],[48,12,'d',9],[90,88,'s',18],[8,86,'d',12],[60,95,'s',11]],9);
  $('#lace1').innerHTML=laceSVG('lp1');
}

/* dot-matrix filigree, after a y2k pixel print */
const FL=(()=>{const W=520,H=300,c=document.createElement('canvas');c.width=W;c.height=H;const g=c.getContext('2d');g.lineCap='round';g.strokeStyle=g.fillStyle='#000';
  const spiral=(cx,cy,r0,turns,dir,lw)=>{g.lineWidth=lw;g.beginPath();for(let t=0;t<=1.0001;t+=.01){const a=dir*t*turns*6.283,rr=r0*(1-t*.85),x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;t?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()};
  const cv=(p,lw)=>{g.lineWidth=lw;g.beginPath();g.moveTo(...p[0]);g.bezierCurveTo(...p[1],...p[2],...p[3]);g.stroke()};
  const lf=(x,y,L,a)=>{g.save();g.translate(x,y);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(L/2,-L*.36,L,0);g.quadraticCurveTo(L/2,L*.36,0,0);g.fill();g.restore()};
  const ros=(x,y,rr)=>{for(let i=0;i<6;i++){const a=i*1.047;g.beginPath();g.arc(x+Math.cos(a)*rr,y+Math.sin(a)*rr,rr*.5,0,6.283);g.fill()}};
  cv([[14,34],[120,-6],[150,112],[250,64]],7);cv([[250,64],[320,20],[380,96],[470,42]],6);cv([[150,40],[190,0],[230,30],[214,8]],4);
  spiral(250,64,34,1.35,-1,5);spiral(470,42,22,1.25,1,4);spiral(112,72,26,1.15,1,5);spiral(214,10,10,1,1,3);
  cv([[40,34],[92,104],[18,172],[62,242]],6);spiral(64,252,24,1.35,-1,4);
  lf(160,44,40,-.6);lf(196,92,36,.5);lf(330,62,34,-.9);lf(384,82,30,.4);lf(60,142,34,2.4);lf(30,192,30,-.3);lf(420,30,26,-.4);
  ros(300,30,8);ros(424,74,7);ros(90,40,9);ros(46,206,6);
  g.lineWidth=2;g.setLineDash([2,8]);g.beginPath();g.arc(84,280,16,0,6.283);g.stroke();g.beginPath();g.arc(500,96,10,0,6.283);g.stroke();
  const d=g.getImageData(0,0,W,H).data,pts=[];for(let y=0;y<H;y+=6)for(let x=0;x<W;x+=6)if(d[(y*W+x)*4+3]>90)pts.push([x,y]);return{pts,W,H}})();
const pix=$('#pix'),pctx=pix.getContext('2d');let pmouse=null,praf=0,glint=new Set();
function pixDraw(){praf=0;const hr=$('#hero'),W=hr.clientWidth,H=hr.clientHeight,dpr=devicePixelRatio||1;if(!W)return;
  if(pix.width!==Math.round(W*dpr)||pix.height!==Math.round(H*dpr)){pix.width=Math.round(W*dpr);pix.height=Math.round(H*dpr)}
  pctx.setTransform(dpr,0,0,dpr,0,0);pctx.clearRect(0,0,W,H);
  const sc=Math.max(.4,Math.min(.8,W*.29/FL.W)),ds=Math.max(1.6,2.5*sc),dark=matchMedia('(prefers-color-scheme: dark)').matches&&document.documentElement.dataset.theme!=='light'||document.documentElement.dataset.theme==='dark';
  const gr=pctx.createLinearGradient(0,0,W,0);gr.addColorStop(0,'#d81159');gr.addColorStop(.3,'#a53860');gr.addColorStop(.7,'#606c38');gr.addColorStop(1,'#d81159');
  for(const flip of [0,1])FL.pts.forEach(([px,py],i)=>{const x=flip?W-14-px*sc:14+px*sc,y=14+py*sc;let k=1;if(pmouse){const dd=Math.hypot(x-pmouse[0],y-pmouse[1]);if(dd<100)k=1+(1-dd/100)*1.3}
    const gl=glint.has(i*2+flip),z=ds*k*(gl?1.7:1);pctx.fillStyle=gl||k>1.4?(dark?'#fff3c4':'#ffffff'):gr;pctx.fillRect(x-z/2,y-z/2,z,z)})}
const pixSoon=()=>{if(!praf)praf=requestAnimationFrame(pixDraw)};
$('#hero').addEventListener('pointermove',e=>{const r=$('#hero').getBoundingClientRect();pmouse=[e.clientX-r.left,e.clientY-r.top];pixSoon()});
$('#hero').addEventListener('pointerleave',()=>{pmouse=null;pixSoon()});
addEventListener('resize',pixSoon);
if(!reduce)setInterval(()=>{if(document.body.dataset.view!=='home'||document.hidden)return;glint=new Set(Array.from({length:30},()=>Math.floor(Math.random()*FL.pts.length*2)));pixSoon()},420);

/* daily ritual */
const AFF=["I am allowed to take up space, softly and fully.","Today I meet myself with patience instead of pressure.","My curiosity is a compass, and it is pointing somewhere good.","I do not have to finish everything to be enough.","Good things grow in me even when I cannot see them yet.","I trust the slow work of becoming.","My questions are worth asking out loud.","I am safe to rest, and rest is part of the work.","I choose thoughts that feel like sunlight.","I let go of what was never mine to carry.","Every small step I take today counts.","I am learning, and learning looks messy. That is fine.","My voice belongs in the room.","I can begin again at any moment of this day.","I deserve the same kindness I give my friends.","I welcome surprises; life is quietly on my side.","What I make with care has value.","I am rooted, and I can still bend.","Today I notice beauty on purpose.","I release comparison and return to my own path.","My mind is a garden, and I decide what to water.","I am proud of how far I have come.","I am open to help, ideas and joy.","I am exactly where I need to be to start."];
const GRAT=["Who made your week a little lighter?","What small comfort did you almost forget to notice today?","Which part of your body carried you well today?","What is something you know now that you didn't a year ago?","What smell, song or taste made you happy recently?","Which tiny win deserves a thank-you?","What in your room are you quietly glad to own?","Who taught you something without meaning to?","What did the weather give you today?","Which mistake turned out to be useful?","What are you looking forward to, even a little?","What made you laugh this week?","Which place makes you feel most like yourself?","What is a question you're grateful to be curious about?","Who would you thank if they could read this?","What did you do today that past-you would be proud of?"];
const pick=a=>a[Math.floor(Math.random()*a.length)];
function dealDeck(){const dk=$('#deck');dk.classList.remove('done');$('#reshuffle').hidden=true;$('#deckNote').textContent='Pick any card from the fan.';
  const backArt=i=>`<svg viewBox="-50 -50 100 100"><path d="${sketchStar(30,i*13+3)}" fill="#ffee9d" fill-opacity=".35" stroke="#ffee9d" stroke-width="2" stroke-linejoin="round"/><path class="tw" style="animation-delay:-${i*.4}s" d="${sparkle(9)}" transform="translate(28 -30)" fill="url(#g-spk)"/></svg>`;
  dk.innerHTML=Array.from({length:7},(_,i)=>`<button class="card" style="--r:${(i-3)*9}deg" aria-label="Card ${i+1} of 7, face down"><span class="inner"><span class="back">${backArt(i)}</span><span class="front"></span></span></button>`).join('')}
$('#deck').addEventListener('click',e=>{const c=e.target.closest('.card');if(!c||$('#deck').classList.contains('done'))return;const a=pick(AFF);c.querySelector('.front').textContent=a;c.setAttribute('aria-label','Your affirmation: '+a);
  $('#deck').classList.add('done');c.classList.add('picked');$('#deckNote').textContent=a;$('#reshuffle').hidden=false;const b=c.getBoundingClientRect();spawn(b.left+b.width/2,b.top,24,true)});
$('#reshuffle').addEventListener('click',dealDeck);
let jag=[];
function newSheet(){const r=Math.random;jag=Array.from({length:17},(_,k)=>[r1(50+(k%2?1:-1)*(1+r()*3.2)),r1(k*100/16)]);
  const L=o=>`polygon(0% 0%,${jag.map(([x,y])=>`${r1(x+o)}% ${y}%`).join(',')},0% 100%)`,R=o=>`polygon(${jag.map(([x,y])=>`${r1(x+o)}% ${y}%`).join(',')},100% 100%,100% 0%)`;
  $$('#paper .pl').forEach(e=>e.style.clipPath=L(e.classList.contains('e')?1.1:0));$$('#paper .pr').forEach(e=>e.style.clipPath=R(e.classList.contains('e')?-1.1:0));
  $$('#paper .pc').forEach(e=>e.style.transform='');$('#paper').classList.remove('torn');$('#paper').setAttribute('role','button');$('#paper').tabIndex=0;
  $('#gPrompt').textContent=pick(GRAT);$('#gIn').value='';$('#newSheet').hidden=true}
$('#seal').innerHTML=`<svg viewBox="-20 -20 40 40"><path d="${sketchStar(14,77)}" fill="none" stroke="#ffe3ea" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
let tearAct=null;
const tearOpen=()=>{const p=$('#paper');p.classList.add('torn');$$('#paper .pc').forEach(e=>e.style.transform='');p.removeAttribute('role');p.tabIndex=-1;$('#newSheet').hidden=false;const b=$('#seal').getBoundingClientRect();spawn(b.left+33,b.top+33,30,true);setTimeout(()=>$('#gIn').focus({preventScroll:true}),700)};
$('#paper').addEventListener('pointerdown',e=>{if($('#paper').classList.contains('torn'))return;tearAct={x:e.clientX,y:e.clientY,m:0}});
addEventListener('pointermove',e=>{if(!tearAct)return;const m=Math.min(1,Math.hypot(e.clientX-tearAct.x,e.clientY-tearAct.y)/140);tearAct.m=m;
  $$('#paper .pl').forEach(el=>el.style.transform=`translateX(${-m*16}px) rotate(${-m*3}deg)`);$$('#paper .pr').forEach(el=>el.style.transform=`translateX(${m*16}px) rotate(${m*3}deg)`)});
addEventListener('pointerup',()=>{if(!tearAct)return;const m=tearAct.m;tearAct=null;if(m>.45||m<.03)tearOpen();else $$('#paper .pc').forEach(el=>el.style.transform='')});
$('#paper').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&!$('#paper').classList.contains('torn')){e.preventDefault();tearOpen()}});
$('#newSheet').addEventListener('click',newSheet);
const renderJar=()=>{const j=lsGet('blairspace.jar',[]);$('#jar').innerHTML=j.slice(0,4).map(x=>`<li><b>${esc(fmt(x.d))}</b>${esc(x.t)}</li>`).join('')};
$('#gForm').addEventListener('submit',e=>{e.preventDefault();const t=$('#gIn').value.trim();if(!t)return;const j=lsGet('blairspace.jar',[]);j.unshift({d:today(),t,q:$('#gPrompt').textContent});lsSet('blairspace.jar',j.slice(0,60));$('#gIn').value='';renderJar();const b=$('#gIn').getBoundingClientRect();spawn(b.left+b.width/2,b.top,18,true)});
dealDeck();newSheet();renderJar();

/* sample content (replaced in spirit as soon as Blair publishes) */
const SAMPLES=[
 {id:'r1',sample:1,kind:'classic',where:'research',stage:'growing',date:'2026-11-02',title:'Moss as tiny city air-conditioners',tags:['Urban ecology','moss','heat'],body:'<p>Some rooftops in my neighbourhood are carpeted in moss, and on hot afternoons they feel noticeably cooler to stand near. This project asks a small, stubborn question: how much heat does a patch of urban moss actually soak up?</p><h2>What I\'m doing</h2><p>Twice a week I measure surface temperature on four mossy patches and four bare ones, at the same times of day, and keep notes on humidity and shade.</p><ul><li>Week one: the moss runs cooler on every reading</li><li>Week three: the gap shrinks after dry spells</li></ul><blockquote>Working guess: moss cools mostly by holding water, so drought matters more than species.</blockquote>'},
 {id:'r2',sample:1,kind:'classic',where:'research',stage:'seedling',date:'2026-10-12',title:'What people hum when they are thinking',tags:['Cognition','sound','habits'],body:'<p>A seedling of an idea. When people concentrate, some hum. Is it the same tune every time, and does it change with the kind of problem?</p><p>First step: a tiny survey and a week of my own hum diary.</p>'},
 {id:'r3',sample:1,kind:'classic',where:'research',stage:'pressed',date:'2026-07-20',title:'Counting pollinator visits on one balcony',tags:['Field notes','bees','balcony'],body:'<p>Over six weeks I logged every visitor to the twelve pots on my balcony. Lavender won by a mile, and the hoverflies were busier than I expected.</p><h2>What I learned</h2><p>Bloom timing mattered more than flower colour. A small staggered planting kept visits steady across the summer.</p>'},
 {id:'j1',sample:1,kind:'classic',where:'journal',date:'2026-11-20',title:'On starting before you feel ready',tags:['thought dump','process'],body:'<p>I keep waiting to feel like a real researcher before I write anything down. Today I decided the notebook doesn\'t care.</p><p>So here is the rule for this space: messy is allowed, half-finished is allowed, and every page counts.</p><h2>Things I want to try</h2><ul><li>One small experiment a month</li><li>Write the question before the answer</li><li>Press a flower from every walk</li></ul>'},
 {id:'j2',sample:1,kind:'creative',where:'journal',date:'2026-11-28',title:'Moodboard for winter reading',tags:['canvas','books'],board:null},
 {id:'j3',sample:1,kind:'classic',where:'journal',date:'2026-10-30',title:'Notes from a slow Sunday',tags:['slow living'],body:'<p>Rain all morning. I re-potted the fern, read three chapters, and drew the same leaf eleven times until it looked right.</p><blockquote>Slow days are where the good questions hide.</blockquote>'}];
(()=>{const items=[],swirl=[],wave=[];for(let i=0;i<80;i++){const a=i*.28,rr=6+i*1.1;swirl.push([r1(560+Math.cos(a)*rr),r1(150+Math.sin(a)*rr)])}
  for(let i=0;i<60;i++)wave.push([r1(60+i*7),r1(205+Math.sin(i*.45)*9)]);
  items.push({t:'path',id:'p1',pts:wave,color:C.rose,w:5},{t:'path',id:'p2',pts:swirl,color:C.olive,w:4},
   {t:'text',id:'t1',x:56,y:110,w:420,html:'Winter reading',font:'Dancing Script',size:64,color:C.rasp},
   {t:'text',id:'t2',x:70,y:240,w:300,html:'1. a book about mushrooms<br>2. letters between two botanists<br>3. something with a lighthouse',font:'Caveat',size:30,color:C.olive},
   {t:'text',id:'t3',x:430,y:250,w:240,html:'read by the window, tea, no phone',font:'Caveat',size:28,color:C.plum});
  SAMPLES.find(p=>p.id==='j2').board={bg:{pattern:'dots',color:'#fff6c8',img:''},items}})();

let remote=[];
const all=()=>{const ids=new Set(),out=[];for(const p of [...mine.filter(p=>p.status==='published'),...remote])if(!ids.has(p.id)){ids.add(p.id);out.push(p)}
  return (out.length?out:SAMPLES).slice().sort((a,b)=>a.date<b.date?1:a.date>b.date?-1:0)};
/* published posts live as files in posts/ (see README); the preview has none and falls back */
fetch('posts/index.json',{cache:'no-cache'}).then(r=>r.ok?r.json():[]).then(j=>{if(Array.isArray(j)&&j.length){remote=j.filter(p=>p&&p.id&&p.date);route()}}).catch(()=>{});
const GH=()=>lsGet('blairspace.gh',{});
const b64=str=>{const by=new TextEncoder().encode(str);let bin='';for(let i=0;i<by.length;i+=32768)bin+=String.fromCharCode(...by.subarray(i,i+32768));return btoa(bin)};
async function ghPut(post){const g=GH();if(!g.owner||!g.repo||!g.token)return 'off';
  const path=`posts/${post.id}.json`,api=`https://api.github.com/repos/${encodeURIComponent(g.owner)}/${encodeURIComponent(g.repo)}/contents/${path}`,h={Authorization:'Bearer '+g.token,Accept:'application/vnd.github+json'};
  const br=g.branch||'main';let sha;const cur=await fetch(api+'?ref='+encodeURIComponent(br),{headers:h});if(cur.ok)sha=(await cur.json()).sha;
  const clean={...post};delete clean.updated;
  const r=await fetch(api,{method:'PUT',headers:h,body:JSON.stringify({message:(sha?'Update ':'Publish ')+(post.title||post.id),content:b64(JSON.stringify(clean,null,1)),branch:br,sha})});
  if(!r.ok)throw new Error('GitHub said '+r.status);return 'ok'}
const excerpt=p=>{const t=p.kind==='classic'?textOf(p.body):(p.board?.items||[]).filter(i=>i.t==='text').map(i=>textOf(i.html)).join(' · ');return t.length>150?t.slice(0,147).trimEnd()+'...':t||'A page without words yet.'};

const specCard=p=>{const sd=hsh(p.id),gk=['pr','pl','ro','pk','bt'][sd%5];
  return `<a class="spec" href="#read-${esc(p.id)}"><svg viewBox="-48 -60 96 130" aria-hidden="true">${sprig(sd,gk)}</svg><div><span class="stage s-${esc(p.stage||'seedling')}">${STAGE[p.stage]||'Seedling'}</span><h3>${esc(p.title||'Untitled')}</h3><p class="field">${esc((p.tags||[])[0]||'Research')}</p><p>${esc(excerpt(p))}</p><p class="meta">${fmt(p.date)}${p.sample?' · sample':''}</p></div></a>`};
const letterCard=p=>{const[y,m,d]=p.date.split('-').map(Number);
  return `<a class="letter" href="#read-${esc(p.id)}"><span class="stamp"><b>${d}</b>${MON[m-1]}<br>${y}</span><div><h3>${esc(p.title||'Untitled')}</h3><p>${esc(excerpt(p))}</p><p class="meta">${p.kind==='creative'?'Canvas page':'Notebook page'}${(p.tags||[]).length?' · '+esc(p.tags.join(', ')):''}${p.sample?' · sample':''}</p></div></a>`};

/* petals */
const cv=$('#petals'),cx=cv.getContext('2d');let PT=[],raf=0,lastSpawn=0;
const sizeCv=()=>{const d=devicePixelRatio||1;cv.width=innerWidth*d;cv.height=innerHeight*d;cx.setTransform(d,0,0,d,0,0)};sizeCv();addEventListener('resize',sizeCv);
const PCOL=[C.pink,C.rose,C.rasp,C.butter,C.sage,C.plum];
function spawn(x,y,n,burst){if(reduce)return;for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,sp=burst?2+Math.random()*4:.4+Math.random();PT.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-(burst?2:0),r:Math.random()*6,vr:(Math.random()-.5)*.2,s:4+Math.random()*5,c:PCOL[Math.floor(Math.random()*PCOL.length)],k:Math.random()<.4,l:1})}if(PT.length>220)PT.splice(0,PT.length-220);if(!raf)raf=requestAnimationFrame(tick)}
function tick(){cx.clearRect(0,0,innerWidth,innerHeight);for(const p of PT){p.vy+=.06;p.vx*=.98;p.x+=p.vx+Math.sin(p.r)*.4;p.y+=p.vy;p.r+=p.vr;p.l-=.012;cx.save();cx.globalAlpha=Math.max(p.l,0);cx.translate(p.x,p.y);cx.rotate(p.r);cx.beginPath();if(p.k){const q=p.s*1.3;cx.fillStyle='#fff8d6';cx.moveTo(0,-q);cx.quadraticCurveTo(0,0,q,0);cx.quadraticCurveTo(0,0,0,q);cx.quadraticCurveTo(0,0,-q,0);cx.quadraticCurveTo(0,0,0,-q)}else{cx.fillStyle=p.c;cx.ellipse(0,0,p.s,p.s*.55,0,0,Math.PI*2)}cx.fill();cx.restore()}PT=PT.filter(p=>p.l>0&&p.y<innerHeight+20);raf=PT.length?requestAnimationFrame(tick):0}
addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||document.body.dataset.view==='creative'||document.body.dataset.view==='classic')return;const t=performance.now();if(t-lastSpawn>45){lastSpawn=t;spawn(e.clientX,e.clientY,1,false)}});

/* hero: names and planting */
const NAMES=["Blair's space","Blairbarium","Petal & Ponder","The Pressed Page","Wildthought Garden"];
let ni=Math.max(0,NAMES.indexOf(lsGet('blairspace.name',NAMES[0])));
const setName=()=>{$('#name').textContent=NAMES[ni];$$('footer b').forEach(b=>b.textContent=NAMES[ni])};setName();
$('#name').addEventListener('click',e=>{ni=(ni+1)%NAMES.length;setName();lsSet('blairspace.name',NAMES[ni]);const b=e.currentTarget.getBoundingClientRect();spawn(b.left+b.width/2,b.top+b.height/2,26,true)});
$('#hero').addEventListener('click',e=>{if(e.target.closest('a,button'))return;const h=$('#hero').getBoundingClientRect(),s=document.createElement('span');s.className='sprout';s.style.left=(e.clientX-h.left)+'px';s.style.top=(e.clientY-h.top)+'px';const sd=Math.floor(Math.random()*1e6),gk=['pr','pl','ro','pk','bt'][sd%5];s.innerHTML=`<svg viewBox="-30 -50 60 116" width="56" height="84">${sprig(sd,gk)}</svg>`;const box=$('#sprouts');box.appendChild(s);if(box.children.length>30)box.firstChild.remove()});
$$('.bloom').forEach(b=>{const[s,g]=b.dataset.f.split(',');b.querySelector('svg').innerHTML=flower(+s,52,g)});
$('#cflower').innerHTML=flower(41,50,'pr');

/* compass */
const comp=$('#compass'),cb=$('#cbtn');
const closeMenu=()=>{comp.classList.remove('open');cb.setAttribute('aria-expanded','false')};
cb.addEventListener('click',()=>{const o=comp.classList.toggle('open');cb.setAttribute('aria-expanded',o);if(o){const b=cb.getBoundingClientRect();spawn(b.left+32,b.top+32,10,true)}});
addEventListener('click',e=>{if(!e.target.closest('#compass'))closeMenu()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});

/* home, research, journal */
function renderHome(){const a=all();$('#sampleNote').hidden=!a.some(p=>p.sample);$('#freshPosts').innerHTML=a.filter(p=>p.where==='journal').slice(0,3).map(letterCard).join('');$('#freshResearch').innerHTML=a.filter(p=>p.where==='research').slice(0,2).map(specCard).join('')}
let rf='all';
function renderResearch(){const a=all().filter(p=>p.where==='research');
  $('#chips').innerHTML=[['all','Everything'],...Object.entries(STAGE)].map(([k,l])=>`<button class="chip" data-k="${k}" aria-pressed="${rf===k}">${l} (${k==='all'?a.length:a.filter(p=>p.stage===k).length})</button>`).join('');
  const list=a.filter(p=>rf==='all'||p.stage===rf);$('#rGrid').innerHTML=list.length?list.map(specCard).join(''):'<p class="empty">Nothing at this stage yet.</p>'}
$('#chips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(b){rf=b.dataset.k;renderResearch()}});
function renderJournal(){$('#jList').innerHTML=all().filter(p=>p.where==='journal').map(letterCard).join('')}

/* desk */
let curId=lsGet('blairspace.cur',null);
const setCur=id=>{curId=id;lsSet('blairspace.cur',id)};
function goEdit(kind,id){setCur(id);if(location.hash==='#'+kind)route();else location.hash=kind}
function renderDesk(){const L=[...mine].sort((a,b)=>(b.updated||0)-(a.updated||0));
  $('#drafts').innerHTML=L.length?L.map(p=>`<div class="drow"><span class="t">${esc(p.title||'Untitled')}</span><span class="meta">${p.kind==='creative'?'Canvas':'Notebook'} · ${p.status==='published'?'Published in '+(p.where==='research'?'the greenhouse':'the journal'):'Draft'} · ${fmt(p.date)}</span><button class="btn ghost" data-open="${esc(p.id)}">Open</button><button class="btn ghost" data-del="${esc(p.id)}">Delete</button></div>`).join(''):'<p class="empty">No pages yet. Pick a notebook or a canvas above and start writing; it saves on its own.</p>'}
$('#drafts').addEventListener('click',e=>{const o=e.target.closest('[data-open]'),d=e.target.closest('[data-del]');
  if(o){const p=mine.find(x=>x.id===o.dataset.open);if(p)goEdit(p.kind,p.id)}
  if(d){if(d.dataset.sure){mine=mine.filter(x=>x.id!==d.dataset.del);persist();renderDesk()}else{d.dataset.sure=1;d.textContent='Sure? Tap again';setTimeout(()=>{if(d.isConnected){delete d.dataset.sure;d.textContent='Delete'}},3000)}}});
$('#newClassic').addEventListener('click',()=>goEdit('classic',null));
$('#newCreative').addEventListener('click',()=>goEdit('creative',null));

function getCur(kind){let d=mine.find(p=>p.id===curId&&p.kind===kind);if(!d){d={id:uid(),kind,title:'',date:today(),status:'draft',where:'journal',stage:'seedling',tags:[]};if(kind==='classic')d.body='';else d.board=null;setCur(d.id)}return d}
function saveDoc(d,el){d.updated=Date.now();if(!mine.includes(d))mine.unshift(d);const ok=persist();el.textContent=ok?(d.status==='published'?'Saved and published':'Saved on this device'):'Could not save: this browser is out of room';return ok}
function publish(d,el){d.status='published';if(!d.title.trim())d.title=d.kind==='creative'?'Untitled canvas':'Untitled thought';if(!saveDoc(d,el))return;
  const g=GH();if(!(g.owner&&g.repo&&g.token)){location.hash='read-'+d.id;return}
  el.textContent='Sending to GitHub...';ghPut(d).then(()=>{lsSet('blairspace.ghnote','Sent "'+d.title+'" to GitHub. It goes live after the next build.');location.hash='read-'+d.id}).catch(err=>{el.textContent='Saved here, but GitHub refused: '+err.message+'. Check the settings on the desk.'})}
{const g=GH();$('#ghOwner').value=g.owner||'';$('#ghRepo').value=g.repo||'';$('#ghBranch').value=g.branch||'main';$('#ghToken').value=g.token?'••••••••':'';if(g.token)$('#ghStatus').textContent='Connected to '+g.owner+'/'+g.repo}
$('#ghSave').addEventListener('click',async()=>{const old=GH(),t=$('#ghToken').value.trim(),g={owner:$('#ghOwner').value.trim(),repo:$('#ghRepo').value.trim(),branch:$('#ghBranch').value.trim()||'main',token:t.startsWith('••')?old.token:t};
  lsSet('blairspace.gh',g);$('#ghStatus').textContent='Testing...';
  try{const r=await fetch(`https://api.github.com/repos/${encodeURIComponent(g.owner)}/${encodeURIComponent(g.repo)}`,{headers:{Authorization:'Bearer '+g.token,Accept:'application/vnd.github+json'}});$('#ghStatus').textContent=r.ok?'Connected to '+g.owner+'/'+g.repo:'GitHub answered '+r.status+'. Check the names and the key.'}
  catch(e){$('#ghStatus').textContent='Could not reach GitHub from this page. The preview blocks it; your live site will not.'}});
$('#ghForget').addEventListener('click',()=>{const g=GH();delete g.token;lsSet('blairspace.gh',g);$('#ghToken').value='';$('#ghStatus').textContent='Key forgotten on this device.'});

/* classic notebook */
let cdoc=null,ct=0;
const stageVis=()=>{$('#cStage').hidden=$('#cWhere').value!=='research'};
function openClassic(){cdoc=getCur('classic');$('#cTitle').value=cdoc.title;$('#cBody').innerHTML=cdoc.body||'';$('#cTags').value=(cdoc.tags||[]).join(', ');$('#cWhere').value=cdoc.where||'journal';$('#cStage').value=cdoc.stage||'seedling';stageVis();$('#cSaved').textContent=cdoc.status==='published'?'Published':'Draft';$('#cPub').textContent=cdoc.status==='published'?'Update':'Publish'}
function cSync(){if(!cdoc)return;cdoc.title=$('#cTitle').value;cdoc.body=$('#cBody').innerHTML;cdoc.tags=$('#cTags').value.split(',').map(s=>s.trim()).filter(Boolean);cdoc.where=$('#cWhere').value;cdoc.stage=$('#cStage').value}
const cLater=()=>{$('#cSaved').textContent='Writing...';clearTimeout(ct);ct=setTimeout(()=>{cSync();if(cdoc.title||textOf(cdoc.body))saveDoc(cdoc,$('#cSaved'))},500)};
['#cTitle','#cBody','#cTags'].forEach(s=>$(s).addEventListener('input',cLater));
['#cWhere','#cStage'].forEach(s=>$(s).addEventListener('change',()=>{stageVis();cLater()}));
$('#cBody').addEventListener('paste',e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))});
$$('.fmt button').forEach(b=>{b.addEventListener('mousedown',e=>e.preventDefault());b.addEventListener('click',()=>{const c=b.dataset.c;$('#cBody').focus();
  const blk=String(document.queryCommandValue('formatBlock')).toLowerCase();
  if(c==='h2')document.execCommand('formatBlock',false,blk==='h2'?'p':'h2');
  else if(c==='quote')document.execCommand('formatBlock',false,blk==='blockquote'?'p':'blockquote');
  else if(c==='hl')document.execCommand('hiliteColor',false,'#ffee9d');
  else document.execCommand(c);cLater()})});
$('#cPub').addEventListener('click',()=>{clearTimeout(ct);cSync();publish(cdoc,$('#cSaved'))});

/* the infinite board, used by the canvas editor and the reader */
const lum=h=>{const n=parseInt(String(h).slice(1),16);if(isNaN(n))return 1;return(.299*(n>>16&255)+.587*(n>>8&255)+.114*(n&255))/255};
const pd=p=>{if(!p.length)return'';if(p.length<3)return`M${p[0][0]} ${p[0][1]}L${p[p.length-1][0]+.01} ${p[p.length-1][1]}`;let s=`M${p[0][0]} ${p[0][1]}`;for(let i=1;i<p.length-1;i++)s+=`Q${p[i][0]} ${p[i][1]} ${r1((p[i][0]+p[i+1][0])/2)} ${r1((p[i][1]+p[i+1][1])/2)}`;const l=p[p.length-1];return s+`L${l[0]} ${l[1]}`};
const blankBoard=()=>({bg:{pattern:'dots',color:'#fff6c8',img:''},items:[]});
function Board(root,o={}){const ro=!!o.readonly;
  root.classList.add('board');if(ro)root.classList.add('ro');
  root.innerHTML='<div class="bgimg"></div><div class="world"></div>';
  const bgi=root.children[0],world=root.children[1];
  let d=blankBoard(),v={x:0,y:0,z:1},tool='move',sel=null,hist=[],act=null,space=false,skip=false;
  const st={color:C.rasp,bw:4,font:'Montserrat',fs:32};
  const changed=()=>o.onChange&&o.onChange();
  const snap=()=>{hist.push(JSON.stringify(d.items));if(hist.length>80)hist.shift()};
  const find=id=>d.items.find(i=>i.id===id);
  const elOf=id=>world.querySelector(`[data-id="${id}"]`);
  const toW=e=>{const r=root.getBoundingClientRect();return[(e.clientX-r.left-v.x)/v.z,(e.clientY-r.top-v.y)/v.z]};
  function view(){world.style.transform=`translate(${v.x}px,${v.y}px) scale(${v.z})`;const g=26*v.z;root.style.backgroundSize=d.bg.pattern==='lines'?`100% ${g}px`:`${g}px ${g}px`;root.style.backgroundPosition=`${v.x}px ${v.y}px`;o.onView&&o.onView(v.z)}
  function bg(){const b=d.bg,dark=lum(b.color)<.45,c=dark?'rgba(255,255,255,.22)':'rgba(96,108,56,.34)';root.style.backgroundColor=b.color;
    root.style.backgroundImage={dots:`radial-gradient(circle at 50% 50%,${c} 1.6px,transparent 2.1px)`,grid:`linear-gradient(${c} 1px,transparent 1px),linear-gradient(90deg,${c} 1px,transparent 1px)`,lines:`linear-gradient(transparent calc(100% - 1px),${c} 0)`}[b.pattern]||'none';
    bgi.style.backgroundImage=b.img?`url("${b.img}")`:'none';view()}
  const place=(e,it)=>{e.style.left=it.x+'px';e.style.top=it.y+'px';e.style.width=it.w+'px'};
  function mk(it){if(it.t==='path'){const s=document.createElementNS(NS,'svg');s.setAttribute('class','pth');s.setAttribute('width','1');s.setAttribute('height','1');s.dataset.id=it.id;const p=document.createElementNS(NS,'path');p.setAttribute('d',pd(it.pts));p.setAttribute('stroke',it.color);p.setAttribute('stroke-width',it.w);p.setAttribute('fill','none');p.setAttribute('stroke-linecap','round');p.setAttribute('stroke-linejoin','round');s.appendChild(p);return s}
    const e=document.createElement('div');e.className='item '+it.t;e.dataset.id=it.id;place(e,it);
    if(it.t==='text'){const t=document.createElement('div');t.className='txt';t.innerHTML=it.html||'';t.style.fontFamily=FAM[it.font]||FAM.Caveat;t.style.fontSize=it.size+'px';t.style.color=it.color;if(!ro){t.contentEditable='true'}e.appendChild(t)}
    else{const im=document.createElement('img');im.src=it.src;im.alt='';im.draggable=false;e.appendChild(im)}
    if(!ro)e.insertAdjacentHTML('beforeend','<button class="x" aria-label="Delete">&times;</button><span class="rs"></span>');
    if(it.id===sel)e.classList.add('sel');return e}
  function render(){world.replaceChildren(...d.items.map(mk))}
  function select(id){sel=id;$$('.item',world).forEach(e=>e.classList.toggle('sel',e.dataset.id===id));o.onSelect&&o.onSelect(find(id))}
  function remove(id){d.items=d.items.filter(i=>i.id!==id);const e=elOf(id);if(e)e.remove();if(sel===id)select(null);changed()}
  function zoomAt(px,py,f){const nz=Math.min(4,Math.max(.15,v.z*f));v.x=px-(px-v.x)*nz/v.z;v.y=py-(py-v.y)*nz/v.z;v.z=nz;view()}
  function fit(){const W=root.clientWidth,H=root.clientHeight;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
    for(const it of d.items){if(it.t==='path'){for(const[a,b]of it.pts){x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}}else{const e=elOf(it.id),h=it.t==='img'?it.w*(it.ar||1):(e?e.offsetHeight:60);x0=Math.min(x0,it.x);y0=Math.min(y0,it.y);x1=Math.max(x1,it.x+it.w);y1=Math.max(y1,it.y+h)}}
    if(x0>x1){v={x:W*.3,y:H*.3,z:1}}else{const z=Math.min(1.2,(W-120)/Math.max(x1-x0,1),(H-160)/Math.max(y1-y0,1));v.z=Math.max(.15,z);v.x=(W-(x1-x0)*v.z)/2-x0*v.z;v.y=(H-(y1-y0)*v.z)/2-y0*v.z}view()}
  function addText(p){snap();const it={t:'text',id:uid(),x:r1(p[0]),y:r1(p[1]-st.fs*.7),w:Math.max(180,st.fs*8),html:'',font:st.font,size:st.fs,color:st.color};d.items.push(it);const e=mk(it);world.appendChild(e);select(it.id);skip=true;e.querySelector('.txt').focus()}
  function addImage(src,ar,p){const W=root.clientWidth,H=root.clientHeight;p=p||[(W/2-v.x)/v.z,(H/2-v.y)/v.z];snap();const w=Math.round(Math.min(340,360/v.z));const it={t:'img',id:uid(),x:r1(p[0]-w/2),y:r1(p[1]-w*ar/2),w,src,ar};d.items.push(it);world.appendChild(mk(it));select(it.id);changed()}
  function erase(p){const r=12/v.z;for(const it of [...d.items])if(it.t==='path'&&it.pts.some(([a,b])=>Math.hypot(a-p[0],b-p[1])<r+it.w/2)){d.items=d.items.filter(i=>i!==it);const e=elOf(it.id);if(e)e.remove();act.hit=true}}
  root.addEventListener('pointerdown',e=>{if(e.button>1)return;const p=toW(e),el=e.target.closest('.item'),it=el&&find(el.dataset.id);
    if(!ro&&it&&e.target.closest('.x')){e.preventDefault();snap();remove(it.id);return}
    if(!ro&&it&&e.target.closest('.rs')){e.preventDefault();snap();act={k:'rs',it,el,sx:e.clientX,w0:it.w};return}
    const t=ro||space||e.button===1?'hand':tool;
    if(t==='hand'||(t==='move'&&!it)){if(t==='move'){select(null);if(document.activeElement?.closest?.('.board'))document.activeElement.blur()}act={k:'pan',sx:e.clientX,sy:e.clientY,vx:v.x,vy:v.y};root.classList.add('panning');return}
    if(t==='move'){const tx=e.target.closest('.txt');if(tx&&document.activeElement===tx)return;e.preventDefault();document.activeElement?.blur?.();select(it.id);snap();act={k:'drag',it,el,sx:e.clientX,sy:e.clientY,x0:it.x,y0:it.y,moved:false};return}
    if(t==='text'){if(it&&it.t==='text'){select(it.id);return}e.preventDefault();addText(p);return}
    if(t==='brush'){e.preventDefault();snap();const n={t:'path',id:uid(),pts:[[r1(p[0]),r1(p[1])]],color:st.color,w:st.bw};d.items.push(n);const s=mk(n);world.appendChild(s);act={k:'draw',it:n,s};return}
    if(t==='erase'){e.preventDefault();snap();act={k:'erase',hit:false};erase(p)}});
  addEventListener('pointermove',e=>{if(!act)return;
    if(act.k==='pan'){v.x=act.vx+e.clientX-act.sx;v.y=act.vy+e.clientY-act.sy;view()}
    else if(act.k==='drag'){const dx=(e.clientX-act.sx)/v.z,dy=(e.clientY-act.sy)/v.z;if(Math.abs(dx)+Math.abs(dy)>1)act.moved=true;act.it.x=r1(act.x0+dx);act.it.y=r1(act.y0+dy);place(act.el,act.it)}
    else if(act.k==='rs'){act.it.w=Math.max(60,r1(act.w0+(e.clientX-act.sx)/v.z));place(act.el,act.it)}
    else if(act.k==='draw'){const p=toW(e),l=act.it.pts[act.it.pts.length-1];if(Math.hypot(p[0]-l[0],p[1]-l[1])>2/v.z){act.it.pts.push([r1(p[0]),r1(p[1])]);act.s.firstChild.setAttribute('d',pd(act.it.pts))}}
    else if(act.k==='erase')erase(toW(e))});
  const end=()=>{if(!act)return;const a=act;act=null;root.classList.remove('panning');if((a.k==='drag'&&!a.moved)||(a.k==='erase'&&!a.hit))hist.pop();else if(a.k!=='pan')changed()};
  addEventListener('pointerup',end);addEventListener('pointercancel',end);
  root.addEventListener('dblclick',e=>{if(ro)return;const tx=e.target.closest('.txt');if(tx){tx.focus();return}if(tool==='move'&&!e.target.closest('.item'))addText(toW(e))});
  root.addEventListener('wheel',e=>{const r=root.getBoundingClientRect();if(e.ctrlKey||e.metaKey){e.preventDefault();zoomAt(e.clientX-r.left,e.clientY-r.top,Math.exp(-e.deltaY*.01))}else if(!ro){e.preventDefault();v.x-=e.deltaX;v.y-=e.deltaY;view()}},{passive:false});
  if(!ro){
    world.addEventListener('input',e=>{const t=e.target.closest('.txt');if(!t)return;const it=find(t.closest('.item').dataset.id);if(it){it.html=t.innerHTML;changed()}});
    world.addEventListener('focusin',e=>{if(e.target.closest('.txt')){if(!skip)snap();skip=false}});
    world.addEventListener('focusout',e=>{const t=e.target.closest('.txt');if(!t)return;const id=t.closest('.item').dataset.id;if(!t.textContent.trim()&&!t.querySelector('img'))setTimeout(()=>{if(document.activeElement!==t&&find(id))remove(id)},0)});
    world.addEventListener('paste',e=>{if(!e.target.closest('.txt'))return;e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain'))});
    root.addEventListener('dragover',e=>e.preventDefault());
    root.addEventListener('drop',e=>{e.preventDefault();const p=toW(e);[...e.dataTransfer.files].filter(f=>f.type.startsWith('image/')).forEach((f,i)=>readImg(f,1200).then(r=>addImage(r.src,r.ar,[p[0]+i*30,p[1]+i*30])).catch(()=>{}))})}
  return{st,root,load(x){d=JSON.parse(JSON.stringify(x||blankBoard()));hist=[];sel=null;bg();render();requestAnimationFrame(fit)},get:()=>d,
    setTool(t){tool=t;root.className=root.className.replace(/\btool-\w+/g,'').trim()+' tool-'+t;if(t!=='move'&&t!=='text')select(null)},
    setSpace(s){space=s;root.classList.toggle('tool-hand',s||tool==='hand')},undo(){if(!hist.length)return;d.items=JSON.parse(hist.pop());sel=null;render();changed()},
    fit,zoom:f=>zoomAt(root.clientWidth/2,root.clientHeight/2,f),setBg(b){Object.assign(d.bg,b);bg();changed()},addImage,
    selected:()=>find(sel),delSel(){if(sel){snap();remove(sel)}},
    style(props){const it=find(sel);if(!it||it.t!=='text')return;snap();Object.assign(it,props);const e=elOf(it.id);if(e)e.replaceWith(mk(it));changed()}}}

function readImg(file,max){return new Promise((res,rej)=>{const fr=new FileReader();fr.onload=()=>{const im=new Image();im.onload=()=>{const s=Math.min(1,max/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.width*s));c.height=Math.max(1,Math.round(im.height*s));c.getContext('2d').drawImage(im,0,0,c.width,c.height);res({src:c.toDataURL(file.type==='image/png'?'image/png':'image/jpeg',.85),ar:c.height/c.width})};im.onerror=rej;im.src=fr.result};fr.onerror=rej;fr.readAsDataURL(file)})}

/* creative editor */
let kdoc=null,kt=0;
const kb=Board($('#kBoard'),{onChange:()=>kLater(),onView:z=>{$('#zl').textContent=Math.round(z*100)+'%'},onSelect:it=>{if(it&&it.t==='text'){$('#kFont').value=it.font;$('#kFs').value=String(it.size)}}});
function kLater(){if(!kdoc)return;$('#kSaved').textContent='Sketching...';clearTimeout(kt);kt=setTimeout(kSave,700)}
function kSave(){if(!kdoc)return;kdoc.title=$('#kTitle').value;kdoc.where=$('#kWhere').value;kdoc.board=kb.get();saveDoc(kdoc,$('#kSaved'))}
function openCreative(){kdoc=getCur('creative');$('#kTitle').value=kdoc.title;$('#kWhere').value=kdoc.where||'journal';$('#kSaved').textContent=kdoc.status==='published'?'Published':'Draft';$('#kPub').textContent=kdoc.status==='published'?'Update':'Publish';kb.load(kdoc.board);if(!kdoc.board)openSetup()}
$('#kTitle').addEventListener('input',kLater);$('#kWhere').addEventListener('change',kLater);
$('#kPub').addEventListener('click',()=>{clearTimeout(kt);kdoc.title=$('#kTitle').value;kdoc.where=$('#kWhere').value;kdoc.board=kb.get();publish(kdoc,$('#kSaved'))});
const setTool=t=>{kb.setTool(t);$$('.tools [data-tool]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tool===t))};
$$('.tools [data-tool]').forEach(b=>b.addEventListener('click',()=>setTool(b.dataset.tool)));
$('#kUndo').addEventListener('click',()=>kb.undo());
$('#kImg').addEventListener('click',()=>$('#kFile').click());
$('#kFile').addEventListener('change',e=>{[...e.target.files].forEach(f=>readImg(f,1200).then(r=>kb.addImage(r.src,r.ar)).catch(()=>{}));e.target.value=''});
const INKS=[C.rasp,C.rose,C.pink,C.plum,C.olive,C.sage,C.butter,'#3b1426','#ffffff'];
$('#kColors').innerHTML=INKS.map(c=>`<button style="background:${c}" data-c="${c}" aria-label="Colour ${c}" aria-pressed="${c===C.rasp}"></button>`).join('');
$('#kColors').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;kb.st.color=b.dataset.c;$$('#kColors button').forEach(x=>x.setAttribute('aria-pressed',x===b));kb.style({color:b.dataset.c})});
$('#kBw').addEventListener('input',e=>kb.st.bw=+e.target.value);
$('#kFont').addEventListener('change',e=>{kb.st.font=e.target.value;kb.style({font:e.target.value})});
$('#kFs').addEventListener('change',e=>{kb.st.fs=+e.target.value;kb.style({size:+e.target.value})});
$('#zIn').addEventListener('click',()=>kb.zoom(1.25));$('#zOut').addEventListener('click',()=>kb.zoom(.8));$('#zFit').addEventListener('click',()=>kb.fit());
const editing=()=>{const a=document.activeElement;return a&&(a.isContentEditable||/INPUT|SELECT|TEXTAREA/.test(a.tagName))};
addEventListener('keydown',e=>{if(document.body.dataset.view!=='creative'||$('#setup').classList.contains('on'))return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'&&!editing()){e.preventDefault();kb.undo();return}
  if(editing())return;
  if(e.key===' '){e.preventDefault();kb.setSpace(true);return}
  if(e.key==='Delete'||e.key==='Backspace'){kb.delSel();return}
  const m={v:'move',h:'hand',t:'text',b:'brush',e:'erase'}[e.key.toLowerCase()];if(m&&!e.ctrlKey&&!e.metaKey)setTool(m)});
addEventListener('keyup',e=>{if(e.key===' ')kb.setSpace(false)});
document.addEventListener('paste',e=>{if(document.body.dataset.view!=='creative'||editing())return;const f=[...e.clipboardData.files].filter(x=>x.type.startsWith('image/'));f.forEach(x=>readImg(x,1200).then(r=>kb.addImage(r.src,r.ar)))});

/* page setup */
const PATS=[['blank','Blank'],['dots','Dots'],['grid','Grid'],['lines','Lines']];
const PAGES=['#ffffff','#fff6c8','#ffe3e1','#ffc9cc','#e8eed6','#f3e3c3','#3a1b2c','#2e3420'];
const patBg=(k)=>{const c='rgba(96,108,56,.45)';return{dots:`radial-gradient(circle,${c} 1.5px,transparent 2px) 0 0/14px 14px`,grid:`linear-gradient(${c} 1px,transparent 1px) 0 0/14px 14px,linear-gradient(90deg,${c} 1px,transparent 1px) 0 0/14px 14px`,lines:`linear-gradient(transparent 13px,${c} 0) 0 0/100% 14px`}[k]||'none'};
function openSetup(){const b=kb.get().bg;
  $('#pats').innerHTML=PATS.map(([k,l])=>`<button data-p="${k}" aria-pressed="${b.pattern===k}" style="background:${patBg(k)};background-color:${esc(b.color)}"><span style="background:#fff;padding:0 6px;border-radius:6px">${l}</span></button>`).join('');
  $('#pageColors').innerHTML=PAGES.map(c=>`<button style="background:${c}" data-c="${c}" aria-label="Page ${c}" aria-pressed="${b.color===c}"></button>`).join('');
  $('#setup').classList.add('on')}
$('#pats').addEventListener('click',e=>{const t=e.target.closest('[data-p]');if(t){kb.setBg({pattern:t.dataset.p});openSetup()}});
$('#pageColors').addEventListener('click',e=>{const t=e.target.closest('[data-c]');if(t){kb.setBg({color:t.dataset.c});openSetup()}});
$('#pageCustom').addEventListener('input',e=>{kb.setBg({color:e.target.value})});
$('#bgFile').addEventListener('change',e=>{const f=e.target.files[0];if(f)readImg(f,1800).then(r=>kb.setBg({img:r.src}));e.target.value=''});
$('#bgClear').addEventListener('click',()=>kb.setBg({img:''}));
$('#setupGo').addEventListener('click',()=>{$('#setup').classList.remove('on');if(kdoc&&!kdoc.board){kdoc.board=kb.get();kLater()}});
$('#kPage').addEventListener('click',openSetup);

/* reader */
let rb=null;
function renderRead(id){const p=all().find(x=>x.id===id)||mine.find(x=>x.id===id)||remote.find(x=>x.id===id)||SAMPLES.find(x=>x.id===id),R=$('#reader');
  if(!p){R.innerHTML='<p class="empty">This page blew away in the wind. <a href="#home">Back to the garden</a></p>';return}
  const back=p.where==='research'?['#research','Back to the greenhouse']:['#journal','Back to the journal'];
  R.innerHTML=`<div class="head"><a class="back" href="${back[0]}" style="font-weight:600;color:var(--soft);text-decoration:none">${back[1]}</a><h1>${esc(p.title||'Untitled')}</h1><p class="meta">${fmt(p.date)}${p.where==='research'?' · <span class="stage s-'+esc(p.stage||'seedling')+'">'+(STAGE[p.stage]||'Seedling')+'</span>':''}</p><div class="tagrow">${(p.tags||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div></div>
   ${p.kind==='creative'?'<div class="rboard" id="rb"></div><p class="note">Drag to wander around the page. Pinch or ctrl + scroll to zoom.</p>':'<article class="notebook"><div class="nbody" id="rbody"></div></article>'}
   <p style="margin:24px 0 80px">${p.sample?'<span class="note">This is a sample page so you can see how posts look.</span>':mine.some(x=>x.id===p.id)?`<button class="btn" id="keepEdit">Keep editing</button>`:''}${(()=>{const n=lsGet('blairspace.ghnote','');if(n){lsSet('blairspace.ghnote','');return ` <span class="note">${esc(n)}</span>`}return''})()}</p>`;
  if(p.kind==='creative'){rb=Board($('#rb'),{readonly:true});rb.load(p.board)}else $('#rbody').innerHTML=p.body||'';
  const k=$('#keepEdit');if(k)k.addEventListener('click',()=>goEdit(p.kind,p.id))}

/* router */
function route(){const h=decodeURIComponent(location.hash.slice(1))||'home';closeMenu();
  let v=h,id=null;if(h.startsWith('read-')){v='read';id=h.slice(5)}if(h==='about'||h==='ritual')v='home';if(!$('#v-'+v))v='home';
  if(v!=='classic'&&cdoc){clearTimeout(ct);cSync();if(cdoc.title||textOf(cdoc.body))saveDoc(cdoc,$('#cSaved'));cdoc=null}
  if(v!=='creative'&&kdoc){clearTimeout(kt);kSave();kdoc=null}
  $$('.view').forEach(x=>x.classList.toggle('on',x.id==='v-'+v));document.body.dataset.view=v;
  ({home:renderHome,research:renderResearch,journal:renderJournal,desk:renderDesk,read:()=>renderRead(id),classic:openClassic,creative:openCreative}[v])();
  if(h==='about'||h==='ritual')requestAnimationFrame(()=>$('#'+h).scrollIntoView({behavior:reduce?'auto':'smooth'}));else scrollTo(0,0)}
addEventListener('hashchange',route);
drawBouquet();route();pixSoon();
}
