#!/bin/bash
# wmtest.sh <marked.mp4> <outdir>: the re-encodes a platform (or a re-uploader) might put a film through, each read back
# with tools/wm.py detect
set -e
src=$1; out=$2; mkdir -p "$out"
enc() { name=$1; shift; [ -f "$out/$name.mp4" ] || ffmpeg -y -loglevel error -i "$src" "$@" -an "$out/$name.mp4"; }
enc a1_1080_h264_2M   -c:v libx264 -preset medium -b:v 2M -maxrate 2.5M -bufsize 4M -pix_fmt yuv420p
enc a2_720_crf28      -vf scale=720:1280 -c:v libx264 -preset medium -crf 28 -pix_fmt yuv420p
enc a3_1080_h265_1M2  -c:v libx265 -preset medium -b:v 1.2M -x265-params log-level=error -pix_fmt yuv420p
enc a4_540_crf30      -vf scale=540:960 -c:v libx264 -preset fast -crf 30 -pix_fmt yuv420p
[ -f "$out/a5_720_twice.mp4" ] || ffmpeg -y -loglevel error -i "$out/a2_720_crf28.mp4" -c:v libx264 -preset fast -crf 28 -pix_fmt yuv420p "$out/a5_720_twice.mp4"
for f in "$src" "$out"/a*.mp4; do
  printf '%-28s %6s kbps  ' "$(basename "$f")" "$(ffprobe -v error -select_streams v:0 -show_entries format=bit_rate -of csv=p=0 "$f" | awk '{printf "%d", $1/1000}')"
  python3 "$(dirname "$0")/wm.py" detect "$f" ${CELL:+--cell=$CELL}
done
