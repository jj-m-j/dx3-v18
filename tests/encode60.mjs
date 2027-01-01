#!/usr/bin/env node
// 编码成片。参数写死——不要加 -shortest（会把片长截到音轨长度而掉帧）。
//   node scripts/encode.mjs [frames目录=render/frames] [音轨=_ref/audio.m4a] [输出=out/promo.mp4]
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const frames = process.argv[2] || 'render/frames';
const audio = process.argv[3] || '_ref/audio.m4a';
const out = process.argv[4] || 'out/promo.mp4';

if (!fs.existsSync(frames)) { console.error('frames dir missing:', frames); process.exit(1); }
const n = fs.readdirSync(frames).filter((f) => /^f_\d{5}\.jpg$/.test(f)).length;
if (n !== 2330) { console.error('no frames in', frames); process.exit(1); }
fs.mkdirSync(path.dirname(out), { recursive: true });

const args = [
  '-y', '-framerate', '60',
  '-i', path.join(frames, 'f_%05d.jpg'),
  '-i', audio,
  '-map', '0:v', '-map', '1:a',
  // JPEG 是 full-range bt601，必须转成 bt709 limited，否则成片颜色偏
  '-vf', 'scale=in_color_matrix=bt601:in_range=full:out_color_matrix=bt709:out_range=tv,format=yuv420p',
  '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-profile:v', 'high', '-r', '60', '-level:v', '4.2', '-threads:v', '3',
  '-color_range', 'tv', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
  '-c:a', 'aac', '-b:a', '256k',
  '-movflags', '+faststart',
  out,
];
console.log('frames:', n, '->', out);
const r = spawnSync('ffmpeg', args, { stdio: 'inherit' });
if (r.status !== 0) process.exit(r.status ?? 1);
console.log('encoded', out);
