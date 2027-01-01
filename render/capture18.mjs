// Frame-accurate capture: serves the project root, opens film/index.html in
// system Chrome, seeks the paused timeline frame by frame and writes JPEGs.
//
//   node render/capture.mjs [from] [to] [--out render/frames] [--list 0,30,60] [--force]
//
// Env: CHROME_PATH overrides the browser lookup.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function findChrome() {
  const cands = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  for (const c of cands) if (fs.existsSync(c)) return c;
  throw new Error('Chrome not found. Set CHROME_PATH to the browser executable.');
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2',
  '.woff': 'font/woff', '.ttf': 'font/ttf', '.m4a': 'audio/mp4', '.mp4': 'video/mp4',
};

function serve() {
  return new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      const p = path.normalize(decodeURIComponent(req.url.split('?')[0]));
      if (p==='/favicon.ico') {res.writeHead(204).end();return;}
      if (p.includes("/seq/lotus/") || /\/(i03|loc03|W44|i21|i13)\.(jpg|png)/i.test(p)) { console.error('REJECTED',p);res.writeHead(410).end();return; }
      if (!/^\/(film|media|render\/(marks|plates17)|node_modules)\//.test(p) || p.split('/').some(s=>s.startsWith('.'))) {res.writeHead(403).end();return;}
      const file = path.join(ROOT, p);
      if (!file.startsWith(ROOT)) { res.writeHead(403).end(); return; }
      fs.readFile(file, (err, buf) => {
        if (err) { res.writeHead(404).end('not found'); return; }
        res.writeHead(200, {
          'Content-Type': MIME[path.extname(file).toLowerCase()] || 'application/octet-stream',
          'Cache-Control': 'no-store',
        });
        res.end(buf);
      });
    });
    srv.listen(0, '127.0.0.1', () => resolve(srv));
  });
}

const args = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const outIdx = process.argv.indexOf('--out');
const OUT = path.resolve(ROOT, outIdx > -1 ? process.argv[outIdx + 1] : 'render/frames');
const FORCE = process.argv.includes('--force');
fs.mkdirSync(OUT, { recursive: true });

const srv = await serve();
const port = srv.address().port;
const url = `http://127.0.0.1:${port}/film/index.html`;

const browser = await puppeteer.launch({
  executablePath: findChrome(),
  headless: true,
  args: [
    ...(process.env.DX3_CONTAINER === '1' ? ['--no-sandbox'] : []), '--disable-gpu', '--hide-scrollbars', '--force-color-profile=srgb',
    '--font-render-hinting=none', '--disable-lcd-text', 
    '--autoplay-policy=no-user-gesture-required',
  ],
  defaultViewport: { width: 1920, height: 1080, deviceScaleFactor: 1 },
});
const page = await browser.newPage();
const errors=[];
page.on('pageerror', e=>errors.push(String(e)));
page.on('response', r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
page.on('requestfailed', r=>errors.push(r.url()));
await page.setRequestInterception(true);
page.on('request',req=>{const u=req.url();if(u.startsWith(`http://127.0.0.1:${port}/`)||/^(data:|blob:)/.test(u))req.continue();else req.abort()});
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('[page]', m.type(), m.text()); });
page.on('response', r=>{if(r.status()>=400)console.error('HTTP ERROR',r.status(),r.url())});
page.on('pageerror', (e) => console.log('[pageerror]', e.message));
page.on('requestfailed', (r) => console.log('[reqfail]', r.url(), r.failure()?.errorText));

await page.goto(url, { waitUntil: 'load' });
await page.evaluate(() => window.__ready);
await page.evaluate(v=>{window.dxMotion=v},JSON.parse(fs.readFileSync(path.join(ROOT,'tests/profile.json'),'utf8')));
await page.evaluate(()=>{
 window.sample17=(rows,f)=>{const a=Math.floor(f),p=f-a,b=a+1,r=rows[a],s=rows[b];if(p===0||s===undefined)return r??0;if(r===undefined)return s??0;
 const mid=(v,w)=>v*w<=0?0:2*v*w/(v+w);const change=s-r,tl=mid(r-(rows[a-1]??r),change),tr=mid(change,(rows[b+1]??s)-s);
 return r+p*(tl+p*(3*change-2*tl-tr+p*(tl+tr-2*change)));};
 for(const row of [window.dxMotion.zoom,window.dxMotion.grid])for(let f=.5;f<1165;f++)row[f]=window.sample17(row,f);
});
await page.addScriptTag({path:path.join(ROOT,"render/pulse.js")});
await page.evaluate(v=>{window.dx7=v},JSON.parse(fs.readFileSync(path.join(ROOT,'tests/v7.json'),'utf8')));
await page.addScriptTag({path:path.join(ROOT,'render/v7.js')});
await page.addScriptTag({path:path.join(ROOT,'render/v8.js')});
await page.evaluate(()=>window.dx8ready);
const report8=await page.evaluate(()=>window.dx8report());
fs.writeFileSync(path.join(ROOT,'tests','text8.json'), JSON.stringify(report8,null,1));
if(report8.errors.length) throw Error(JSON.stringify(report8.errors));
await page.addScriptTag({path:path.join(ROOT,'render/v9.js')});
const report9=await page.evaluate(()=>window.dx9ready);
fs.writeFileSync(path.join(ROOT,'tests','text9.json'), JSON.stringify(report9,null,1));
if(report9.errors.length) throw Error(JSON.stringify(report9.errors));
await page.addScriptTag({path:path.join(ROOT,'render/review-c.js')});
const reportC=await page.evaluate(()=>window.reviewReady);
fs.writeFileSync(path.join(ROOT,'tests','review-c.json'),JSON.stringify(reportC,null,2));
if(reportC.errors.length)throw Error(JSON.stringify(reportC.errors));
await page.evaluate(d=>window.dxInput=d,JSON.parse(fs.readFileSync(path.join(ROOT,'tests','input11.json'),'utf8')));
await page.evaluate(d=>window.v12=d,JSON.parse(fs.readFileSync(path.join(ROOT,'tests','input12.json'),'utf8')));
await page.evaluate(()=>{
 const l=window.dxInput.lens;for(let i=796;i<825;i++)l[i+.5]=l[i].map((x,j)=>.5*(x+l[i+1][j]));
 const r=window.v12.ring;for(let i=.5;i<83;i++)r[i]=window.sample17(r,i);
});
await page.addScriptTag({path:path.join(ROOT,'render/opening18.js')});
const check10=await page.evaluate(()=>window.elevenReady);
fs.writeFileSync(path.join(ROOT,'tests','twelve.json'),JSON.stringify(check10,null,2));
if(check10.errors.length)throw Error('11: '+JSON.stringify(check10.errors));
const meta = await page.evaluate(() => window.__film);
console.log('film', meta, '->', url);

await page.evaluate(async ref=>{window.cursor14=ref;const set=await document.fonts.load('700 376px Altitude','AND MORE');await document.fonts.ready;if(!set.length||!document.fonts.check('700 376px Altitude','AND MORE'))throw Error('typeface')},JSON.parse(fs.readFileSync('tests/cursor.json','utf8')));
await page.evaluate((v,mb)=>{window.cues18=v;window.long18=mb},JSON.parse(fs.readFileSync('tests/cues.json','utf8')),process.argv.includes('--long'));
const plan=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const t0=Date.now();let count=0;
for(const i of plan){
 const stem=String(i).padStart(5,'0'),f=path.join(OUT,`f_${stem}.jpg`),log=path.join(OUT,`m${i}.json`);
 if(!FORCE&&fs.existsSync(f)&&fs.existsSync(log)&&fs.statSync(f).size>5000&&(i<16||i>=166||fs.existsSync(`render/panels/f_${stem}.jpg`)))continue;
 const o=await page.evaluate(async i=>{
  const n=i/2,whole=Math.floor(n);window.frame17=n;window.edit13='C';window.dst13=n;await window.__seek(n/30);
  const load=async (img,tag,j)=>{if(!img)throw Error('Missing plate '+tag);const src='../render/plates17/'+tag+'/f_'+String(j).padStart(3,'0')+'.jpg';img._u=src;img.src=src;await img.decode();if(img.naturalWidth!==1920)throw Error(src);};
  let plate=null;
  if(i%2===1){
   if(n<83){const j=n<23?0:n<38?1:n<53?2:3;plate=['front','court','avenue','square'][j];await load(document.querySelectorAll('#s01 .shot img')[j],plate,whole-[0,23,38,53][j]+1);}
   if(n>1001&&n<1052){plate='through';for(const el of document.querySelectorAll('#s16 .far img,#s18 .bg:first-child img')) await load(el,plate,whole-998);}
   if(n>=1080&&n<1103){plate='field';const el=[...document.querySelectorAll('#s18 img')].find(im=>im.src.includes('/field/'));await load(el,plate,whole-1079);}
  }
  const v=window.tenInfo;return {i,n,plate,rot:v.rot,beat:window.dxMotion.zoom[n],shot:v.bgc,card:v.cardNumber,galaxy:v.galaxy?.length,span:v.focus?.span,box:v.focus?.rect,building:v.focus?.i,more:v.more14,shutter:v.shutter,typing:v.type,field:v.field,active:v.active,scale:v.panelScale};
 },i);
 await page.screenshot({path:f,type:'jpeg',quality:(i<166||i>=1979&&i<=2001)?97:95,clip:{x:0,y:0,width:1920,height:1080}});
 if(i<166){
 if(i===0){const html=await page.evaluate(()=>document.querySelector('#s01 .emwrap').outerHTML);fs.writeFileSync('tests/opening.svg.txt',html)}
 if(i>=16){await page.evaluate(()=>{document.querySelector('#s01 .emwrap').style.visibility='hidden'});await page.screenshot({path:`render/panels/f_${stem}.jpg`,type:'jpeg',quality:98,clip:{x:0,y:0,width:1920,height:1080}});await page.evaluate(()=>{document.querySelector('#s01 .emwrap').style.visibility=''})}
 }
 fs.writeFileSync(log,JSON.stringify(o));count++;if(count%100===0)console.log(i,count,((Date.now()-t0)/1000).toFixed(2));
}
console.log('done',count,'frames',((Date.now()-t0)/1000).toFixed(2));await browser.close();srv.close();if(errors.length)throw Error(errors.slice(0,8).join('\n'));
