(() => {
'use strict';
const $=q=>document.querySelector(q),all=q=>[...document.querySelectorAll(q)],seek=window.__seek;
const cards=all('#s02 .card');const styles=document.createElement('style');styles.textContent=`
#s09 .badge .n{font-family:var(--serif);letter-spacing:.075em;font-size:66px}
#s09 .lay .l.off{color:#e8e4da}#s09 .lay .l.off i{background:var(--accent-soft)}
#s09 .pic .gr{background:linear-gradient(180deg,transparent 36%,rgba(6,16,40,.78) 90%,#071226ed)}
#s09 .pic .kick{font:500 20px/32px var(--sans);letter-spacing:.14em;color:#d9e8ff;bottom:226px}
#s09 .pic .sub{font-size:27px}
#s09 .pic .cn{font-size:79px}
#s18 .bg:nth-child(2) img{object-position:50% 100%}
#s18 .wd img{filter:drop-shadow(0 3px 14px #0009)}
#s18 .veil{background:radial-gradient(ellipse at center,rgba(6,8,11,.42) 0%,rgba(6,8,11,.74) 100%)}
`;
styles.textContent+=`
#s09 .pic .gr{background:linear-gradient(180deg,transparent 33%,rgba(15,13,16,.22) 50%,rgba(8,10,14,.86) 99%)}
#s09 .pic img,#s10 .mc:nth-child(18) img{object-position:50% 50%}
#s09 .badge .n{font:700 72px/1 var(--sans);letter-spacing:0}
#s09 .badge .n small{font-size:31px}#s09 .pic .kick{font-size:21px}
#s18 .veil{background:radial-gradient(ellipse at center,rgba(8,9,13,.44) 0%,rgba(9,12,18,.61) 100%)}
#s18[data-two] .veil{background:linear-gradient(180deg,rgba(5,7,10,.16),rgba(7,9,10,.08) 27%,rgba(8,10,12,.57) 49%,rgba(8,10,12,.35) 78%,rgba(9,11,13,.55))}
#s18:not([data-two]) .veil{background:radial-gradient(ellipse at center,rgba(6,8,11,.42) 0%,rgba(6,8,11,.74) 100%)}
`;
document.head.appendChild(styles);const make=(p,tag,cn,t)=>{const a=document.createElement(tag);a.className=cn;if(t)a.textContent=t;p.appendChild(a);return a};
const pending=[];
const values=all('#s15 .sc .v');const alpha=(o,n)=>o.style.setProperty('opacity',String(n),'important'),show=(el,n)=>{alpha(el,n);el.style.setProperty('visibility',n>0?'visible':'hidden','important')};const ramp=(x,a,b)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const s=[null,...Array.from({length:19},(_,i)=>$('#s'+String(i+1).padStart(2,'0')))];const wds=all('#s18 .wd'),bg=all('#s18 .bg');const story=$('#s09 .pic img'),mot=bg[1].querySelector('img');pending.push(story.decode(),mot.decode());
const hero=$('#s10 .wall'),tiles=all('#s10 .mc');const feature=tiles[17],side=all('#s09 .lay,#s09 .badge,#s09 .rail,#s09 .pic>div');
if(!feature.querySelector('img').src.endsWith('/W31.jpg'))throw Error('wrong gallery slot');
pending.push(...all('#s04 .ph img,#s10 .mc img').map(el=>el.decode()));
window.dx9ready=(async()=>{
 await Promise.all(pending);await document.fonts.ready;
 const errors=[],centres=[];let allMedia=all('img').map(e=>e.getAttribute('src')||'').filter(Boolean);if(allMedia.some(x=>/\/(I03|loc03|W44)\./i.test(x))) errors.push('excluded photo'); for(const [j,el] of cards.entries()){
 let b=el.querySelector('.nm,.q,.minibox .cn').getBoundingClientRect();const xy=[b.x+b.width/2,b.y+b.height/2];centres.push(xy);if(Math.abs(xy[0]-960)>.3||Math.abs(xy[1]-540)>.3)errors.push(['centre',j+1,xy]);
 for(const a of el.querySelectorAll('.l,.r,.sub,.kicker,.barline,.en,.cn,.nm,.q')){if(!a.textContent)continue;const rg=document.createRange();rg.selectNodeContents(a);const r=rg.getBoundingClientRect();if(r.left<55||r.right>1865||r.bottom>980||r.top<75)errors.push([j+1,a.className,r.left,r.right]);}

 }
 for(const e of [mot,story,...all('#s02 .edition img')])if(!e.complete||!e.naturalWidth)errors.push(['file',e.src]);
 if(all('#s02 img,#s02 .edition').length>0)errors.push('photographs in news');if(!mot.src.endsWith('W24.jpg')||!story.src.endsWith('W31.jpg')||values.length!==4||tiles.length!==36)errors.push(['bad sources']);return {errors,centres,allMedia,used:[...all('#s02 .edition img'),mot,story].map(i=>i.src.split('/').pop())};})();
// A frame-local override must never survive the next seek, even if frames are skipped.
const changed=[];function ov(o,p,v){const s=o.style;changed.push([s,p,s.getPropertyValue(p),s.getPropertyPriority(p)]);s.setProperty(p,''+v,'important')}
const vis=(o,n)=>{ov(o,'opacity',n);ov(o,'visibility',n>0?'visible':'hidden')};
window.__seek=async time=>{
 while(changed.length){const [style,k,v,p]=changed.pop(); if(v)style.setProperty(k,v,p);else style.removeProperty(k)}
 await seek(time);const f=(window.frame17??Math.round(time*30));s[18].toggleAttribute('data-two',f>=1056&&f<1080);
 if(f>=139&&f<=142){const a=(f-139)/3;ov(cards[15].querySelector('.sweep'),'left',`${61+27*a}%`)}
 if(f>=178&&f<=184){const a=ramp(f,180,184);vis(s[4],a);ov(s[3],'translate',`${-72*a}px 0`)}
 if(f>=310&&f<=327){const a=ramp(f,312,322);vis(s[7],a);ov(s[6],'scale',1+.21*a);ov(s[6],'translate',`${-68*a}px 0`)}
 if(f>=381&&f<=389){vis(s[8],ramp(f,381,384));ov(s[8],'translate',`0 ${40*(1-ramp(f,381,389))}px`)}
 if(f>=441&&f<=455){const a=ramp(f,441,451);ov(s[8],'scale',1-.13*a);ov(s[8],'translate',`${-134*a}px 0`);vis(s[8],1-ramp(f,448,454));vis(s[9],ramp(f,448,454));ov(s[9],'translate',`${72*(1-a)}px 0`);}
 // The actual 18th image comes out of the selected area of the detail view. Don't crossfade two mismatched copies.
 if(f>=495&&f<=560){
  if(f<502){let u=ramp(f,495,501);ov(s[9],'scale',1+(1-u)*(+s[9].style.scale-1));for(const e of side)ov(e,'opacity',1-u)}
  if(f>=502&&f<561){let a=ramp(f,501,541),k=(1360/312)*(1-a)+a-.015*ramp(f,541,557),cx=820+934*a,cy=540-84*a;
   if(f<=515)vis(s[9],0);vis(s[10],1);ov(s[10],'background','#0b0d11');ov(hero,'transform-origin','0 0');ov(hero,'transform',`translate(${cx-1754*k}px,${cy-456*k}px) scale(${k})`);
   const h=172+(940/(1360/312)-172)*(1-ramp(f,501,519));ov(feature,'height',h+'px');ov(feature,'top',(456-h/2)+'px');ov(feature,'z-index','3');
   for(let i=0;i<36;i++){const c=i%6,r=Math.floor(i/6),d=Math.hypot(c-5,r-2);ov(tiles[i],'opacity',i===17?1:ramp(f,501+2*d,511+3*d))}
   for(const e of feature.querySelectorAll('div'))ov(e,'opacity',ramp(f,516,527));
   if(f>=551)vis(s[11],ramp(f,553,560));
  }
 }
 // Hand-over to the team feature.
 if(f>=865&&f<=878){const a=ramp(f,869,875);vis(s[15],a);vis(s[14],1-ramp(f,872,875));ov(s[14],'scale',1+.12*a);}
 
 if(f>=988&&f<=1005){ const a=ramp(f,992,1001);ov(s[15],'scale',1+.13*a);ov(s[15],'translate',`0 ${-14*a}px`);if(f>=999)ov($('#s16 .near'),'opacity',1);}
 if(f>=1048&&f<1105){ov(bg[1],'opacity',f>=1056?1:0);ov(bg[2],'opacity',f>=1080?1:0);ov(bg[1],'transform',`scale(${1.032-.031*ramp(f,1055,1081)})`);ov(bg[2],'transform',`scale(${1.047-.042*ramp(f,1079,1104)})`);
  ov(wds[0],'opacity',1-ramp(f,1053,1056));ov(wds[1],'opacity',ramp(f,1055,1058)*(1-ramp(f,1077,1080)));ov(wds[2],'opacity',ramp(f,1079,1082)*(1-ramp(f,1101,1104)));
  if(f>=1100){vis(s[19],ramp(f,1102,1104));vis(s[18],1-ramp(f,1103,1104))}
 }
 return time};
})();
