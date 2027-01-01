(() => {
'use strict';
const seek=window.__seek,$=q=>document.querySelector(q),card=[...document.querySelectorAll('#s02 .card')];
if(card.length!==16)throw Error('wrong flash count');
const mods=['press','black','broadsheet','press','black','searching','lead','framed','broadsheet','black','tabbed','sport','folio','art','framed','final'];
card.forEach((v,i)=>{v.classList.add('p'+(i+1),mods[i]);});
const style=document.createElement('style');style.textContent=`
#s02 .card{--face:var(--serif);--tone:#0a4096;--w:900;--s:53px;--key:var(--serif);--keyweight:900;--block:transparent;--keycolor:currentColor;--rule:#9da6ac;background:#f7f5ef;color:#171c22}
#s02 .card.dark{--tone:#a9c8fe;--rule:#697482;--keycolor:white;background:#10141a;color:#fffefa}
#s02 .card .kicker,#s02 .card .barline,#s02 .card .sub,#s02 .card .l,#s02 .card .r{white-space:nowrap}
#s02 .card .mid{position:absolute;top:50%;height:100px;transform:translateY(-50%);align-items:center;justify-content:center}
#s02 .card .row3{height:100px;align-items:center;position:absolute;left:50%;top:0;transform:translateX(-50%)}
#s02 .card .row3 .l,#s02 .card .row3 .r{font-family:var(--face);font-size:var(--s);font-weight:var(--w);letter-spacing:.022em;line-height:100px;width:694px;flex:0 0 694px;opacity:1}
#s02 .card .row3 .l{padding-right:7px}#s02 .card .row3 .r{padding-left:7px}
#s02 .card .l::after,#s02 .card .r::before{content:none}
#s02 .card .row3 .nm,#s02 .card .search .q,#s02 .card .minibox .cn{font-family:var(--key);font-size:67px;letter-spacing:.065em;text-indent:.065em;font-weight:var(--keyweight);line-height:94px;width:372px;height:94px;padding:0;text-align:center;border-radius:0;background:var(--block);color:var(--keycolor)}
#s02 .card .kicker,#s02 .card .barline{position:absolute;bottom:calc(100% + 28px);margin:0;line-height:44px;font:700 29px/44px var(--sans);color:var(--tone);letter-spacing:.12em;text-indent:.12em;opacity:1}
#s02 .card .sub{position:absolute;top:calc(100% + 32px);font:500 32px/52px var(--sans);letter-spacing:.06em;text-indent:.06em;opacity:.82;margin:0}
#s02 .card .rules{left:60px;top:364px;width:152px;opacity:.62}
#s02 .card.dark .ecg path{stroke:#8daed6}
#s02 .card.press{--block:#103f87;--keycolor:white;background:#fbfaf7}
#s02 .card.press .kicker,#s02 .card.broadsheet .kicker,#s02 .card.lead .kicker,#s02 .card.framed .kicker,#s02 .card.art .kicker{display:flex;align-items:center;gap:26px}
#s02 .card.press .kicker:before,#s02 .card.press .kicker:after,#s02 .card.broadsheet .kicker:before,#s02 .card.broadsheet .kicker:after,#s02 .card.lead .kicker:before,#s02 .card.lead .kicker:after,#s02 .card.framed .kicker:before,#s02 .card.framed .kicker:after,#s02 .card.art .kicker:before,#s02 .card.art .kicker:after{content:'';height:1px;width:224px;background:var(--rule)}
#s02 .card.black{--face:var(--sans);--key:var(--sans);--s:50px;--w:700;--keycolor:#d8e6ff}
#s02 .card.black .kicker{font:600 30px/44px var(--serif);letter-spacing:.16em}
#s02 .card.black .sub{font:400 33px/52px var(--serif);letter-spacing:.085em}
#s02 .card.broadsheet{--keycolor:#0a4096;--s:55px;--w:600}
#s02 .card.broadsheet .sub,#s02 .card.art .sub{font:400 35px/54px '方正楷体简体',var(--serif)}
#s02 .card.dark.press{background:#102e58;--block:transparent;--keycolor:#fff;--tone:#d9e7f8}
#s02 .card.lead{--face:var(--sans);--key:var(--serif);--s:51px;--w:700;--keycolor:#ffd799}
#s02 .card .frame{top:202px;height:676px;width:1520px;left:200px;border:2px solid #b1b8c2}
#s02 .card.framed{background:#fff;--keycolor:#0a4096;--s:51px}
#s02 .card.framed .rules{left:38px;transform:scale(.75);transform-origin:left center}
#s02 .card.searching{background:#eef1f5;--keycolor:#1d252f;--key:var(--sans);--keyweight:700}
#s02 .search{top:50%;height:132px;width:925px;background:#fff;border:2px solid #adbbc9;border-radius:66px;display:flex;justify-content:space-between;padding:0 50px}
#s02 .search .q,#s02 .minibox .cn{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);margin:0}
#s02 .search .h{font-size:37px;letter-spacing:0;color:#285181} #s02 .search .mag{border:3px solid #50749e}
#s02 .searching>.cap{top:648px;font:500 33px/52px var(--sans);color:#333f50}
#s02 .tabbed{background:#eaedf0;--keycolor:#0a4096;--key:var(--sans)}
#s02 .tabbed .minibox{width:778px;height:334px;box-shadow:none;border:1px solid #bfc9d5}
#s02 .tabbed .minibox .cap{height:12px}#s02 .tabbed .bd{padding:0}#s02 .tabbed .en{position:absolute;left:0;right:0;top:239px;font:600 35px/48px var(--serif);color:#232d3b;letter-spacing:.05em;margin:0}
#s02 .card.sport{--face:var(--sans);--key:var(--sans);--keycolor:#0a4096;--s:57px;background:#fbfbfa}
#s02 .card.sport .kicker,#s02 .card.final .kicker{border-bottom:2px solid var(--tone);padding:0 38px 9px}
#s02 .card.folio .barline{height:54px;width:1080px;font:500 29px/54px var(--sans);color:#fff;justify-content:center;text-align:center;padding:0;letter-spacing:.14em}
#s02 .card.folio{--face:var(--serif);--key:var(--sans);--keycolor:#123c79;background:#f9f8f5}
#s02 .card.art{--face:'方正楷体简体',var(--serif);--s:59px;--w:400;--keycolor:#1c3052}
#s02 .card.final{--face:var(--sans);--key:var(--sans);--s:61px;--block:#0a4096;--keycolor:#fff}
#s02 .card.final .sweep{left:1550px}

#s02 .card .kicker:empty{display:none}
#s02 .card .row3 .nm,#s02 .card .search .q,#s02 .card .minibox .cn{font-size:82px;letter-spacing:.025em;text-indent:.025em}
#s02 .card .row3 .l,#s02 .card .row3 .r{font-size:70px;letter-spacing:.005em;padding:0}
#s02 .card.p1 .row3 .l,#s02 .card.p4 .row3 .l,#s02 .card.p12 .row3 .l,#s02 .card.p13 .row3 .l,#s02 .card.p15 .row3 .l,#s02 .card.p16 .row3 .l{padding-right:28px;font-size:52px;font-weight:600;letter-spacing:.06em}
#s02 .card.p1 .row3 .r,#s02 .card.p12 .row3 .r,#s02 .card.p13 .row3 .r,#s02 .card.p15 .row3 .r{padding-left:12px}
#s02 .card.p15 .row3 .r{font-size:67px}#s02 .card.p16 .row3 .r{padding-left:24px;font-size:82px}
#s02 .card.p2,#s02 .card.p7{color:#ffd47d;--keycolor:#ffd47d;--tone:#e3c698}
#s02 .card.p10{background:#122434;color:#f2f7fa;--keycolor:#f2f7fa}
#s02 .card.p1,#s02 .card.p3,#s02 .card.p8,#s02 .card.p9,#s02 .card.p14{--keycolor:#151c27;--block:linear-gradient(transparent 65%,#bad0eb 65%,#bad0eb 83%,transparent 83%)}
#s02 .card.p1 .row3 .l{color:#0a4096}
#s02 .card .sub{font-size:38px;letter-spacing:.035em;top:calc(100% + 24px)}
#s02 .card.p14 .sub{font-size:36px}
#s02 .card.p5 .row3 .l,#s02 .card.p5 .row3 .r,#s02 .card.p14 .row3 .l,#s02 .card.p14 .row3 .r{font-size:76px}
#s02 .card.p9 .row3 .l,#s02 .card.p10 .row3 .l{padding-right:0}
#s02 .card.p6 .search .q{font-size:78px}
#s02 .card.p11 .minibox .cn{font-size:74px}
#s02 .card.p16 .sweep{left:1432px}
#s03[data-landing]{opacity:var(--cross8)!important}

#s16 .far,#s18 .bg:first-child{transform-origin:960px 540px!important;transform:scale(var(--i72-k,1.011))!important}
#s16 .fveil{opacity:var(--i72-veil,0)!important}
#s19 .by8{position:absolute;left:0;right:0;bottom:65px;color:#faf5e8;font:500 24px/36px var(--sans);letter-spacing:.055em;text-indent:.055em;text-align:center;text-shadow:0 1px 5px #090e17;opacity:0}
`;
document.head.appendChild(style);
const credit=document.createElement('div');credit.className='by8';credit.textContent='Created by GPT 6.3 Astra';$('#s19').appendChild(credit);
window.dx8ready=(async()=>{await Promise.all([document.fonts.load('400 59px "方正楷体简体"',card[13].innerText),document.fonts.load('500 24px "Noto Sans SC"',credit.textContent)]);await document.fonts.ready;return true})();
window.dx8report=()=>{let errors=[],cards=[];const box=e=>{const b=e.getBoundingClientRect();return [b.x,b.y,b.width,b.height]};for(const [i,d] of card.entries()){
 const key=d.querySelector('.nm,.search .q,.minibox .cn');const [l,t,w,h]=box(key);const x=l+w/2,y=t+h/2;if(Math.abs(x-960)>.3||Math.abs(y-540)>.3||key.textContent!=='定兴三中') errors.push([i+1,x,y]);const checks=[];
 for(const a of d.querySelectorAll('.sub,.kicker,.barline,.l,.r,.nm,.q,.cn,.en,.cap')){if(!a.textContent)continue;const rg=document.createRange();rg.selectNodeContents(a);let r=rg.getBoundingClientRect(),m=d.querySelector('.frame')?220:70;if(r.left<m||r.right>1920-m||r.top<75||r.bottom>935||a.scrollWidth>a.clientWidth+3||(a.matches('.l')&&r.right>774)||(a.matches('.r')&&r.left<1146))errors.push([i+1,a.className,r.left,r.right,a.scrollWidth,a.clientWidth]);checks.push([a.textContent,r.left,r.right,getComputedStyle(a).fontFamily]);} cards.push({index:i+1,x,y,checks});}
 return {errors,cards,credit:[credit.textContent,box(credit)],crest:[$('#s03 .emblem-wm').getAttribute('viewBox'),[...document.querySelectorAll('#s03 .emblem-wm path')].map(e=>e.getAttribute('fill'))],hub:getComputedStyle($('#s07 .hub .cn')).color};};
const far=$('#s16 .far'),first=$('#s18 .bg'),land=first.querySelector('img'),veil=$('#s16 .fveil');
const ramp=(f,a,b)=>{let x=Math.max(0,Math.min(1,(f-a)/(b-a)));return x*x*(3-2*x)};
window.__seek=async time=>{await seek(time);let f=(window.frame17??Math.round(time*30));
 const intro=$('#s03'); intro.toggleAttribute('data-landing',f>=139&&f<=142);if(f>=139&&f<=142)intro.style.setProperty('--cross8',String((f-139)/3));
 if(f>=997&&f<=1067){const k=1.011+.030*ramp(f,999,1019)+.023*ramp(f,1018,1028)-.006*ramp(f,1028,1053)-.003*ramp(f,1051,1065);for(const bg of [far,first])bg.style.setProperty('--i72-k',k.toFixed(7));veil.style.setProperty('--i72-veil',ramp(f,1019,1031).toFixed(7));
  if(f>=1030){const u='assets/seq/through/f_'+String(Math.min(54,Math.floor(f)-998)).padStart(3,'0')+'.jpg';if(land.getAttribute('src')!==u){land.src=u;land._u=u;await land.decode();}if(!land.naturalWidth) throw Error('missing I72');}}
 credit.style.opacity=(.905*ramp(f,1125,1137)).toFixed(6);return time};
})();
