(() => {
 'use strict';
 const prev=window.__seek,S=window.dx7,$=s=>document.querySelector(s),ns='http://www.w3.org/2000/svg';
 const add=(e,k,props)=>{const a=document.createElementNS(ns,k);for(const n in props)a.setAttribute(n,props[n]);e.appendChild(a);return a};
 const clamp=a=>Math.min(1,Math.max(0,a)),smooth=a=>(a=clamp(a),a*a*(3-2*a)),step=(f,l,h)=>smooth((f-l)/(h-l));
 const s3=$('#s03 .emblem-wm'),s5=$('#s05 .emwrap svg'),scene=$('#s07'),cv=scene.querySelector('canvas'),c=cv.getContext('2d');
 const css=document.createElement('style');css.textContent=`
 #s05{background:radial-gradient(ellipse at 50% 46%,#14488B 0%,#0B3672 60%,#092D61 100%)!important}#s05 .halo{display:none!important}#s05 .ringA{border-color:rgba(251,251,255,.28)!important}#s05 .emwrap{filter:drop-shadow(0 10px 24px rgba(2,15,37,.2))!important}
 #s07{background:#101117!important}#s07 canvas{opacity:1!important;z-index:0}
 #s07>svg,#s07 .tl,#s07 .node .d,#s07 .node .foc,#s07 .node .bx span,#s07 .hub .en,#s07 .hub .pt{display:none!important}
 #s07 .lay{z-index:2;transform:none!important;opacity:1!important}
 #s07 .lay .node{position:absolute;top:0!important;left:0!important;width:max-content;height:auto;opacity:var(--opacity,0)!important;transform:translate3d(var(--x),var(--y),0) translate(-50%,-50%)!important;transform-origin:center!important}
 #s07 .lay .node .bx{position:static!important;display:block;padding:0!important;border:none!important;background:none!important;white-space:nowrap;line-height:1;text-align:center}
 #s07 .lay .node .bx b{font:500 var(--size)/1.24 'Noto Sans SC',sans-serif;letter-spacing:.045em;padding-left:.045em;color:var(--ink7);white-space:nowrap;text-shadow:0 1px 3px #101117,0 0 7px #101117}
 #s07 .hub{position:absolute;left:960px!important;top:540px!important;margin:0 0 0 -320px!important;width:640px!important;text-align:center;z-index:3;opacity:var(--opacity,0)!important;transform:translateY(-50%)!important}
 #s07 .hub .cn{font:700 46px/1.26 'Noto Sans SC',sans-serif!important;letter-spacing:.075em!important;color:#FFD176!important;padding-left:.075em!important;margin:0!important;text-shadow:0 1px 3px #101117,0 0 7px #101117!important}`;
 document.head.appendChild(css);
 function placeSeal(e,withStrokes){
  e.replaceChildren();e.setAttribute('viewBox','0 0 768 768');e.setAttribute('preserveAspectRatio','xMidYMid meet');
  if(withStrokes)add(e,'circle',{cx:384,cy:384,r:383.4,fill:'#fff'});
  const fill=add(e,'g',{}),traces=[];
  for(const {d,c:color} of S.colors){add(fill,'path',{d,fill:color,'fill-rule':'evenodd'});
   if(withStrokes){const pieces=d.split(/(?=M)/).filter(a=>a.trim());if(!d.includes('M')||/[zZ]\s*m/.test(d)) pieces.splice(0,pieces.length,d);
    for(const [i,piece] of pieces.entries()){const red=color.toUpperCase()==='#FB123D';let path=add(e,'path',{d:piece,fill:'none',stroke:color,'stroke-width':red?3.5:2.35,'stroke-linejoin':'round','stroke-linecap':'round',pathLength:1,'stroke-dasharray':'1 1','stroke-dashoffset':1});traces.push({path,at:red?224+2*i:220+Math.min(i,5)*1.3+Math.max(0,i-5)*7.4/Math.max(1,pieces.length-5),dur:red?14:i<6?13:9});}
   }
  }return {fill,traces};
 }
 placeSeal(s3,false);const badge=placeSeal(s5,true);
 const cards=[...scene.querySelectorAll('.node')],hub=scene.querySelector('.hub');
 if(cards.length!==20)throw Error('Incorrect name count');
 const fonts=['#FAFAFD','#F1F1F6','#E3E4ED'];cards.forEach((v,i)=>{const n=S.places[i];if(v.querySelector('b').textContent!==n.name)throw Error('Mismatched place '+i);v.style.setProperty('--ink7',fonts[n.tone]);v.style.setProperty('--size',n.fs+'px')});
 function bg(f){c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.globalAlpha=1;c.fillStyle='#101117';c.fillRect(0,0,1920,1080);
 const q=S.points[f]||[],intro=step(f,319,326),exit=1-step(f,381,384);
 // Four nearly neutral values preserve the density of the moving pinpoints without the decorative V6 effects.
 const colors=['#edf0ff','#fbf9ff','#ebedf7','#e4e6f4'];c.globalCompositeOperation='lighter';
 const near=.40*step(f,319,327)+.60*step(f,324,351);
 const haze=c.createRadialGradient(960,535,0,960,535,760);haze.addColorStop(0,`rgba(30,22,39,${near*.59})`);haze.addColorStop(.58,`rgba(19,15,28,${near*.26})`);haze.addColorStop(1,'rgba(0,0,0,0)');c.save();c.translate(0,267.5);c.scale(1,.5);c.fillStyle=haze;c.fillRect(0,-550,1920,2160);c.restore();
 for(let j=0;j<q.length;j+=4){const x=(q[j]/4+.5)*1.875,y=(q[j+1]/4+.5)*1.875,bright=q[j+2]/255,sz=q[j+3]*.192;
   c.globalAlpha=bright*intro*exit*.96;c.fillStyle=colors[(q[j]+q[j+1])&3];c.beginPath();c.arc(x,y,sz,0,2*Math.PI);c.fill();}
 c.restore();}
 function sky(f){bg(f);const u=clamp((f-329)/52), prog=(1-(1-u)**1.28), phi=-.138*(1-u)**1.55,cs=Math.cos(phi),sn=Math.sin(phi);hub.style.setProperty('--opacity',step(f,329,335).toFixed(4));
 for(let i=0;i<20;i++){
  const t=S.places[i], e=cards[i],age=step(f,t.born,t.born+5),dep=t.depth;
  let dx=(t.x-960)*(1-.225*dep*(1-prog)),dy=(t.y-540)*(1-.135*dep*(1-prog));
  const x=960+dx*cs-dy*sn*1.35+(1-prog)*28,y=540+dx*sn*.49+dy*cs-(1-prog)*20;
  e.style.setProperty('--x',x.toFixed(3)+'px');e.style.setProperty('--y',y.toFixed(3)+'px');e.style.setProperty('--opacity',age.toFixed(4));
 }}
 window.__seek=async time=>{await prev(time);const f=(window.frame17??Math.round(time*30));
  if(f>=216&&f<=278){const a=step(f,240,249);badge.fill.setAttribute('opacity',a.toFixed(5));for(const {path,at,dur} of badge.traces){let t=clamp((f-at)/dur);path.setAttribute('stroke-dashoffset',((1-t)**2).toFixed(5));path.setAttribute('opacity',t>0?(1-a).toFixed(5):0)}}
  if(f>=313&&f<=384){scene.getBoundingClientRect()}
  return time};
})();
