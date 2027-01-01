(() => {
'use strict';
const track=window.dxMotion, seek=window.__seek, stage=document.querySelector('#stage');
if(track?.zoom?.length!==1165) throw Error('missing measured curve');
const clamp=x=>Math.max(0,Math.min(x,1)), ease=x=>(x=clamp(x),x*x*(3-2*x)), ramp=(f,a,b)=>ease((f-a)/(b-a));
const add=(par,tag,attrs)=>{const e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);par.appendChild(e);return e;};
const scenes=[...stage.querySelectorAll('.scene')], previous=document.getElementById('s11'), next=document.getElementById('s12');
const grid=previous.querySelector('svg'), dots=grid.querySelector('.dots'), rays=grid.querySelector('.rays'), hud=previous.querySelector('.hud');
const v=next.querySelector('svg'), src=v.querySelector('g'), cx=906,cy=167;
const pts=[...dots.querySelectorAll('circle')].map(e=>({e,r:Math.hypot(+e.getAttribute('cx')-960,+e.getAttribute('cy')-540)}));
for(const el of grid.querySelectorAll('.big'))el.style.display='none';next.querySelector('.gdot').style.display='none';
const blue=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()||'#0A4096';
// Keep the iris in stage coordinates from the last chain of dots to the first ink stroke.
const layer=add(stage,'svg',{viewBox:'0 0 1920 1080',width:1920,height:1080});
layer.style.cssText='display:none;pointer-events:none;position:absolute;inset:0;overflow:hidden;z-index:90';
const gradient=add(add(layer,'defs',{}),'radialGradient',{id:'dx4-iris',cx:'50%',cy:'50%',r:'50%'});
add(gradient,'stop',{offset:'0%','stop-color':blue});add(gradient,'stop',{offset:'76%','stop-color':'#164F9E'});add(gradient,'stop',{offset:'100%','stop-color':'#245DAA'});
const iris=add(layer,'circle',{cx:960,cy:540,r:0,fill:'url(#dx4-iris)'});
const samples=[[584,0],[589,5.6],[592,12.6],[595,19.5],[599,15],[604,12],[607,18],[611,22],[613,26],[615,39],[617,57],[618,65],[619,81],[620,109],[621,148],[622,238],[623,390],[624,626],[625,841],[626,758],[627,535],[628,326],[629,178],[630,83],[631,34],[632,13],[633,5.2],[634,2.1],[635,1.4],[636,0]];
function rad(f){for(let j=1;j<samples.length;j++){let [a,b]=samples[j-1],[c,d]=samples[j];if(f<=c)return b+(d-b)*clamp((f-a)/(c-a));}return 0;}
function dotWave(f){
 const energy=track.grid[Math.max(554,Math.min(f,612))];
 const vals=pts.map(o=>{const phase=((f-560-5.8*o.r/1000)%15+15)%15;return 5.4+4.8*Math.exp(-.5*((phase-4.1)/2.07)**2);});
 const norm=(5.4+2.75*energy)/Math.sqrt(vals.reduce((a,x)=>a+x*x,0)/vals.length);
 pts.forEach(({e},j)=>{e.setAttribute('r',(vals[j]*norm*(1-.33*ramp(f,612,622))).toFixed(3));e.setAttribute('fill-opacity',(.80+.2*energy).toFixed(3));});
 dots.style.opacity=(ramp(f,554,562)*(1-ramp(f,613,625))).toFixed(5);
 rays.style.opacity=(1-ramp(f,617,625)).toFixed(4);hud.style.opacity=(ramp(f,555,564)*(1-ramp(f,615,625))).toFixed(4);
 grid.style.transformOrigin='960px 540px';grid.style.scale=(1+.012*energy+.034*ramp(f,596,607)+.32*ramp(f,612,625)).toFixed(6);
}
const raw=[...src.querySelectorAll('path')].flatMap(p=>p.getAttribute('d').split(/(?=M)/)).map(d=>d.trim()).filter(Boolean), paths=[];
for(const d of raw){
 if(/^M32 298H1780/.test(d)){paths.push('M906 298H32','M906 298H1780');continue;}
 if(/^M906(?:\.0)? 86(?:\.0)?V243/.test(d))continue;
 paths.push(d);
}
paths.push('M906 167V86','M906 167V243');
src.style.display='none';
const ink=add(v,'g',{fill:'none',stroke:'#141416','stroke-width':2.8,'stroke-linecap':'round','stroke-linejoin':'round'});
const nodes=paths.map(d=>{
 const p=add(ink,'path',{d});const L=p.getTotalLength(), b=p.getBBox(), start=p.getPointAtLength(0), tip=p.getPointAtLength(L);
 const lo=b.x,hi=b.x+b.width, my=b.y+b.height/2, near=lo<=cx&&cx<=hi?0:Math.min(Math.abs(lo-cx),Math.abs(hi-cx));
 const far=Math.max(Math.abs(lo-cx),Math.abs(hi-cx));const reverse=Math.abs(start.x-cx)-Math.abs(tip.x-cx)>.12;
 const pane=b.width<=35&&b.height<=29;
 let t0=627.2+near/796*27.6, t1=t0+Math.min(14,6+L/62);
 if(pane){t0+=4.5+my/320*4.4;t1=t0+7.8;}
 else if(far<65){t0+=.6+my/100;t1=t0+9.1;}
 if(b.width>735&&b.height<4){t0=628.4;t1=663.8;}
 else if(b.width>270&&b.height<70){t0=627.2+near/796*24;t1=t0+12.6;}
 if(b.height>165&&near>480){t0=645;t1=663.9;}
 if(pane&&near>580)t1+=1.2;
 if(near===0&&b.height>195&&b.width>70){t0=626.65;t1=636.45;}
 const axis=d.startsWith('M906 167'); if(axis){t0=627;t1=632.2;}
 t1=Math.min(669.9,t1); p.setAttribute('stroke-dasharray',`${L+.4} ${L+1.8}`);
 return {p,L,t0,t1,reverse,axis};
});
if(nodes.length<150 || pts.length<70)throw Error('missing building/dots');
window.__seek=async time=>{
 await seek(time);
 const f=(window.frame17??Math.round(time*30)), gain=track.zoom[f]||0;
 for(const n of scenes){const active=time>=n._t0-.1 &&time<n._t1+.1;const use=active && !['s11','s12','s10','s16','s18','s19','s02'].includes(n.id);n.style.scale=use?(1+gain).toFixed(6):'1';}
 if(f>=551&&f<=631)dotWave(f);
 layer.style.display=f>=584&&f<636?'block':'none';
 if(f>=584&&f<636){iris.setAttribute('r',rad(f));iris.style.opacity=(1-ramp(f,632,636)).toFixed(4);}
 if(f>=625&&f<=682){
  ink.setAttribute('transform',`translate(${cx} ${cy}) scale(${1+gain}) translate(${-cx} ${-cy})`);
  const shade=ramp(f,631,640), color=[10+10*shade,64-44*shade,150-128*shade].map(Math.round);
  ink.setAttribute('stroke',`rgb(${color.join(',')})`);
  for(const {p,L,t0,t1,reverse,axis} of nodes){
   let u=clamp((f-t0)/(t1-t0));const a=axis?ease(u):.46*u+.54*ease(u);
   p.style.visibility=u>0?'visible':'hidden';p.setAttribute('stroke-dashoffset',((reverse?-1:1)*(L+.44)*(1-a)).toFixed(4));
   if(axis)p.setAttribute('stroke-width',(2.8+1.35*(1-shade)).toFixed(3));
  }
 }
 return time;
};
})();
