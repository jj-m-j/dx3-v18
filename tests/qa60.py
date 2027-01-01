#!/usr/bin/env python3
"""成片验收。结构是锁死的，所以这里做的是硬性回归。

  python qa.py <成片.mp4> [--frames render/frames] [--sheet qa_sheet.jpg] [--spec assets/reference/spec.json]
"""
import argparse
import json
import os
import shutil
import subprocess
import sys

import numpy as np
from PIL import Image, ImageDraw

FPS = 60
FRAMES = 2330
DUR = 38.833333


def ffprobe(path, stream, entries):
    r = subprocess.run(['ffprobe', '-v', 'error', '-count_frames', '-select_streams', stream,
                        '-show_entries', 'stream=' + entries, '-of', 'json', path],
                       capture_output=True, text=True)
    return json.loads(r.stdout or '{}').get('streams', [{}])[0]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('video')
    ap.add_argument('--frames', default='')
    ap.add_argument('--sheet', default='')
    ap.add_argument('--spec', default='')
    a = ap.parse_args()
    bad = []

    def check(ok, msg):
        print(('  OK  ' if ok else '  FAIL') + '  ' + msg)
        if not ok:
            bad.append(msg)

    v = ffprobe(a.video, 'v:0', 'width,height,r_frame_rate,nb_read_frames,duration,pix_fmt,color_space,color_range,profile')
    print('== 容器与码流')
    check(v.get('width') == 1920 and v.get('height') == 1080, '1920x1080 (got %sx%s)' % (v.get('width'), v.get('height')))
    check(v.get('r_frame_rate') == '60/1', '60fps (got %s)' % v.get('r_frame_rate'))
    check(int(v.get('nb_read_frames', 0)) == FRAMES, '%d frames (got %s)' % (FRAMES, v.get('nb_read_frames')))
    check(abs(float(v.get('duration', 0)) - DUR) < 0.02, 'duration %.3fs (got %s)' % (DUR, v.get('duration')))
    check(v.get('pix_fmt') == 'yuv420p', 'yuv420p (got %s)' % v.get('pix_fmt'))
    check(v.get('color_space') == 'bt709' and v.get('color_range') == 'tv', 'bt709/tv (got %s/%s)' % (v.get('color_space'), v.get('color_range')))
    au = ffprobe(a.video, 'a:0', 'codec_name,sample_rate,channels,duration')
    check(au.get('codec_name') == 'aac', 'audio aac (got %s)' % au.get('codec_name'))
    if au.get('duration'):
        check(abs(float(au['duration']) - DUR) < 1 / FPS, 'audio/video 时长差 < 1 帧 (%.3f vs %.3f)' % (float(au['duration']), DUR))

    tmp = '.qa_tmp'
    shutil.rmtree(tmp, ignore_errors=True)
    os.makedirs(tmp)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a.video, '-vf', 'scale=480:270',
                    '-fps_mode', 'passthrough', os.path.join(tmp, 's_%04d.jpg')], check=True)
    fs = sorted(os.listdir(tmp))
    print('== 画面')
    check(len(fs) == FRAMES, '抽帧数 %d' % len(fs))

    prev = None
    dup, luma = [], []
    for i, f in enumerate(fs):
        im = np.asarray(Image.open(os.path.join(tmp, f)).convert('L'), dtype=np.float32)
        luma.append(float(im.mean()))
        if prev is not None and float(np.abs(im - prev).mean()) < 0.12:
            dup.append(i)
        prev = im

    # 硬性回归只针对「视频序列」驱动的区间——那里出现重复帧就是卡顿。
    # 其余区间的静止停留是设计内的（例如闪卡每张停 3–4 帧、数据卡停留），只做提示。
    seq_ranges, holds = [], []
    if a.spec and os.path.exists(a.spec):
        sp = json.load(open(a.spec, encoding='utf-8'))
        seq_ranges = sp.get('sequenceRanges', [])
    dupset = set(dup)
    bad = []
    for lo, hi in seq_ranges:
        bad += [d for d in range(lo, hi + 1) if d in dupset]
    check(not bad, '视频序列区间无重复帧（%d 个）' % len(bad))
    if bad[:10]:
        print('       重复帧:', bad[:10])

    runs, cur = [], []
    for d in dup:
        if cur and d == cur[-1] + 1:
            cur.append(d)
        else:
            if len(cur) >= 8:
                runs.append((cur[0], len(cur)))
            cur = [d]
    if len(cur) >= 8:
        runs.append((cur[0], len(cur)))
    print('       静止停留 ≥8 帧（设计内，人工确认即可）:',
          ', '.join('#%d×%d' % r for r in runs) if runs else '无')

    jumps = [i for i in range(1, len(luma)) if abs(luma[i] - luma[i - 1]) > 25]
    print('       亮度跳变 >25 的帧:', jumps[:20] if jumps else '无')
    check(not (luma[0] < 2 or luma[-1] < 2), '首尾帧非全黑')

    if a.sheet:
        ims = [Image.open(os.path.join(tmp, f)) for f in fs]
        picks = list(range(0, len(ims), 80))
        cols = 6
        rows = (len(picks) + cols - 1) // cols
        sheet = Image.new('RGB', (cols * 484, rows * 300), (20, 20, 22))
        d = ImageDraw.Draw(sheet)
        for k, i in enumerate(picks):
            x, y = (k % cols) * 484, (k // cols) * 300
            sheet.paste(ims[i], (x, y))
            d.text((x + 4, y + 274), '#%d  t=%.2fs' % (i, i / FPS), fill=(230, 230, 230))
        sheet.save(a.sheet, quality=88)
        print('       联系表 ->', a.sheet)

    shutil.rmtree(tmp, ignore_errors=True)
    print('\n结果:', '全部通过' if not bad else '%d 项未通过' % len(bad))
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
