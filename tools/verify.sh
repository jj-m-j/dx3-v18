#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p build
for suffix in 30 60 60-motion;do rate=${suffix%%-*};python3 tests/qa${rate}.py "${1:-dist}/dx3-v18-1080p${suffix}.mp4" --spec tests/spec${rate}.json --sheet "build/check-${suffix}.jpg" | tee "build/check-${suffix}.log";if grep -q FAIL "build/check-${suffix}.log";then exit 1;fi;done
