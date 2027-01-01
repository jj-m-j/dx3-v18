#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mode=${1:-smoke};case $mode in smoke|all) ;; *) exit 2;; esac
mkdir -p build render/{panels,heavy,final60,final30,finalMB} tests/mb60
python3 tools/backgrounds.py
python3 - <<'PY'
import json,pathlib
for name,plan in [('all',list(range(2330))),('smoke',[0,45,77,165,167,381,718,1048,1386,1787,1953,1985,2003,2061,2165,2329])]:pathlib.Path('build/'+name+'.json').write_text(json.dumps(plan))
PY
if [[ $mode == smoke ]];then node render/capture18.mjs build/smoke.json --out build/smoke;exit;fi
node render/capture18.mjs build/all.json --out render/final60
node render/capture18.mjs tests/long.json --out render/heavy --long
python3 - <<'PY'
from pathlib import Path as P
import json
for i in range(1165):
 src=P('render/final60')/f'f_{2*i:05d}.jpg';dst=P('render/final30')/f'f_{i:05d}.jpg';assert src.is_file()
 if not dst.exists():dst.symlink_to('../final60/'+src.name)
 assert dst.resolve()==src.resolve()
P('tests/caret.json').write_text(json.dumps([[i,*json.load(open(f'render/final60/m{i}.json'))['more']['dots'][-1][:4]] for i in range(1979,2002)]));P('tests/linked.ready').touch()
PY
g++ -std=c++17 -O3 -ffast-math -fPIC -shared render/exposure18.cpp -o render/motion.so
python3 tests/expose.py
for rate in 30 60;do node tests/encode${rate}.mjs render/final${rate} assets/synced.wav build/dx3-v18-1080p${rate}.mp4;done
node tests/encode60.mjs render/finalMB assets/synced.wav build/dx3-v18-1080p60-motion.mp4
bash tools/verify.sh build
