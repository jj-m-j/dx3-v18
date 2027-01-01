(() => {
'use strict';
const seek=window.__seek,$=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],add=(p,tag,cn,t)=>{const a=document.createElement(tag);a.className=cn;if(t)a.textContent=t;p.appendChild(a);return a};
const style=document.createElement('style');document.head.appendChild(style);style.textContent=`
/* News printed on a single sheet. The ink changes; the page stays. */
#s02{background:radial-gradient(ellipse at 50% 46%,#f4f1ea 0%,#ece9e1 64%,#e0ddd6 100%);}
#s02 .card[class]{background:transparent!important;color:#20242a!important;--tone:#405772;--keycolor:#182c47;--rule:#989791;--block:transparent}
#s02 .card[class] .kicker{color:#45576a;letter-spacing:.085em;line-height:42px;font-size:30px}
#s02 .card[class] .sub{color:#2e353c;font-size:39px;font-weight:500;opacity:.94;letter-spacing:.025em;top:calc(100% + 15px)}
#s02 .card[class] .nm,#s02 .card[class] .q,#s02 .card[class] .cn{background:linear-gradient(transparent 72%,#c7d4df 72%,#c7d4df 85%,transparent 85%);color:#182c47;letter-spacing:.025em;text-indent:.025em}
#s02 .card[class].black .nm,#s02 .card[class].lead .nm,#s02 .card[class].sport .nm,#s02 .card[class].tabbed .cn{color:#223e5e;background:transparent}
#s02 .card[class].art .nm,#s02 .card[class].final .nm{color:#1d3049;background:linear-gradient(transparent 74%,#d9c9ad 74%,#d9c9ad 87%,transparent 87%)}
#s02 .card[class] .l,#s02 .card[class] .r{color:#272a2e}#s02 .card[class] .row3 .l{padding-right:13px}
#s02 .card[class] .row3 .r{padding-left:12px}
#s02 .card[class].p1 .l,#s02 .card[class].p4 .l,#s02 .card[class].p12 .l,#s02 .card[class].p13 .l,#s02 .card[class].p15 .l,#s02 .card[class].p16 .l{color:#40516b;padding-right:25px}
#s02 .card[class] .kicker:before,#s02 .card[class] .kicker:after{width:169px;opacity:.62}
#s02 .card[class] .frame{border:1.6px solid #9a9c9e8a}
#s02 .card[class] .search{background:#f7f5ef;border:2px solid #aeb8bf}
#s02 .card[class] .tab{height:377px;width:11px;opacity:.62;background:#57718c}
#s02 .card[class] .minibox{background:#f6f3eb;border:2px solid #bcc4c4}
#s02 .card[class] .minibox .cap{background:#385673;height:9px}
#s02 .card[class] .barline{height:55px;line-height:55px;color:#213650;background:#d7dfe4;border-top:2px solid #758a9b}
#s02 .card[class] .sweep{opacity:.42;width:3px}
#s02 .rules{display:none}#s02 .ecg{display:none}
#s02 .paperMarks{position:absolute;inset:0;pointer-events:none;color:#969890;opacity:.52}
#s02 .paperMarks svg{display:block;width:100%;height:100%}
#s02 .card[class].p1 .kicker,#s02 .card[class].p2 .kicker,#s02 .card[class].p3 .kicker,#s02 .card[class].p9 .kicker,#s02 .card[class].p10 .kicker{display:flex;align-items:center;gap:26px}
#s02 .card[class].p2 .kicker:after,#s02 .card[class].p2 .kicker:before,#s02 .card[class].p10 .kicker:after,#s02 .card[class].p10 .kicker:before{content:'';height:1px;background:var(--rule)}
#s02 .card[class].p1 .l,#s02 .card[class].p2 .l,#s02 .card[class].p3 .l,#s02 .card[class].p9 .l,#s02 .card[class].p10 .l{font:600 52px/100px var(--serif);color:#42516a;padding-right:24px;letter-spacing:.045em}
#s02 .card[class].p16 .sweep{opacity:.23}
/* An archive card always rests at the same optical anchor. */
#s13{background:#f1eee6}#s13 .lead{display:none}
#s13 .hud .tl{font:500 19px/26px var(--sans);letter-spacing:.125em}#s13 .hud .br{font:500 17px/23px var(--sans)}
#s13 .tc{margin-left:-276px;background:#fffefa;border:1px solid #d5d3c9;box-shadow:0 12px 23px #26364912;width:552px;height:439px;padding:20px 24px;transform-origin:50% 55%}
#s13 .tc .y{font:700 29px/36px var(--mono);letter-spacing:.035em;color:#3e5874;white-space:nowrap}
#s13 .tc .t{font:900 53px/74px var(--serif);margin:2px 0 0;color:#14273f;letter-spacing:.015em}
#s13 .tc .im{height:198px;margin:12px 0 0;overflow:hidden;background:#eff2ef}
#s13 .tc .im img{width:100%;height:100%;object-fit:contain;display:block}
#s13 .tc .c{font:500 23px/36px var(--sans);margin-top:13px;color:#314151;letter-spacing:.02em;white-space:normal}
#s13 .tc:nth-of-type(11) .c{font-size:21px}
#s13 .tc.next{background:#101820;border-color:#1d2831}#s13 .tc.next .t{color:#fff;font-size:46px}#s13 .tc.next .y{color:#b4cadf}
#s13 .tc.next .c{color:#ccdae4}#s13 .tc.next .im{background:#101820}#s13 .tc.next .im img{object-fit:contain;opacity:.84;filter:invert(1) hue-rotate(180deg)}
#s13 .tick{width:272px;margin-left:-136px}#s13 .tick i{width:13px;height:13px;margin:-7px auto 0;background:#999991}
#s13 .tick b{font:500 38px/49px var(--mono);letter-spacing:.018em;margin:28px 0 0;color:#696d6d}
#s13 .tick.on i{background:#184673;box-shadow:0 0 0 8px #2b578322}#s13 .tick.on b{font-weight:700;color:#172c41;font-size:60px}
#s13 .ax{background:#969995;height:2px}
#s13 .chapter{position:absolute;left:124px;top:113px;font:900 42px/62px var(--serif);letter-spacing:.044em;color:#172e47;z-index:11}
#s13 .chapter em{font:500 19px/26px var(--mono);color:#758598;font-style:normal;letter-spacing:.055em;margin-left:23px}
`;
const news=$('#s02'),cards=all('#s02 .card'),marks=add(news,'div','paperMarks');
const lines=[167,230,124,206,145,244,189,256,166,200,119,152,214,129,174];marks.innerHTML=`<svg viewBox="0 0 1920 1080" fill="none"><g stroke="currentColor" stroke-width="1.3">${lines.map((w,i)=>`<path opacity="${.60+(i%4)*.1}" d="M59 ${333+15*i}h${w}"/>`).join('')}<path opacity=".65" d="M440 777h282M440 794h433M440 811h576M440 828h332"/></g><path stroke="#526a73" stroke-width="1.7" d="M0 984L228 975L391 971L569 968L788 961L917 957L931 949L1187 945L1438 939L1469 933L1476 923L1541 918L1920 907"/></svg>`;
const scenes=[null,...Array.from({length:19},(_,i)=>$('#s'+String(i+1).padStart(2,'0')))];const section=scenes[13],tc=all('#s13 .tc'),tk=all('#s13 .tick'),rot=$('#s13 .rot'),track=$('#s13 .track'),chapter=add(section,'div','chapter');chapter.innerHTML='三中大事年表<em>1997 — 2026</em>';$('#s13 .hud .tl').textContent='校史沿革';$('#s13 .hud .br').textContent='河北省　·　定兴县';
const yearCaps=['1997','1998','1999','2000','2002','2013','2025','2026'];tk.forEach((v,k)=>v.querySelector('b').textContent=yearCaps[k]);
for(const [i,t] of tc.entries()){
 let x=960+i*620,dy=-(x+400)*.02793;t.style.left=x+'px';t.style.top=(292+dy)+'px';if(i<8){tk[i].style.left=x+'px';tk[i].style.top=(825+dy)+'px'}
}
$('#s13 .ax').style.top='825px';
const ramp=(x,a,b)=>Math.max(0,Math.min(1,(x-a)/(b-a))),ease=(x,a,b)=>{let r=ramp(x,a,b);return r*r*(3-2*r)},fade=(o,u)=>o.style.opacity=Math.max(0,Math.min(1,u)).toFixed(5);
const active=[];const prop=(elem,n,v)=>{const st=elem.style;active.push([st,n,st.getPropertyValue(n),st.getPropertyPriority(n)]);st.setProperty(n,String(v),'important')};const show=(elem,a)=>{prop(elem,'opacity',a);prop(elem,'visibility',a>0?'visible':'hidden')};
window.reviewReady=(async()=>{
 let pics=tc.map(t=>t.querySelector('img'));await Promise.all(pics.map(el=>el.decode()));await document.fonts.ready;
 const errors=[],centres=[],typography=[];const rng=document.createRange();for(const [k,e] of cards.entries()){
 const mid=e.querySelector('.nm,.q,.minibox .cn').getBoundingClientRect();const pt=[mid.left+mid.width/2,mid.top+mid.height/2];centres.push(pt);if(Math.abs(pt[0]-960)>.3||Math.abs(pt[1]-540)>.3)errors.push(['anchor',k+1,pt]);
 for(const a of e.querySelectorAll('.l,.r,.kicker,.sub,.barline,.q,.en,.cn,.nm')){if(!a.textContent)continue;rng.selectNodeContents(a);const r=rng.getBoundingClientRect();typography.push([k+1,a.className,r.left,r.right]);if(r.left<55||r.right>1865||r.bottom>970||r.top<75||(a.matches('.l')&&r.right>777)||(a.matches('.r')&&r.left<1143))errors.push([k+1,'bounds',a.className,r.left,r.right]);}}
 if(tc.length!==9||tk.length!==8||all('#s02 img,#s02 picture,#s02 canvas,#s02 video').length||/哈尔滨|毕业去向|录取去向|毕业生|三中四季|ADMISSIONS/.test(scenes[15].textContent))errors.push('editorial');
 if(tc.some(t=>t.querySelector('.t').scrollWidth>t.querySelector('.t').clientWidth+1))errors.push('long title');
 return {errors,centres,typography,history:tc.map(e=>e.textContent),photoCount:all('#s02 img').length,chapter:chapter.textContent};})();
window.__seek=async time=>{
 while(active.length){const [s,n,v,p]=active.pop();v?s.setProperty(n,v,p):s.removeProperty(n)}
 await seek(time);const f=(window.frame17??Math.round(time*30));
 // Hold the cream underlay through the first gallery frame. Ramp the blue field independently of the crest timing.
 if(f>=179 && f<=185){
   if(f<=184)show(scenes[3],1);
   show(scenes[4],ease(f,179,184));
 }
 if(f>=209 && f<=219){const a=ramp(f,209,219);show(scenes[5],.65*a+.35*ease(f,209,219));}
 if(f>=550 && f<=561){const a=ramp(f,550,561);if(f<=560)show(scenes[10],1);show(scenes[11],.48*a+.52*ease(f,550,561));}
 // Preserve the measured iris diameter, beat, and building stroke timing. Only taper ink density as its painted area grows.
 if(f>=617 && f<=633){const dot=document.querySelector('#dx4-iris').ownerSVGElement.querySelector('circle');const radius=+dot.getAttribute('r');prop(dot,'fill-opacity',1/(1+Math.pow(radius/232,1.58)));}
 if(f>=668 && f<=680){const disc=$('#s12 .disc');const radius=disc.getBoundingClientRect().width*.5;prop(disc,'opacity',1/(1+Math.pow(radius/216,1.62)));}
 if(f>=74&&f<=145){
  if(f<=84){show(news,ease(f,74,84));if(f===83)prop(cards[0],'opacity','1')}
  if(f>=83&&f<142){const boost=ease(f,83,86);prop(marks,'opacity',.51*boost);if(f===83||f===84){prop(cards[0],'opacity',f===83?.56:.87)}
  if(f>=139){const z=ramp(f,139,142);prop(scenes[3],'opacity',z);prop(cards[15].querySelector('.sweep'),'left',`${78+16*z}%`)}}
 }
 if(f>=676&&f<=819){
   const from=ease(f,676,681);if(f<=681)show(section,from);const beat=Math.max(0,Math.min(8,(f-681)/15));const k=Math.floor(beat),e=ease(beat-k,.563,1),p=k+e;const move=Math.min(p,7+.71*ease(p,7,8));
   prop(rot,'transform',`rotateY(${11.5-2*ease(f,678,693)}deg) rotateX(1.7deg)`);prop(track,'transform',`translate3d(${-move*620+(1-from)*98}px,${move*17.32}px,0)`);
   for(let j=0;j<tc.length;j++){let activeK=1-ease(Math.abs(j-p),.0,1.05);const b=tc[j];prop(b,'opacity',j===8?ease(f,789,803):.53+.47*activeK);prop(b,'transform',`translateZ(${activeK*113}px) scale(${.96+.103*activeK})`);prop(b,'z-index',Math.round(activeK*70)+1);if(j<8){tk[j].classList.toggle('on',j===Math.min(7,Math.round(p)))}}
   if(f>=798){const last=ease(f,800,807);const sheet=$('#s14 .doc');show(scenes[14],last);if(f<808)show(section,1);prop(chapter,'opacity',1-last);prop(sheet,'opacity',ease(f,803,815));prop(sheet,'transform',`translateY(${(1-ease(f,804,816))*40}px)`)}
 }
 return time};
})();
