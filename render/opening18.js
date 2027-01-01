(() => {
'use strict';
const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)],prev=window.__seek,D=window.dxInput,sign=D.sign;
const S=[null,...Array.from({length:19},(_,i)=>$('#s'+String(i+1).padStart(2,'0')))];const clip=x=>Math.min(1,Math.max(0,x)),lin=(x,a,b)=>clip((x-a)/(b-a)),E=(x,a,b)=>{let r=lin(x,a,b);return r*r*(3-2*r)},mix=(a,b,t)=>a+(b-a)*t;
const ch=[];function imp(el,name,v){el.style.setProperty(name,String(v),'important')}function ov(el,n,v){const s=el.style;ch.push([s,n,s.getPropertyValue(n),s.getPropertyPriority(n)]);imp(el,n,v)}const show=(e,a=1)=>{ov(e,'opacity',a);ov(e,'visibility',a>0?'visible':'hidden')};
const div=(parent,k,text)=>{const a=document.createElement('div');a.className=k;if(text)a.textContent=text;parent.appendChild(a);return a};const txt=(p,k,t)=>{const a=document.createElement('span');a.className=k;a.textContent=t;p.appendChild(a);return a};
const sheet=document.createElement('style');document.head.appendChild(sheet);sheet.textContent=`
#s02 .card[class] .mid .row3 .l,#s02 .card[class] .mid .row3 .r{letter-spacing:.015em}
#s02 .card[class] .sub{letter-spacing:.036em;top:calc(100% + 24px);font-size:38px}
#s02 .card[class] .frame{border:2px solid #857d6c68}
#s02 .card[class].p6 .search{background:#fffcf4;border:none;border-radius:68px;height:143px;box-shadow:0 12px 35px #0e1a2919}
#s02 .card[class].p11 .tab{background:#805575;width:32px;opacity:.86}#s02 .card[class].p11 .minibox{border:0;border-radius:14px;overflow:hidden;box-shadow:0 20px 30px #15233b17}
#s02 .card[class].p11 .minibox .cap{background:#865c80;height:24px}
#s02 .card[class].p13 .barline{background:#974647;color:#fff8ee;border:none;width:1110px}
#s02 .card[class].p16 .sweep{background:linear-gradient(180deg,transparent 0%,#386c64 68%,#5abda1 100%);opacity:.73;width:5px}
#s02 .paperMarks{z-index:-1}#s02{isolation:isolate}
#s03 .full{top:435px;height:147px;display:flex;justify-content:center;align-items:center;padding:0;letter-spacing:0}
#s03 .full span{display:block;width:135px;height:146px;line-height:1;color:#141923}
#s03 .full span svg{display:block;width:100%;height:100%}#s03 .full .caret{height:94px;top:27px;width:5px}
#s03 .cn{top:623px}#s03 .wing{top:644px}
#s04 .it .no{position:absolute;left:14px;top:45px;font-size:19px}#s04 .it{padding-top:24px}#s04 .it .cn{font-size:45px}#s04 .it .en{font-size:14px;margin-top:5px}
#s04 .sec{font-size:25px;letter-spacing:.12em;top:237px;color:#213450}#s04 .pic .cap{font:500 24px/32px var(--sans);bottom:21px}#s04 .pic .cap em{font-size:20px}
#s05 .wm{width:894px;height:auto;left:664px;top:478px;filter:drop-shadow(0 3px 4px #041e4c44)}
#s19 .lk{width:1176px;left:50%;margin-left:-588px;gap:46px;justify-content:center}#s19 .lk img.e{width:240px;height:240px}#s19 .lk img.w{width:890px;height:auto;filter:drop-shadow(0 4px 5px #090e17a1)}
#s06 .sbox{left:174px;top:147px;border:0;padding:0}#s06 .sbox i{height:3px;width:62px;background:#d3b078}#s06 .sbox b{font:700 33px/1.2 var(--serif)}#s06 .sbox span{font-size:17px;color:#95a9c5}
#s06 .q{left:174px;top:260px}#s06 .q b{font:700 41px/56px var(--sans);letter-spacing:.08em}#s06 .q em{color:#d9b677}
#s06 .rows{left:176px;top:368px;width:738px}#s06 .row{align-items:center;height:154px;border-top:1px solid #647c9945;gap:8px}#s06 .row:last-child{border-bottom:1px solid #647c9945}#s06 .row span{font:500 23px/32px var(--mono);letter-spacing:.09em;color:#95acc4;width:90px}#s06 .row b{font:900 79px/110px var(--serif);letter-spacing:.10em;color:#f6f3eb}#s06 .row b.g{color:#f2d394}
#s06 .back{top:152px;left:1140px;width:599px;height:599px}#s06 .paper{left:1062px;top:230px;width:636px;box-shadow:0 18px 30px #050a1766;background:#f7f5ef;padding:17px 17px 0}
#s06 .paper .band,#s06 .paper .fig,#s06 .paper .bd{display:none}#s06 .paper .image10{width:602px;height:443px;object-fit:cover;object-position:50% 62%;display:block}#s06 .paper .seal10{width:437px;margin:36px 82px 40px;display:block;filter:brightness(.18) sepia(1) hue-rotate(171deg) saturate(3)}
#s07 .hub,#s07 .lay{display:none!important}#s07 canvas{display:block;position:absolute;inset:0;width:1920px;height:1080px;transform:none!important}
#s08 .hd{left:106px;right:108px;top:67px}#s08 .rule{left:106px;right:108px;top:143px}#s08 .kick{font:500 22px/30px var(--sans);letter-spacing:.14em}#s08 .tt{font-size:105px}#s08 .st{font-size:50px}
#s08 .pill{color:#f2d59f;background:transparent;padding:0;border-radius:0;font:500 25px/44px var(--sans);letter-spacing:.08em}#s08 .pill:before{content:'';display:inline-block;vertical-align:middle;background:#d4b576;width:55px;height:2px;margin-right:18px}
#s08 .figw{padding:42px 45px;background:#edece6;border-radius:3px}#s08 .figw svg{display:none}#s08 .figw .sidehd{height:75px;font:700 31px/43px var(--serif);color:#16304c;letter-spacing:.13em}
#s08 .figw .principles{display:grid;grid-template-columns:repeat(2,1fr);column-gap:49px;grid-template-rows:repeat(3,128px)}#s08 .principles>div{border-top:1.6px solid #b1b8bb;display:flex;align-items:center;color:#182737;font:900 51px/80px var(--serif);letter-spacing:.078em;white-space:nowrap}#s08 .principles .num{font:500 22px/60px var(--mono);margin-right:32px;color:#42648d;letter-spacing:.045em}
#s08 .idx{display:flex;justify-content:space-between;align-items:center;border:0;border-top:1px solid #5b748f;border-bottom:1px solid #5b748f;padding:0 32px}
#s08 .idx>.pair{display:flex;align-items:center;width:47%;color:#eae5d9;letter-spacing:.08em;font:600 43px/65px var(--serif)}#s08 .idx>.pair b{font:500 22px/32px var(--sans);letter-spacing:.11em;color:#9eb8d9;margin-right:65px}
#s13 .tc.next{visibility:hidden!important}#s14{background:transparent}#s14 .doc{background:#0e151f;border-radius:11px;transform-origin:0 0;box-shadow:0 8px 26px #0a162317;color:#f5f2ea}#s14 .doc>*:not(.live){display:none!important}
#s14 .live{position:absolute;inset:0;overflow:hidden}#s14 .tape{position:absolute;left:74px;right:74px;top:41px;border-bottom:1px solid #8494aa61;padding-bottom:26px;display:flex;justify-content:space-between;color:#a8b8cd;font:500 23px/32px var(--sans);letter-spacing:.14em}
#s14 .spirit{position:absolute;left:75px;top:137px;color:#fcf9f2;font:900 107px/143px var(--serif);letter-spacing:.09em}
#s14 .script{position:absolute;top:317px;left:78px;right:79px}#s14 .line{height:130px;border-top:1.5px solid #758a9e55;display:grid;align-items:center;grid-template-columns:118px 484px 489px 1fr;white-space:nowrap;color:#f5f0e2;font:600 53px/91px var(--serif);letter-spacing:.052em}#s14 .line .no{font:500 22px/32px var(--mono);color:#8ba8c7}#s14 .line:first-child{color:#eed09c;font-weight:900}#s14 .line:last-child{border-bottom:1.5px solid #758a9e55}
#s15{background:#0e151f;color:#f6f3e8}#s15>:not(.exam){display:none!important}#s15 .exam{position:absolute;inset:0;background:linear-gradient(128deg,#101923 0%,#0a1422 86%);padding:94px 146px 72px}
#s15 .hd10{height:63px;font:500 29px/43px var(--sans);color:#a1bbd9;letter-spacing:.125em}#s15 .title10{display:flex;align-items:baseline;color:#f6f3e8;font:900 66px/119px var(--serif);white-space:nowrap;letter-spacing:.027em}#s15 .title10 b{font:900 97px/119px var(--serif);color:#f2cf8a;margin-right:23px}
#s15 .grid10{position:absolute;top:360px;left:149px;right:149px;border-bottom:1.5px solid #7790ad80}#s15 .examrow{display:grid;grid-template-columns:365px repeat(3,1fr);height:137px;align-items:center;border-top:1.5px solid #7790ad80}
#s15 .examrow span{font:500 68px/99px var(--mono);letter-spacing:.018em;text-align:center;white-space:nowrap;color:#f3f4f3}#s15 .examrow span:first-child{font:600 42px/75px var(--serif);letter-spacing:.06em;color:#e4e6ec;text-align:left;padding-left:9px}
#s15 .examrow.header{height:92px}#s15 .examrow.header span{font:500 34px/61px var(--mono);color:#a8c4de;letter-spacing:.1em}#s15 .examrow.header span:first-child{font:500 24px/41px var(--sans)}#s15 .examrow .noData{color:#8794a2;font-size:44px}#s15 .examrow .plus{font:500 47px/60px var(--mono);color:#e8c98c;margin-left:6px;vertical-align:7px}
#s15 .foot10{position:absolute;bottom:112px;left:157px;right:152px;font:400 25px/45px var(--sans);letter-spacing:.05em;color:#aeb9ca;display:flex;justify-content:space-between}
#s16 .ft{font-size:25px;letter-spacing:.16em;top:868px;color:#c5d3e2}
`;
const fonts=[9,12,13,16,17,23],ff=fonts.map(j=>new FontFace('DX'+j,`url('../media/type/d${j}.ttf')`));ff.forEach(t=>document.fonts.add(t));
const cards=all('#s02 .card'),marks=$('#s02 .paperMarks'),fontset=[['serif',900,70,83],['DX17',400,72,86],['DX23',400,67,86],['DX16',400,73,88],['serif',900,75,84],['sans',900,69,80],['DX17',400,73,86],['DX13',400,78,87],['serif',900,68,83],['sans',700,68,82],['DX17',400,69,80],['DX12',400,78,86],['sans',900,67,81],['DX9',400,82,90],['DX23',400,77,85],['DX17',400,79,85]];
const faces=n=>n.startsWith('DX')?`'${n}',var(--serif)`:`var(--${n})`;
cards.forEach((card,j)=>{let [face,w,sz,em]=fontset[j];for(const e of card.querySelectorAll('.l,.r,.nm,.q,.minibox .cn')){const key=e.matches('.nm,.q,.minibox .cn');imp(e,'font-family',faces(face));imp(e,'font-weight',w);imp(e,'font-size',(key?em:e.matches('.l')&&e.textContent.length>=4?Math.min(sz,56):sz)+'px');imp(e,'color',key?'var(--key10)':'var(--body10)');imp(e,'background',key&&[0,2,4,6,8,11,13,14,15].includes(j)?'linear-gradient(transparent 69%,var(--hilite) 69%,var(--hilite) 84%,transparent 84%)':'transparent');if([2,8,14].includes(j))imp(e,'-webkit-text-stroke','1px currentColor')}
 for(const a of card.querySelectorAll('.kicker,.sub,.en,.cap:not(.minibox .cap)')){imp(a,'color',a.matches('.kicker')?'var(--tone10)':'var(--body10)');if(a.matches('.sub')){imp(a,'font-family',faces(['DX13','serif','sans','DX12'][j%4]));imp(a,'font-size',j===13?'38px':'40px');imp(a,'font-weight',j%4===1?600:400)}}});

const letters=all('#s03 .full span'),cursor=$('#s03 .full .caret');letters.forEach((sp,i)=>{const q=sign.name[i];sp.innerHTML=`<svg viewBox="0 0 ${sign.pitch} ${sign.h}" aria-label="${sign.text[i]}"><path d="${q.d}" fill="currentColor" transform="translate(${q.tx} ${q.ty}) scale(1 -1)"/></svg>`});
const caps=all('#s04 .pic .cap'),pics=all('#s04 .ph img'),its=all('#s04 .it');const venue=f=>f<189?0:f<196?1:f<204?2:f<211?3:0;
const paper=$('#s06 .paper');const im=document.createElement('img');im.className='image10';im.src='../media/r2/R03.jpg';paper.appendChild(im);const word=document.createElement('img');word.className='seal10';word.src='../media/type/mi-sign.svg';paper.appendChild(word);
const fig=$('#s08 .figw');div(fig,'sidehd','办学方略');const pg=div(fig,'principles');['依法治校','以德强校','质量立校','科研兴校','潜心治教','发展特色'].forEach((w,i)=>{let l=div(pg,'entry');txt(l,'num','0'+(i+1));txt(l,'label',w)});$('#s08 .pill').textContent='教学与德育';const idx=$('#s08 .idx');idx.replaceChildren();for(const [k,v] of [['教学','教学求实创新'],['德育','德育自成体系']]){let a=div(idx,'pair');a.innerHTML=`<b>${k}</b>${v}`}
// Physical sky coordinates. Every dust grain and each name receives the same camera matrix once per frame.
const canvas=$('#s07 canvas'),g=canvas.getContext('2d'),places=window.dx7.places;let seed=20260908;function rn(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}const gauss=()=>rn()+rn()+rn()-1.5;
const arm=[],cos=Math.cos,sin=Math.sin,pi=Math.PI,starnames=places.map((p,j)=>({...p,dx:p.x-960,dy:(p.y-540)/.57,z:(p.depth-.94)*137}));
for(let i=0;i<5100;i++){const r=35+1117*Math.pow(rn(),.69),az=i%3*2*pi/3+r*.00465+gauss()*(.65+r*.00085);arm.push([r*cos(az),r*sin(az),gauss()*(58+80*(1-r/1200)),.52+rn()**4*1.72,.24+rn()**2*.65,i%7])}
for(let j=0;j<20;j++){let p=starnames[j];for(let i=0;i<53;i++)arm.push([p.dx+115*gauss(),p.dy+87*gauss(),p.z+33*gauss(),.67+rn()**4*1.55,.19+.55*rn(),i%7])}
const dust=Array.from({length:1250},()=>[(rn()-.5)*4100,(rn()-.5)*4900,(rn()-.5)*830,.57+rn()**3*1.7,.15+.4*rn(),1]);
function sky(f){let s=E(f,314,356),u=lin(f,314,383);let az=(-69+59*(1-(1-lin(f,314,354))**1.58)+17*E(f,342,385))*pi/180;let tilt=(72-17*s-1.6*E(f,346,381))*pi/180,roll=(-13.5+12*s+2.9*E(f,344,383))*pi/180;let zoom=.48+.453*(1-(1-lin(f,313,355))**1.72)+.034*E(f,351,382)+.10*E(f,379,387);const camera=(x,y,z)=>{let tx=x*cos(az)-y*sin(az),h=y*cos(az)+x*sin(az),ty=h*cos(tilt)-z*sin(tilt),depth=h*sin(tilt)+z*cos(tilt),k=zoom/(1-depth/7100);return [960+(tx*cos(roll)-ty*sin(roll))*k,540+(tx*sin(roll)+ty*cos(roll))*k,k]};
 g.save();g.resetTransform();g.globalCompositeOperation='source-over';g.globalAlpha=1;g.fillStyle='#0c1019';g.fillRect(0,0,1920,1080);
 const glow=(x,y,r,k,tint,alpha,angle=0)=>{g.save();g.translate(x,y);g.rotate(angle);g.scale(1,k);g.globalAlpha=clip(alpha);let grad=g.createRadialGradient(0,0,0,0,0,r);grad.addColorStop(0,tint);grad.addColorStop(1,'#0c101900');g.fillStyle=grad;g.fillRect(-r,-r,r*2,r*2);g.restore()};
 g.globalCompositeOperation='lighter';glow(960,540,1090*zoom,Math.max(.29,cos(tilt)),'#182446',.6,roll);glow(960,540,484*zoom,.58,'#372034',.61,roll);
 for(let t=0;t<3;t++)for(let i=0;i<15;i++){let r=56+i*63,A=t*2*pi/3+r*.00465;let [x,y,k]=camera(r*cos(A),r*sin(A),0);glow(x,y,(122+r*.085)*k,.55,t==0?'#42353a':'#273056',.073*(1-i/21),roll)}
 const colors=['#d8e6ff','#f2f2ff','#dee6fc','#e4ddfc','#a2c6fa','#f6e8cd','#def1fa'];for(const group of [dust,arm])for(const a of group){let [x,y,k]=camera(a[0],a[1],a[2]);if(x<-4||x>1924||y<-4||y>1084)continue;let r=a[3]*k;g.fillStyle=colors[a[5]];g.globalAlpha=clip(a[4]*k*1.16);g.beginPath();g.arc(x,y,r,0,2*pi);g.fill()}
 g.globalCompositeOperation='source-over';let boxes=[];function name(p,mid){const [x,y,k]=camera(p.dx,p.dy,p.z),size=p.fs*(.30+.7*k);const alpha=mid?E(f,318,329):E(f,p.born-6,p.born);const angle=roll*.45+az*.085;
 g.save();g.translate(x,y);g.rotate(angle);g.textAlign='center';g.textBaseline='middle';g.font=`${mid?700:500} ${size.toFixed(2)}px "Noto Sans SC"`;let tw=g.measureText(p.name).width;g.letterSpacing=(size*.04)+'px';const w=tw+p.name.length*size*.04+size*Math.abs(sin(angle)),h=size*1.22+w*Math.abs(sin(angle));let a=alpha;if(!mid&&f<349){a*=E(Math.min(x-w/2,1920-x-w/2,y-h/2,1080-y-h/2),1,42);let coll=boxes.filter(o=>o.a>.2&&Math.abs(o.x-x)<(o.w+w)/2+12&&Math.abs(o.y-y)<(o.h+h)/2+10);if(coll.length)a*=.035}
 boxes.push({n:p.name,x,y,w,h,a});g.globalAlpha=a;g.shadowColor='#080c18';g.shadowBlur=6;g.lineWidth=4.2;g.lineJoin='round';g.strokeStyle='#0d1421bc';g.strokeText(p.name,0,0);g.shadowBlur=mid?11:3;g.shadowColor=mid?'#be813879':'#060915';g.fillStyle=mid?'#ffd176':['#fcfaf5','#f2f2f5','#dce5f4'][p.tone];g.fillText(p.name,0,0);g.restore()}
 name({name:'定兴三中',dx:0,dy:0,z:0,fs:56},true);starnames.slice().sort((a,b)=>a.born-b.born).forEach(p=>name(p,false));g.restore();return {boxes,az:az*180/pi,tilt:tilt*180/pi,zoom}};
// The black card in the last slot is the real next page, not a second representation of it.
const last=$('#s13 .tc.next'),doc=$('#s14 .doc'),live=div(doc,'live');const tape=div(live,'tape');txt(tape,'','河北定兴第三中学');txt(tape,'','DING XING SAN ZHONG');const title=div(live,'spirit',D.title),script=div(live,'script');const spirit=D.principles.map((line,i)=>{const a=div(script,'line');txt(a,'no','0'+(i+1));line.split('、').forEach(t=>txt(a,'part',t));return a});

const near=$('#s16 .near'),fly=$('#s16 .fly'),holes=$('#s16 mask text'),outline=$('#s16 .near svg > text'),bar=all('#s16 .near svg > rect').at(-1);

const type10=$('#s06 .q .type');
// Local editorial overlay. Source clock, original engine, badges and far plane stay unchanged.
const fonts11=[9,10,13,17,22].map(n=>new FontFace('Book'+n,`url('../media/fonts/f${n}.ttf')`));for(const face of fonts11)document.fonts.add(face);
const resources=fonts11.map(f=>f.load());const style11=document.createElement('style');document.head.appendChild(style11);style11.textContent=`
#s01 .ring{display:none!important}#s01 .emwrap{filter:drop-shadow(0 3px 9px #0f172894)}
#s02 .card[class] .kicker{font-size:33px}#s02 .card[class] .kicker b{color:inherit}#s02 .card[class] .barline{font:500 27px/53px var(--sans)}#s02 .card.p6 .cap{font-size:34px}#s02 .card.p11 .en{font-size:34px}
#s03 .cn{font:500 34px/48px var(--sans)}.hud .lb{font-size:19px;letter-spacing:.1em}#s03 .hud .tl,#s04 .hud .tl,#s13 .hud .tl{visibility:hidden!important}
#s04 .it .cn{font:700 46px/54px var(--sans);letter-spacing:.045em}#s04 .it .en{font:500 17px/21px var(--mono);letter-spacing:.07em;margin-top:3px}#s04 .it .no{font-size:22px;left:11px;top:45px}#s04 .sec{font-size:28px}#s04 .pic .cap{font:500 29px/35px var(--sans);bottom:19px}#s04 .pic .cap em{font-size:23px}
#s06 .win{background:#102036}#s06 .sbox b{font:400 42px/49px Book17}#s06 .sbox span,#s06 .win .hd{display:none}#s06 .q b.type{box-sizing:content-box!important}#s06 .row b{font:400 89px/108px Book10;letter-spacing:.07em}#s06 .row span{font-size:26px}#s06 .paper{left:1003px;top:225px;width:694px;padding:17px}#s06 .paper .image10{width:660px;height:440px;object-fit:contain;display:block}#s06 .paper .seal10{display:none}#s06 .paper .photo11{font:400 44px/78px Book9;text-align:center;padding-top:8px;letter-spacing:.08em;color:#173253}#s06 .back{display:none}
#s08{background:#101f33}#s08 .hd b{font-size:30px}#s08 .hd span{display:none}#s08 .tt{font:400 109px/137px Book17}#s08 .st{font:400 55px/85px Book13;color:#edeae4}#s08 .kick{font-size:27px}#s08 .pill{display:none}#s08 .figw .sidehd{font:400 37px/48px Book17}#s08 .principles>div{font:700 50px/76px var(--sans);letter-spacing:.048em}#s08 .principles .num{font-size:25px}#s08 .idx>.pair{font:400 47px/70px Book13}#s08 .idx>.pair b{font-size:24px}
#s09 .pic .cn{font:400 91px/105px Book17}#s09 .pic .kick{bottom:238px;font:500 23px/35px var(--sans)}#s09 .pic .sub{font-size:31px;bottom:67px}#s09 .pic .cap{font-size:23px;bottom:26px;color:#e3e5ea}#s09 .badge .m,#s09 .lay .h{display:none}#s09 .lay .l{font-size:24px}#s09 .badge .k{font-size:25px}
#s13 .hud .br{font-size:20px}#s13 .chapter{font:400 55px/67px Book9;top:116px}#s13 .chapter em{font-size:23px}#s13 .tc .t{font:400 52px/67px Book17;margin-top:4px}#s13 .tc .y{font:500 29px/36px var(--mono);letter-spacing:.038em}#s13 .tc .c{font:500 24px/33px var(--sans);letter-spacing:.01em;margin-top:11px;white-space:nowrap}#s13 .tc:nth-of-type(11) .c{font-size:24px}#s13 .tc .im{position:relative;background:#f3f5f2;height:201px}#s13 .im img{display:none!important}#s13 .im canvas{width:100%;height:100%;display:block}#s13 .tag11{position:absolute;bottom:9px;right:9px;padding:2px 12px;color:#fcf9f0;background:#163653e8;font:500 28px/38px var(--sans);letter-spacing:.09em}#s13 .locator11{position:absolute;left:5920px;top:296px;pointer-events:none;width:0;height:0}
#s14 .doc{left:80px;top:114px;width:1760px;height:852px;transform-origin:50% 50%;box-shadow:0 12px 30px #172a391d;border-radius:4px;background:#102338}#s14 .tape{top:30px;left:82px;right:82px;font:500 26px/42px var(--sans);letter-spacing:.1em;padding-bottom:19px;color:#bfd0de}#s14 .tape span:last-child{font:500 21px/42px var(--mono);letter-spacing:.12em}
#s14 .spirit{font:400 122px/159px Book9;letter-spacing:.022em;top:116px;left:75px;color:#fff4dc}#s14 .script{top:282px;left:86px;right:86px}#s14 .line{height:125px;grid-template-columns:111px 490px 490px 1fr;font:500 53px/86px var(--sans);letter-spacing:.048em;color:#f5f2ed;border-top:2px solid #8a9eb04d}#s14 .line .no{font-size:26px;color:#90b3d2}#s14 .line:first-child .part{font:400 59px/84px Book17;color:#f3ce88;letter-spacing:.08em}#s14 .line:last-child .part{font:400 64px/85px Book13;color:#f6e5bb;letter-spacing:.055em}#s14 .live .stroke11{position:absolute;top:226px;left:780px;right:92px;height:2px;background:#ccac79;transform-origin:0 50%}
#s15{background:#0d345f}#s15 .exam{display:block;position:absolute;inset:0;padding:0;transform-origin:50% 50%;background:radial-gradient(ellipse at 42% 42%,#175183 0%,#103d71 57%,#0a305b 100%);overflow:hidden}
#s15 .label11{position:absolute;left:141px;top:67px;display:flex;align-items:center;gap:37px;font:500 31px/43px var(--sans);letter-spacing:.145em;color:#e7edf4}#s15 .label11 b{font:500 27px/43px var(--mono);color:#b4cbe0;letter-spacing:.055em}#s15 .label11:before{content:'';height:4px;width:59px;background:#e8c788}
#s15 .lead11{position:absolute;left:135px;right:115px;top:122px;white-space:nowrap;display:flex;align-items:baseline;gap:21px;color:#faf9f2;font:700 61px/123px var(--sans);letter-spacing:.02em}#s15 .lead11 b{font:400 101px/128px Book10;letter-spacing:.01em;color:#f6d79d}
#s15 .year11{position:absolute;left:0;top:0;width:550px;height:584px;text-align:center;color:#fff8e6;transform-origin:275px 280px}#s15 .year11 .yr11{position:absolute;top:24px;left:0;right:0;font:500 45px/62px var(--mono);letter-spacing:.09em;color:#f7d99a}#s15 .year11 svg{display:block;position:absolute;top:103px;left:10px;width:530px;height:270px;overflow:visible}#s15 .college11{position:absolute;top:384px;left:0;right:0;font:400 90px/113px Book9;letter-spacing:.07em;text-indent:.07em;white-space:nowrap}#s15 .also11{position:absolute;left:-18px;right:-18px;top:506px;color:#f7e6bf;font:500 38px/56px var(--sans);white-space:nowrap;letter-spacing:.025em}
#s15 .tail11{position:absolute;left:151px;right:151px;top:972px;height:2px;transform-origin:0 50%;background:#a9c5de8f}#s15 .tail11 i{position:absolute;width:13px;height:13px;top:-5px;border-radius:50%;background:#f5d399}#s16 .ft{font-size:28px}#s18 .sub{display:none}#s18 .sport11{position:absolute;left:0;right:0;top:645px;font:400 62px/83px Book13;text-shadow:0 2px 15px #101e27,0 1px 5px #101827;letter-spacing:.07em;color:#fff4d8;text-align:center;opacity:0}#s18[data-field] .veil{background:linear-gradient(180deg,#07152550 0%,#07152570 24%,#051528ac 56%,#061424a6 70%,#07152555 100%)!important}#s19 .tag{font:500 31px/52px var(--sans);letter-spacing:.24em}#s19 .by8{font-size:27px}
`;
const campusPhoto=div(paper,'photo11','高一年级跑操比赛');const emblem11=$('#s01 .emwrap');
// Full resolution, frame-pure, local film overlay; does not modify film.css/film.js.
const Z=window.v12;
const css12=document.createElement('style');document.head.appendChild(css12);css12.textContent=`
@import url('../media/face12/MiSans-Medium.min.css');
@import url('../media/face12/MiSans-Bold.min.css');
@import url('../media/face12/MiSans-Heavy.min.css');
@font-face{font-family:Velocity;src:url('../media/face12/smile.woff2') format('woff2');font-style:normal;font-weight:400}
@font-face{font-family:Altitude;src:url('../media/face12/barlow.ttf') format('truetype');font-style:normal;font-weight:700}
#s01 .veil{background:radial-gradient(ellipse at 50% 49%,rgba(3,10,26,.36) 0%,rgba(7,14,30,.27) 36%,rgba(7,12,24,.34) 80%,rgba(8,15,28,.46))}#s01 .emwrap{top:527.75px;left:960px;filter:drop-shadow(0 1px 5px #0e16267d);transform-origin:50% 50%}
#s01 svg{display:block}
#s02 .card[class] .kicker,#s02 .card[class] .cap,#s02 .card[class] .barline{font-family:MiSans,sans-serif!important;font-weight:700}#s02 .card.p11 .minibox .cap,#s02 .card.p11 .tab{background:#1159b0!important}#s02 .card.p13 .barline{background:#b7402c!important}
#s03 .cn,#s04 .pic .cap,#s04 .it .cn,#s08 .hd b,#s08 .kick,#s09 .pic .sub,#s09 .pic .cap,#s09 .pic .kick,#s09 .lay .l,#s09 .badge .k,#s19 .tag{font-family:MiSans,sans-serif!important}
#s04 .it .cn{font-weight:900}#s04 .it .en{font:700 21px/22px Altitude;letter-spacing:.09em}#s04 .sec{font-family:MiSans;font-weight:700;letter-spacing:.06em;font-size:32px}#s04 .it .no{font:700 28px/33px Altitude;top:41px}
#s06 .win{background:#0b1c32;border-radius:1px}#s06 .win .rule{display:none}#s06 .sbox b{font:700 40px/54px MiSans}#s06 .sbox i{background:#79bdf8;width:45px}#s06 .q{top:242px}#s06 .q b.type{font:700 41px/56px MiSans;letter-spacing:.07em;color:#d9e8f4}#s06 .q em{color:#76b8fa}#s06 .rows{top:333px;width:719px}#s06 .row{height:163px;border:0!important}#s06 .row b{font:400 121px/151px Velocity;letter-spacing:.035em;color:#f5f8ff}#s06 .row span{font:700 30px/45px Altitude;color:#8fb1d1;width:70px}#s06 .row b.g{color:#ffda8b}
#s06 .paper{padding:9px 9px 0;width:714px;top:217px;left:969px;background:#f5f5ee;border-radius:0;box-shadow:0 12px 30px #040b184d}#s06 .paper img.image10{width:696px;height:464px}#s06 .paper .photo11{font:700 32px/68px MiSans;color:#10243a;letter-spacing:.1em;text-align:left;padding:0 21px}#s06 .paper .photo11:after{content:'';float:right;width:60px;height:4px;background:#134b9e;margin-top:31px}
#s08 .tt{font:400 138px/150px Velocity;letter-spacing:.025em}#s08 .st{font:500 50px/80px MiSans}#s08 .figw .sidehd{font:900 36px/49px MiSans}#s08 .principles>.entry{font:700 48px/77px MiSans;letter-spacing:.043em}#s08 .principles .num{font:700 30px/58px Altitude}#s08 .idx>.pair{font:700 47px/70px MiSans;letter-spacing:.048em}#s08 .idx>.pair b{font:500 24px/39px MiSans}#s09 .pic .cn{font:400 113px/119px Velocity;letter-spacing:.03em}#s09 .badge .n{font-family:Altitude!important;font-weight:700}
#s13 .tc{box-shadow:0 8px 18px #172a3d12;border:1px solid #151c2422;border-radius:0}#s13 .chapter{font:400 70px/75px Velocity;letter-spacing:.04em;top:103px}#s13 .chapter em{font:700 28px/40px Altitude;letter-spacing:.04em;color:#637587}#s13 .tc .t{font:900 48px/66px MiSans;letter-spacing:-.012em}#s13 .tc .y{font:700 34px/38px Altitude;letter-spacing:.035em}#s13 .tc .c{font:500 24px/35px MiSans;letter-spacing:0;color:#172131}#s13 .tc .im{background:#fffefa;overflow:visible}#s13 .im canvas{display:none!important}#s13 .im svg{display:block;width:100%;height:100%;position:absolute;inset:0}#s13 .tag11{z-index:3;top:9px;bottom:auto;right:9px;font:700 28px/36px MiSans;letter-spacing:.05em;padding:2px 6px;background:none;color:#174778}#s13 .tick b,#s13 .tick.on b{font-family:Altitude;font-weight:700}#s13 .tick.on b{font-size:71px;margin-top:23px}
#s14 .doc{border-radius:1px;background:linear-gradient(112deg,#123b70 0%,#102d52 33%,#0d213c 60%,#0b1d32)}#s14 .tape{border:none;top:48px;left:84px;right:84px;color:#c5d6e8;font:500 29px/50px MiSans;letter-spacing:.08em}#s14 .tape span:last-child{font:700 27px/50px Altitude;letter-spacing:.1em}
#s14 .spirit{top:212px;left:78px;font:400 172px/1.05 Velocity;color:#f8f8f1;letter-spacing:.0em}#s14 .spirit b{display:block;color:#ffda8b;margin-top:12px;font:400 250px/1 Velocity;margin-left:-23px;letter-spacing:.017em}
#s14 .script{left:656px;right:60px;top:158px}#s14 .line{height:149px;display:grid;align-items:center;grid-template-columns:repeat(3,1fr);gap:10px;color:#f4f7fb;letter-spacing:.005em;border:0;font:700 53px/85px MiSans}#s14 .line:last-child{border-bottom:0}#s14 .line .no{display:none}#s14 .line:first-child .part{font:900 70px/93px MiSans;color:#f9f8f1;letter-spacing:.018em}#s14 .line:last-child .part{font:700 60px/86px MiSans;color:#ffe0a2;letter-spacing:.017em}#s14 .live .stroke11{width:154px;height:7px;top:709px;left:89px;background:#81bdfa}
#s15 .exam{background:#0b1d32}#s15 .exam>canvas{display:block;width:100%;height:100%}#s18 .wd img{display:none!important}#s18 .wd .kinetic12{display:block;width:1120px;position:absolute;left:-180px;top:49px;text-align:center;line-height:285px;font-family:Velocity;font-size:246px;color:#fff;letter-spacing:.041em;text-indent:.041em;text-shadow:0 6px 26px #050e2277}#s18 .sport11{font:700 56px/76px MiSans;letter-spacing:.057em;color:#fff2d6;top:651px}#s19 .tag{font-weight:700}
`;
const allwords='连续多年有学子考入顶尖学府学会做人学会学习学会健身三中人精神以人为本高考动员会三中大事年表立志楼定兴三中';
const newsFaces=['serif','MiSans','Velocity','MiSans','Velocity','MiSans','MiSans','Velocity','serif','MiSans','MiSans','Velocity','MiSans','serif','Velocity','MiSans'];
for(const [j,card] of cards.entries()){
 for(const a of card.querySelectorAll('.l,.r,.nm,.q,.minibox .cn')){const fam=newsFaces[j],isCore=a.matches('.nm,.q,.minibox .cn');imp(a,'font-family',fam==='serif'?'var(--serif)':fam);imp(a,'font-weight',fam==='Velocity'?400:isCore?900:j%2?700:900);imp(a,'-webkit-text-stroke','0');if(fam==='Velocity'){imp(a,'font-size',(isCore?99:a.matches('.l')&&a.textContent.length>=4?65:82)+'px');imp(a,'letter-spacing','.025em')}else if(!isCore&&a.matches('.r'))imp(a,'font-size',(Math.min(78,Math.floor(681/(a.textContent.length*1.03))))+'px');if(isCore&&fam==='MiSans')imp(a,'font-size','84px')}
 for(const a of card.querySelectorAll('.sub')){imp(a,'font-family','MiSans');imp(a,'font-weight',500);imp(a,'font-size','37px')}
}
all('#s18 .wd').forEach((w,i)=>div(w,'kinetic12',['学会做人','学会学习','学会健身'][i]));title.innerHTML='三中人<b>精神</b>';
const sv=(par,k,attrs)=>{const a=document.createElementNS('http://www.w3.org/2000/svg',k);for(const [n,v] of Object.entries(attrs))a.setAttribute(n,v);par.appendChild(a);return a};
function strokes(parent,id,school){const a=Z.draw[id],xz=school?265:[265,263,266,265,265,265,215,265][+id.slice(1)];let root=sv(parent,'svg',{viewBox:'0 0 530 270',preserveAspectRatio:school?'xMidYMid meet':'none',fill:'none','stroke-linecap':'round','stroke-linejoin':'round'});return a.lines.flatMap(([n,w,ds,mirror,matrix])=>ds.split(/(?=M)/).filter(Boolean).map(d=>{const p=sv(root,'path',{d,stroke:'#151c24','stroke-width':w,'stroke-linecap':'round',transform:matrix||(mirror?'translate(530 0) scale(-1 1)':'translate(0 0)')});const b=p.getBBox(),L=p.getTotalLength(),A=p.getPointAtLength(0),B=p.getPointAtLength(L);const tx=v=>matrix?v*.297-4:mirror?530-v:v,near=Math.min(Math.abs(tx(A.x)-xz),Math.abs(tx(B.x)-xz),Math.max(0,Math.abs(tx(b.x+.5*b.width)-xz)-.5*b.width*(matrix?.297:1))),delta=Math.abs(tx(A.x)-xz)>Math.abs(tx(B.x)-xz);let detail=b.width*(matrix?.297:1)<21&&b.height*(matrix?.484:1)<31;let t0=.42*Math.min(1,near/256)+(detail?.25:0)+(n===1?.076:0)+.07*Math.min(1,b.y/250);let t1=Math.min(.99,t0+.26+.3*clip(L*(matrix?.34:1)/190));if(b.width>360&&b.height<7){t0=.03;t1=.93}if(id==='y6'&&!detail&&near<10&&b.height>50)t0=0;if(!school){p.setAttribute('stroke-dasharray',`${L+.7} ${L+1.6}`);p.setAttribute('stroke-width',matrix?Math.max(w,6.1):Math.max(1.72,w*1.28));p.setAttribute('stroke',n===1?'#25313d':'#111820')}
 return {p,t0,t1,L,delta,w,n,mirror,bounds:[mirror?530-b.x-b.width:b.x,b.y,mirror?530-b.x:b.x+b.width,b.y+b.height],path:school?new Path2D(d):null}}))}
const tc11=all('#s13 .tc').slice(0,8),loc=div($('#s13 .track'),'locator11'),p3=$('#s13 .p3d'),rt=$('#s13 .rot'),tr=$('#s13 .track'),tick=all('#s13 .tick');
const pic11=tc11.map((item,j)=>{const slot=item.querySelector('.im');return {lines:strokes(slot,'y'+j,false),tag:j===6?div(slot,'tag11','立志楼'):null,at:-1}});
function ink11(j,f){const obj=pic11[j],t0=681+15*j,u=lin(f,t0-6,t0+6);if(obj.at===u)return u;obj.at=u;for(const {p,t0,t1,L,delta} of obj.lines){let q=lin(u,t0,t1);q=.43*q+.57*q*q*(3-2*q);p.style.visibility=q>0?'visible':'hidden';p.setAttribute('stroke-dashoffset',(delta?-1:1)*(L+.78)*(1-q))}if(obj.tag)obj.tag.style.opacity=String(E(u,.54,.91));return u}
const ewrap=emblem11,shots=all('#s01 .shot');
const bg11=['#f4e9d4','#a9ceeb','#efc49d','#142947','#0f131e','#a2c9e2','#f8f2df','#f3be8a','#f7eedc','#89bfdc','#c7ddea','#ffcf7e','#f7f1df','#dfb5b4','#a5c9e4','#fbebcb'];
const edges11=[83,86,90,94,98,101,105,109,113,116,120,124,128,131,135,139,142];
function opening11(f,o){if(f<83){const size=(f<8?0:Z.ring[f])/((520*.5-9.3*.5)*1024/1920);show(S[1],1);show(S[2],0);const idx=f<23?0:f<38?1:f<53?2:3;shots.forEach((s,j)=>ov(s,'opacity',idx===j?1:0));ov(S[1],'scale',1);ov(ewrap,'filter',f<38?'drop-shadow(0 1px 5px #031022d9) drop-shadow(0 0 2px #08182bd9)':'drop-shadow(0 2px 7px #07112494)');ov(ewrap,'opacity',size?(f<9?.7+.30*(f-8):1):0);const cue=window.cues18[Math.round(f*2)];if(!cue || cue.shot!==idx)throw Error('wrong camera '+f);
 const shot=shots[idx];ov(shot,'transform-origin','50% 50%');ov(shot,'translate',`${cue.x}px ${cue.y}px`);ov(shot,'scale',cue.crop);
 ov(ewrap,'transform',`rotate(${cue.angle}deg) scale(${size})`);
 const box=ewrap.getBoundingClientRect(),box2=shot.getBoundingClientRect();o.rot=[cue.angle,box.x+.5*box.width,box.y+.5*box.height,size*(260-4.65),box2.x,box2.y,box2.right,box2.bottom];o.mark=size;o.emblem=dims(ewrap);o.shot=shots[idx].querySelector('img').getAttribute('src');o.bgc=idx;return}
 const n=edges11.findLastIndex(i=>i<=f);show(S[1],0);show(S[2],1);show(S[3],0);const dark=n===3||n===4;ov(S[2],'background',bg11[n]);ov(marks,'opacity',.41);ov(marks,'color',dark?'#aab0bc':'#7b878a');for(const [v,col] of Object.entries({'--body10':dark?'#faf7ed':'#101b2c','--key10':dark?'#ffde98':n===9?'#0c3156':'#0c1a31','--tone10':dark?'#ecd6b6':'#2b4662','--hilite':dark?'#745266':['#dec4a3','#96b5d1','#f8e6c6','#83b6aa'][n%4]}))ov(S[2],v,col);
 cards.forEach((card,j)=>show(card,j===n?1:0));o.cardNumber=n+1;o.color=getComputedStyle(S[2]).backgroundColor;o.center=dims(cards[n].querySelector('.nm,.q,.minibox .cn'));
}

const stroke11=div(live,'stroke11');tape.firstChild.textContent='河北定兴第三中学';tape.lastChild.textContent='DING XING SAN ZHONG';
function years11(f,o){let pulse=window.dxMotion.zoom[f]||0,exit=E(f+(window.edit13==="B"?8:0),865,875);let lens=D.lens[Math.max(796,Math.min(f,825))];let anchor=[0,0],cx=960,cy=540,yaw=0,w=lens[0];
 if(f<820){if(f>=682)show(S[13],1);o.strokes=tc11.map((_,j)=>ink11(j,f));
 if(f>=775){const speed=f<796?0:f>801?1:window.sample17([0,.168,.485,.723,.899,1],f-796);const pos=f<=786?6+E(f,779.445,786):7+speed;const angle=9.5*(1-E(f,801,815));yaw=angle;
 ov(tr,'transform',`translate3d(${-620*pos}px,${pos*17.32}px,0)`);ov(rt,'transform',`rotateY(${angle}deg) rotateX(${angle*.1789}deg)`);
 for(let j=0;j<8;j++){const act=1-E(Math.abs(pos-j),0,1.05);const el=tc11[j];ov(el,'opacity',.53+.47*act);ov(el,'transform',`translateZ(${113*act}px) scale(${.96+.103*act})`);tick[j].classList.toggle('on',Math.round(pos)===j)}
 ov(p3,'opacity',1);ov(p3,'transform','none');const b=loc.getBoundingClientRect();anchor=[b.x,b.y];cx=b.x;cy=b.y;w=489*(1+pulse);
 if(f>=801){const mag=lens[0]/489;cx=960;cy=lens[1];w=lens[0];ov(p3,'transform-origin','960px 434.56px');ov(p3,'transform',`translateY(${cy-434.56}px) scale(${mag})`)}
 for(const a of all('#s13 .chapter,#s13 .hud')){ov(a,'opacity',1-E(f,799,810));ov(a,'translate',`0 ${-41*E(f,800,810)}px`)}
 }}
 if(f<775)return;
 if(f>=820){w=lens[0];cy=lens[1]}
 let beat=f>=820?pulse*1.35:0;const k=w/1760*(1+beat)*(1+.37*exit);show(S[14],1);ov(S[14],'background',f>=818?'#f1eee6':'transparent');ov(S[14],'scale',1);ov(S[14],'translate','0 0');show(doc,1);ov(doc,'transform-origin','50% 50%');ov(doc,'transform',`translate3d(${cx-960}px,${cy-540}px,0) perspective(2000px) rotateY(${yaw}deg) rotateX(${yaw*.179}deg) rotateZ(${-yaw*.135}deg) scale(${k})`);ov(live,'opacity',1-E(f+(window.edit13==="B"?8:0),866,871));ov(tape,'translate',`0 ${-15*exit}px`);ov(stroke11,'transform',`scaleX(${E(f,812,831)})`);ov(title,'translate',`${-22*(1-E(f,809,818))}px 0`);ov(title,'opacity',.95+.05*E(f,805,814));for(let j=0;j<4;j++){let v=E(f,810+j*3,819+j*3);ov(spirit[j],'opacity',.35+.65*v);ov(spirit[j],'translate',`${30*(1-v)}px 0`)}o.card=dims(doc);o.anchor=anchor;o.beat14=beat;o.panelScale=k;
}
const exam=div(S[15],'exam'),screen12=document.createElement('canvas');screen12.width=1920;screen12.height=1080;exam.appendChild(screen12);const pen=screen12.getContext('2d',{alpha:false}),faceReport=[];
const loadStore=new Map();const plates=Z.order.map((s,i)=>{const container=document.createElement('div');container.style.cssText='position:fixed;left:-6000px;width:530px;height:270px;top:0;visibility:hidden';document.body.appendChild(container);const data=strokes(container,s,true);container.remove();const key=Z.logos[i];if(!loadStore.has(key)){const img=new Image();img.src=`../render/marks/${key}.png`;loadStore.set(key,img);resources.push(img.decode())}const box=[0,1,2,3].map(j=>(j<2?Math.min:Math.max)(...data.map(u=>u.bounds[j])));return {s,i,mark:loadStore.get(key),data,box}});
async function loadFaces12(){let words=allwords+all('#s02 .card,#s04 .it,#s06 .row,#s08 .entry,#s13 .tc,#s14 .live,#s18 .wd').map(t=>t.textContent).join('');for(const fam of ['400 90px Velocity','700 123px Altitude','500 40px MiSans','700 58px MiSans','900 71px MiSans']){let items=await document.fonts.load(fam,words+'0123456789');faceReport.push([fam,items.length,items.every(f=>f.status==='loaded')]);if(!items.length||items.some(x=>x.status!=='loaded'))throw Error('font load '+fam)}await document.fonts.ready;}
const colors12=[['#611327','#ad2539','#f8c694'],['#053b7e','#0768b4','#a7dafa'],['#74202c','#ac4236','#ffce7a'],['#331d62','#663d96','#eac3ff'],['#053368','#095396','#98d5ff'],['#392053','#744885','#f9c5ed'],['#5d1029','#a82636','#ffd08b'],['#072657','#0b559e','#b3dcff'],['#073a39','#087062','#b4edc1']];
const grain=document.createElement('canvas');grain.width=384;grain.height=216;const gr=grain.getContext('2d'),noise=gr.createImageData(384,216);let seed12=7186;for(let t=0;t<noise.data.length;t+=4){seed12=(Math.imul(seed12,1664525)+1013904223)>>>0;noise.data[t]=noise.data[t+1]=noise.data[t+2]=(seed12>>>24)&255;noise.data[t+3]=7}gr.putImageData(noise,0,0);const grit=pen.createPattern(grain,'repeat');
function text12(t,x,y,size,fam,color,ls=0){pen.textAlign='center';pen.textBaseline='alphabetic';pen.font=`${fam==='Velocity'?400:700} ${size}px ${fam}`;pen.letterSpacing=ls+'px';pen.fillStyle=color;pen.fillText(t,x-ls*.5,y);pen.letterSpacing='0px'}
function base12(idx,gain,t){const [lo,hi]=colors12[idx];pen.globalAlpha=1;pen.fillStyle=lo;pen.fillRect(0,0,1920,1080);const rg=pen.createRadialGradient(960,447,32,960,470,1280);rg.addColorStop(0,hi);rg.addColorStop(.52,hi+'ad');rg.addColorStop(1,lo+'00');pen.fillStyle=rg;pen.fillRect(0,0,1920,1080);pen.save();pen.globalAlpha=Math.min(.14,.08*gain);pen.fillStyle='#ffe9c2';pen.fillRect(0,0,1920,1080);pen.restore()}
const opt=[{zoom:2.01,base:243},{zoom:2.19,base:244},{zoom:1.88,base:244},{zoom:2.05,base:244},{zoom:2.19,base:244},{zoom:1.87,base:244},{zoom:1.92,base:247},{zoom:1.88,base:243},{zoom:2.2,base:244}];
function drawPlate(idx,k,y,reveal,alpha,ghost=false,offset=0){if(alpha<=.001)return;const {data,s}=plates[idx],q=opt[idx],ink=colors12[idx][2];pen.save();pen.translate(960+offset,y);pen.scale(k*q.zoom,k*q.zoom);pen.translate(-265,-q.base);pen.lineJoin='round';pen.lineCap='round';let pal=ghost?['#def4ff','#f4e3ba','#fffff6']:['#fffbed','#edeeee',ink];for(const u of data){const {path,L,w,n,t0,t1,delta,mirror}=u;const frac=reveal>=1?1:E(reveal,t0,t1);if(frac<.001)continue;pen.save();if(mirror){pen.translate(530,0);pen.scale(-1,1)}pen.strokeStyle=pal[n];pen.lineWidth=ghost?w*.63:Math.max(1.11,w*.95);pen.globalAlpha=alpha*(n===1?.71:1);if(frac<.999){pen.setLineDash([L+.2,L+2]);pen.lineDashOffset=(delta?-1:1)*(L+.43)*(1-frac)}pen.stroke(path);pen.restore()}
 if(!ghost&&['west','ts','fdgate'].includes(s)&&reveal>.58){pen.globalAlpha=alpha*E(reveal,.58,.91);const [nam,base,sz]=s==='west'?['北京大学',137,15]:s==='ts'?['清华园',100,17]:['复旦大学',116,17];text12(nam,265,base,sz,'MiSans',ink,2)}pen.restore()}
function word12(i,x,y,level,pulse,alpha){const a=plates[i].mark;const h0=[98,83,98,110,101,111,98,101,90][i];const sc=Math.min(h0/a.height,402/a.width)*(.953+level*.235+pulse);const wh=[sc*a.width,sc*a.height];pen.globalAlpha=(.63+.37*level)*alpha;pen.drawImage(a,x-wh[0]/2,y-wh[1]/2,...wh);pen.globalAlpha=1;return [x-wh[0]/2,y-wh[1]/2,...wh]}
function titleIn12(f,beat){const cam=E(f,882,887),rise=E(f,870,872),a=E(f,869,873),b=E(f,870,874);let gl=pen.createLinearGradient(380,0,1540,1080);gl.addColorStop(0,'#0e305a');gl.addColorStop(1,'#0b1c34');pen.fillStyle=gl;pen.fillRect(0,0,1920,1080);pen.save();pen.translate(960,540);pen.scale(1+cam*.16+beat,1+cam*.16+beat);pen.translate(-960,-540);pen.globalAlpha=rise*(1-.26*cam);text12('连续多年有学子考入',960,343+(1-a)*36,108,'MiSans','#f3f7ff',6);pen.translate(960,633);const mag=.67+.33*b+.1*Math.sin(3.14*b)+.018*E(f,875,883);pen.scale(mag,mag);pen.globalAlpha=E(f,870,872)*(1-.18*cam);text12('顶尖学府',0,166,382,'Velocity','#ffdb8d',5);pen.restore()}
function speed12(idx,k){if(k<.03)return;pen.save();pen.translate(960,577);pen.scale(1,.79);pen.lineCap='round';for(let i=0;i<55;i++){let a=i*2.4007+idx*.313,len=427+((i*229)%510)+185*(1-k);pen.beginPath();pen.moveTo(Math.cos(a)*len,Math.sin(a)*len);pen.lineTo(Math.cos(a)*(len+k*(96+i%7*41)),Math.sin(a)*(len+k*(96+i%7*41)));pen.lineWidth=.9+1.84*(i%3);pen.strokeStyle=i%4?'#fbf8e6':'#ffe6ae';pen.globalAlpha=(.078+.083*(i%4))*k;pen.stroke()}pen.restore()}
// Composition is evaluated in output frames. A cut does not reset or retime the pulse track.
const edits13={
 A:{at:[891,921,966],indices:[0,3,6]},
 B:{at:[816,846,861,876,906,921,936,966,981],indices:[0,1,2,3,4,5,6,7,8]},
 C:{at:[891,906,921,936,951,966],indices:[3,0,7,5,1,2]}
};
function bridge13(f,o){
 // The event picture grows out of the existing sports-ground label in the star map.
 show(S[8],0);show(S[7],1);ov(S[7],'scale',1);ov(S[7],'translate','0 0');ov(S[7],'transform','none');
 const sk=sky(379+Math.min(7,(f-379)*.77));const pt=sk.boxes.find(v=>v.n==='运动场');
 const q=E(f,381,396),u=q*(2-q),shade=E(f,385,395),vis=E(f,380.5,384);
 show(S[9],vis);ov(S[9],'scale',1);ov(S[9],'transform','none');ov(S[9],'translate','0 0');ov(S[9],'background',`rgba(11,13,17,${shade})`);
 const l=mix(pt.x-8,140,u),r=mix(pt.x+8,1500,u),t=mix(pt.y-8,70,u),b=mix(pt.y+8,1010,u),rad=(1-E(f,384,394))*Math.min(78,(b-t)/2);
 const box=$('#s09 .blk'),outline=$('#s09 .marq'),ptr=$('#s09 .cur');ov(box,'clip-path',`inset(${t}px ${1920-r}px ${1080-b}px ${l}px round ${rad}px)`);
 ov(outline,'left',l+'px');ov(outline,'top',t+'px');ov(outline,'width',(r-l)+'px');ov(outline,'height',(b-t)+'px');ov(outline,'border-radius',rad+'px');ov(outline,'opacity',E(f,388,393));ov(ptr,'opacity',E(f,386,392));ov(ptr,'transform',`translate(${r}px,${b}px)`);
 for(const el of all('#s09 .pic>.kick,#s09 .pic>.cn,#s09 .pic>.sub,#s09 .pic>.cap')){ov(el,'opacity',E(f,390,395));ov(el,'translate',`0 ${14*(1-E(f,390,395))}px`)}
 ov($('#s09 .rail'),'opacity',E(f,387,396));for(const e of all('#s09 .sw'))ov(e,'opacity',E(f,391,396)*(+getComputedStyle(e).opacity));o.bridge=[pt.x,pt.y,l,r,t,b,vis,shade,getComputedStyle(S[8]).visibility];
}
function logo13(i,x,y,w,h,opacity=1){
 const m=plates[i].mark;const s=Math.min(w/m.width,h/m.height);w=m.width*s;h=m.height*s;
 const rec=[x-w/2,y-h/2,w,h];pen.save();pen.globalAlpha=clip(opacity);pen.imageSmoothingEnabled=true;pen.imageSmoothingQuality='high';pen.drawImage(m,...rec);pen.restore();return rec;
}
function date13(year,x,y,height,width,alpha){
 pen.save();pen.textAlign='center';pen.font=`700 ${height}px Altitude`;pen.letterSpacing='2px';const m=pen.measureText(year);pen.translate(x,y);pen.scale(width/m.width,1);pen.globalAlpha=clip(alpha);text12(year,0,0,height,'Altitude','#fff1d7',2);pen.restore();return [x-width/2,y-m.actualBoundingBoxAscent,width,m.actualBoundingBoxAscent+m.actualBoundingBoxDescent];
}
function pulseIndex13(k,f){if(k!=='B'||f>=891)return f;if(f<810)return f+60;if(f<831)return f+75;return f+60}
// The last beat is now a typographic coda. Stage coordinates are physical 1080p pixels.
const lastBeatCanvas=document.createElement('canvas');lastBeatCanvas.width=1920;lastBeatCanvas.height=1080;
lastBeatCanvas.style.cssText='position:absolute;inset:0;width:1920px;height:1080px;display:none;pointer-events:none;z-index:2000';$('#stage').appendChild(lastBeatCanvas);
const ink14=lastBeatCanvas.getContext('2d',{alpha:false});
const exposure17=document.createElement('canvas');exposure17.width=1920;exposure17.height=1080;
const shutter17=exposure17.getContext('2d',{alpha:false,willReadFrequently:true});
function more14(f,o){
 if(!window.long18||f<989.5||f>1000.5){drawPoint17(f,o);return;}
 // Integrate an exposure directly on the vector paths, including dot merge and color change.
 // 57 samples on a 353-degree shutter; no sampling across the type-on cut.
 const taps=57;let sum=0;
 for(let t=0;t<taps;t++){
  const z=(t-28)/28,offset=z*.245,weight=1-.28*z*z;
  drawPoint17(f+offset,t===28?o:{});sum+=weight;shutter17.globalAlpha=weight/sum;
  shutter17.drawImage(lastBeatCanvas,0,0);
 }
 shutter17.globalAlpha=1;ink14.drawImage(exposure17,0,0);o.shutter=taps;
}
function drawPoint17(f,o){
 const c=ink14, end=window.cursor14,dt=f-981,beat=window.sample17(window.dxMotion.zoom,f)*1.12;
 lastBeatCanvas.style.display='block';
 // Integrate a smoothstep velocity ramp, with a longer deceleration at the left caret.
 // Distance, velocity and acceleration are continuous across both joins.
 const run=f-989.5,span=1001-989.5,acc=3.6,dec=5.5,area=span-(acc+dec)*.5;
 function distance(u,d){const z=Math.max(0,Math.min(1,u/d));return d*z*z*z*(1-z*.5)}
 const s=run<acc?distance(run,acc)/area:run<=span-dec?(run-.5*acc)/area:1-(.10*distance(span-run,dec)+.90*(span-run)**2/(2*dec))/area;
 const u=E(f,990.15,1000.92),unwind=E(f,990.15,1000.54),snap=1-E(f,980.4,983),fade=1-E(f,991.35,998.25);
 const blend=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));const rgb=v=>'rgb('+v.join(',')+')';
 const bottom=end.bg, ivory=[249,246,236], gold=[255,215,132];
 const lit=c.createRadialGradient(960,468,68,950,465,1210);lit.addColorStop(0,rgb(blend([18+4*snap,52+8*snap,93+10*snap],bottom,u)));lit.addColorStop(1,rgb(blend([6,19,38],bottom,u)));c.fillStyle=lit;c.fillRect(0,0,1920,1080);
 if(dt<5){pen.setTransform(1,0,0,1,0,0);pen.globalAlpha=1;pen.fillStyle='#061d39';pen.fillRect(0,0,1920,1080);drawPlate(5,1.9+.38*dt,1045+dt*118,1,.50,true);c.save();c.globalAlpha=.22*(1-E(dt,-.25,4));c.drawImage(screen12,0,0);c.restore()}
 c.save();c.globalAlpha=.56*(1-u);c.fillStyle=c.createPattern(grain,'repeat');c.fillRect(0,0,1920,1080);c.restore();
 c.font='700 376px Altitude';c.textAlign='left';c.textBaseline='alphabetic';c.letterSpacing='2.1px';const A=c.measureText('AND'),M=c.measureText('MORE'),gap=72,more=A.width+gap,step=71,rad=24.5,d0=more+M.width+53,d2=d0+step*2,len=d2+rad;
 const k=Math.min(1,1522/len)*(1+beat-.089*snap+.015*E(f,984,995));const x0=960-k*len*.5,baseline=535+.5*(A.actualBoundingBoxAscent-A.actualBoundingBoxDescent)*k+24*snap;
 const slide=(x0+k*d2-end.x)*s;const top=baseline-A.actualBoundingBoxAscent*k;
 c.save();c.translate(x0-slide,baseline-51*unwind);c.scale(k,k);c.globalAlpha=fade;c.fillStyle=rgb(ivory);c.fillText('AND',0,0);c.fillStyle=rgb(gold);c.fillText('MORE',more,0);c.restore();
 // The last dot never disappears. As its two neighbours reach it their outlines
 // form one opaque silhouette, which is then pulled into the actual typing caret.
 const dots=[],joined=E(f,990,994.65),tall=E(f,994.65,1000.93),slim=E(f,994.65,1000.53);
 const activeX=x0+k*d2-slide,activeY=mix(baseline-k*rad,end.y,unwind);
 const tint=blend(gold,end.rgb,E(f,993.05,999.96));
 c.save();c.fillStyle=rgb(tint);c.globalAlpha=1;
 if(f>=987)c.beginPath();
 for(let i=0;i<3;i++){
   const t=E(dt,i*1.6-.95,i*1.6+1.81),radius=k*rad*(.08+.92*t+.13*Math.sin(Math.PI*t));
   const x=activeX-(2-i)*step*k*(1-joined),y=activeY+28*(1-t)*(1-unwind),w=mix(2*radius,end.w,slim),h=mix(2*radius,end.h,tall),a=.22+.78*t;
   dots.push([x,y,w,h,a]);
   if(i<2&&joined===1)continue;
   c.save();c.translate(x,y);c.rotate(end.angle*tall);
   if(f<987){c.globalAlpha=a;c.beginPath()}
   c.roundRect(-w/2,-h/2,w,h,.5*Math.min(w,h)*(1-tall));
   if(f<987)c.fill();c.restore();
 }
 if(f>=987)c.fill();c.restore();
 o.more14={text:'AND MORE…',beat,dots,scale:k,headline:[x0,top,x0+len*k,baseline],alpha:fade,progress:s,joined,tall,tint,angle:end.angle*tall,origin:x0-slide};o.beat15=beat;o.a15=1;o.focus=null;o.cut='C';
}

function admit11(src,o){
 lastBeatCanvas.style.display='none';
 if(window.edit13==='C'&&window.dst13>=981&&window.dst13<1001){show(S[15],0);show(S[16],0);more14(window.dst13,o);return;}

 const k=window.edit13,n=window.dst13,B=k==='B',A=k==='A',C=k==='C',m=edits13[k],key=m.at.findLastIndex(t=>t<=n);
 const frame=pulseIndex13(k,n),beat=(window.dxMotion.zoom[frame]||0)*1.12,alpha=E(n,B?798:868,B?801:871)*(1-E(n,999,1003)),exit=E(n,995,1001.5);
 show(S[15],alpha);ov(S[15],'scale',1);ov(S[15],'translate','0 0');ov(S[15],'transform','none');ov(exam,'transform','none');ov(exam,'opacity',1);if(alpha===1)show(S[14],0);
 const ctx=pen;ctx.setTransform(1,0,0,1,0,0);ctx.globalAlpha=1;ctx.save();o.beat15=beat;o.pulseSource=frame;o.a15=alpha;o.cut=k;
 if(key<0){const ft=B?n+70:n<=875?n:875+(n-875)*.625;titleIn12(ft,beat);o.title12=Z.line}
 else{
 const i=m.indices[key],dt=n-m.at[key],span=(m.at[key+1]||(C?981:996))-m.at[key],progress=clip(dt/span),year=C?null:Z.years[Math.floor(i/3)][0],yearAge=B?n-m.at[key-i%3]:dt;
 const accent=colors12[i][2],jet=1-E(dt,-.25,4.8),lift=1-E(dt,0,A?8:5),rev=(A?.26:.405)+(A?.74:.595)*E(dt,0,A?11:span===30?8:5),v=1-exit;
 const sz=1+beat,boxes=[];let date=null,space=1000,marks=[],rect=[];
 base12(i,jet,progress);
 // The ghost is confined to the background. Type and the identity marks stay on optical anchors.
 drawPlate(i,2.38+.10*progress+.33*jet+beat,1055+85*jet,1,A?.046:.049,true,A?290:0);
 if(key&&dt<4)drawPlate(m.indices[key-1],1.54+dt*.56,955+dt*128,1,.195*(1-E(dt,0,3.8)),true,A?285:0);
 speed12(i,jet*.82);
 function facade(cx,baseline,raw){const z=raw*sz*(1-.227*lift+.034*progress)*(1+.44*exit);const y=baseline-32*lift+117*exit;const b=plates[i].box;rect=[cx+(b[0]-265)*z,y+(b[1]-opt[i].base)*z,(b[2]-b[0])*z,(b[3]-b[1])*z];drawPlate(i,z/opt[i].zoom,y,rev,v,false,cx-960)}
 if(A){
  // One year, one place. A single portrait aligned to the left of the building.
  const shift=21*lift+230*exit,x=410-shift;
  date=date13(year,x,520-8*lift-75*exit,428*sz,615*sz,v);
  marks=[i];boxes.push(logo13(i,x,704+100*exit,584*sz,169*sz,v));
  facade(1310+exit*80,778,i===6?2.01:i===0?1.945:2.005);space=rect[0]-Math.max(date[0]+date[2],boxes[0][0]+boxes[0][2]);
 }else if(B){
  // 4 beats in each year: two beats on the first facade, one on each of the others.
  const j=i%3,g=i-j,drift=1-E(yearAge,0,4);date=date13(year,960,307-7*drift-131*exit,330*sz,820*sz,v);
  const top=plates[i].box[1],h=opt[i].base-top;
  facade(960,796,Math.min(2.31,431/h));space=rect[1]-date[1]-date[3];
  const xs=[382,960,1538],y=931+180*exit+12*drift,prev=1-E(dt,0,3);
  for(let l=0;l<3;l++){const a=j===l?1:j&&l===j-1?prev*.60:0;const zoom=(1+.224*a)*(1+beat);marks.push(g+l);boxes.push(logo13(g+l,xs[l],y,406*zoom,109*zoom,v*(.76+.24*a)))}
  ctx.save();ctx.globalAlpha=v;ctx.fillStyle=accent;const px=xs[j]-(j?578*prev:0);ctx.fillRect(px-70-61*jet,1026,140+122*jet,5);ctx.restore();
 }else{
  // No year or extra headline: the seven distinct institutional wordmarks replace the year.
  const ym=190-20*lift-137*exit;marks=[i];boxes.push(logo13(i,960,ym,834*sz,(i===3?192:208)*sz,v));
  const h=opt[i].base-plates[i].box[1];facade(960,904,Math.min(2.805,500/h));space=rect[1]-boxes[0][1]-boxes[0][3];
 }
 o.focus={i,year,marks,building:Z.draw[Z.order[i]].source,at:m.at[key],dt,span,boxes,date,rev,rect,space,exit};
 }
 ctx.restore();ctx.globalAlpha=1;ctx.fillStyle=grit;ctx.fillRect(0,0,1920,1080);
 if(exit>0){ctx.globalAlpha=exit;ctx.fillStyle='#07101c';ctx.fillRect(0,0,1920,1080);ctx.globalAlpha=1}
}

const matchField=$('#s18 .bg:nth-child(3) img'),caption=div(S[18],'sport11',D.slogan),word3=all('#s18 .wd')[2];const accent11=$('#s18 .bg:nth-child(3)');
function checkLayout(errors){if(!fonts11.every(f=>f.status==='loaded')||!matchField||!emblem11||!campusPhoto||!im.src.endsWith('R03.jpg'))errors.push('media');for(const node of all('#s13 .tc:not(.next) .c,#s13 .tc:not(.next) .t,.lead11,.also11,.college11,#s14 .line .part,#s08 .entry,#s06 .row b')){if(node.clientWidth&&node.scrollWidth>node.clientWidth+3)errors.push(['overflow',node.textContent,node.scrollWidth,node.clientWidth])}if(Z.draw.y6.source!=='I17'||pic11.length!==8||/本科上线|强基|分以上|—\s*—|人数|暂无数据|第[一二]名/.test(exam.textContent))errors.push('editorial');}
async function animate11(f,o){if(f<142)opening11(f,o);if(f>=676&&f<=877)years11(f,o);if(f>=865&&f<=1005||window.edit13==="B"&&window.dst13>=797)admit11(f,o);S[18].toggleAttribute('data-field',f>=1080&&f<1104);if(f>=1080&&f<1104){const p=`../media/field/f_${String(Math.floor(f)-1079).padStart(3,'0')}.jpg`;if(matchField.getAttribute('src')!==p){matchField.src=p;await matchField.decode()}ov(accent11,'transform','none');ov(word3,'translate','0 -73px');ov(caption,'opacity',E(f,1079,1082)*(1-E(f,1101,1104)));o.field=p;o.quote=caption.textContent;o.textBox=dims(caption);o.motto=dims(word3)}if(f===311)o.photo=[im.src,...dims(im)]; if(f>=866&&f<1003){o.admissionOp=Number(getComputedStyle(S[15]).opacity);o.liveText=Z.line;}if(f>=776&&f<=875)o.spiritOp=Number(getComputedStyle(S[14]).opacity); if(f>=768&&f<=795)o.lizhi=dims(pic11[6].tag); if(f>=1080&&f<1104)o.fieldOpacity=Number(getComputedStyle(accent11).opacity);}

const loading=all('#s05 .wm,#s19 .w,#s06 .image10,#s06 .seal10,#s04 .ph img,#s10 img').map(i=>i.decode());const dims=(e)=>{let r=e.getBoundingClientRect();return [r.x,r.y,r.width,r.height]};let length=1180;
window.elevenReady=(async()=>{await Promise.all([...loading,...resources,...ff.map(f=>f.load())]);await loadFaces12();await document.fonts.ready;const errors=[],checks=[];checkLayout(errors);if(!Z.names.every(n=>n.length>=4))errors.push('bad name');length=holes.getComputedTextLength();if(Math.abs(length-1180)>5)errors.push(['advance',length]);if(!bar||!last||letters.length!==8||places.length!==20)errors.push('structure');for(const [i,d] of cards.entries()){
 for(const a of d.querySelectorAll('.sub,.kicker,.barline,.l,.r,.nm,.q,.minibox .cn,.en,.cap')){if(!a.textContent)continue;let range=document.createRange();range.selectNodeContents(a);let b=range.getBoundingClientRect();checks.push([i+1,a.className,a.textContent,b.left,b.right,getComputedStyle(a).fontFamily]);if(b.left<51||b.right>1869||b.top<60||b.bottom>988||(a.matches('.l')&&b.right>778)||(a.matches('.r')&&b.left<1141))errors.push(checks.at(-1));if(a.matches('.nm,.q,.minibox .cn')){let [x,y,w,h]=dims(a);if(Math.abs(x+w/2-960)>.3||Math.abs(y+h/2-540)>.3)errors.push(['fixed',i])}}}
 const elements=[...all('.line .part,.examrow span,.principles .entry,.row b,.idx .pair')];for(const e of elements){if(e.scrollWidth>e.clientWidth+3&&e.clientWidth)errors.push(['long',e.textContent,e.clientWidth,e.scrollWidth])}if(!ff.every(f=>f.status==='loaded')||all('#s02 img').length||new Set(all('#s10 img').map(i=>i.src)).size!==36||all('img').some(o=>/\/(loc03|I03|I21|W44|I13)\.(jpg|png)/i.test(o.src)))errors.push('assets');return {errors,checks,school:sign.text,faces:[...ff,...fonts11].map(f=>f.family),historyInk:pic11.map((o,i)=>[Z.draw["y"+i].source,o.lines.length]),news:bg11,location:campusPhoto.textContent,admit:Z.years,sport:D.slogan,length,scores:Z.line,logos:Z.logos,head:Z.names,faces12:faceReport,spirit:spirit.map(e=>e.textContent),wall:all('#s10 img').map(i=>i.src.split('/').pop())}})();
window.__seek=async time=>{while(ch.length){const [s,n,v,p]=ch.pop();if(v)s.setProperty(n,v,p);else s.removeProperty(n)}await prev(time);const f=(window.frame17??Math.round(time*30));const state=window.tenInfo={f};
 await animate11(f,state);
 if(f>=164&&f<=187){const count=Math.max(0,Math.min(8,Math.floor((f-165.25)/1.44)+1));letters.forEach((sp,j)=>ov(sp,'opacity',j<count?1:0));ov(cursor,'transform',`translateX(${421+count*135}px)`);ov(cursor,'opacity',E(f,164,166)*(1-E(f,178,181)));ov($('#s03 .full'),'opacity',E(f,164,166));ov($('#s03 .abbr'),'opacity',1-E(f,162,165));}
 if(f>=178&&f<=219){let j=venue(f);state.active=j;for(let i=0;i<4;i++){const a=i===j?1:0;show(caps[i],a);show(pics[i],a);ov(its[i].querySelector('.hi'),'opacity',a);ov(its[i].querySelector('.arr'),'opacity',a);for(const q of ['.cn','.en','.no'])ov(its[i].querySelector(q),'color',a?'#fff':q==='.cn'?'#77756f':'#898781')}
 state.captions=caps.filter(e=>+getComputedStyle(e).opacity>.5).map(e=>e.textContent);if(f<=188){let k=E(f,179,187);show(S[3],1);ov(S[3],'translate',`${-115*k}px 0`);show(S[4],E(f,179,185));for(const [sel,d] of [['.pic',140],['.list',61],['.sec',61]]){const el=$('#s04 '+sel);show(el,k);ov(el,'transform',`translateX(${d*(1-k)}px)`)}}
 }
 if(f>=270&&f<=326){let n=Math.max(0,Math.min(4,Math.floor((f-275)/3.45)));ov(type10,'width',`${n?Math.ceil(n*44.6+3):0}px`);state.query=[n,type10.clientWidth,type10.scrollWidth,type10.textContent]}
 if(f==267||f==1140)state.mark=dims(f===267?$('#s05 .wm'):$('#s19 .w'));
 if(f>=311&&f<=388){state.galaxy=sky(f);const enter=E(f,311,324),leave=E(f,379,388);show(S[7],enter);ov(S[7],'scale',1);if(f<=325){show(S[6],1);ov(S[6],'scale',1+.27*enter);ov(S[6],'translate',`${-197*enter}px 0`)}if(f>=378){show(S[8],leave);ov(S[8],'scale',.86+.14*leave);ov(S[8],'translate',`0 ${18*(1-leave)}px`)}}
 if(f>=442&&f<=456){let t=E(f,442,455);show(S[8],1);show(S[9],t);ov(S[8],'translate',`${-290*t}px 0`);ov(S[9],'translate',`${140*(1-t)}px 0`);ov(S[8],'scale',1-.12*t)}

 if(window.edit13==="B"&&window.dst13>=380&&window.dst13<396)bridge13(window.dst13,state);
 if(f>=1001&&f<=1031){let n=f<1002?0:f<1008?1:2;let letter='三中'.slice(0,n);for(const el of [holes,outline]){el.textContent=letter;el.setAttribute('x',n===1?String(960-length/4):'960')}
 if(n===0 && f>1001){show(S[15],0);show(S[16],1);ov(S[16],'background','#060E1B')}let cx=[360,955,1569][n],a=n===0?E(f,998,1001):n===1?1:.27+.73*E(f,1008,1011);const alpha=a*(1-E(f,1014,1019));bar.setAttribute('transform',`translate(${cx} 531) rotate(${-1.5+3*(1-E(f,1001,1009))})`);bar.setAttribute('fill','#86b7f4');bar.setAttribute('opacity',alpha);bar.setAttribute('height',String(381+34*E(f,999,1005)));bar.setAttribute('y',String(-.5*(381+34*E(f,999,1005))));if(f<=1004){show(S[16],E(f,998,1002));show(fly,1);show(near,1)}ov($('#s16 .ft'),'opacity',E(f,1003,1010)*(1-E(f,1015,1020)));state.type={letter,cx,alpha}}
 return time};
})();
