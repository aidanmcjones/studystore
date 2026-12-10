#!/usr/bin/env bash
# Render scene.html and encode assets/video/binder-hero{,-720}.webm and binder-hero-poster.webp.
# Needs ffmpeg (libvpx-vp9), cwebp, node, playwright-core and a Chromium headless shell:
#   PLAYWRIGHT_CORE=.../node_modules/playwright-core CHROME=.../chrome-headless-shell tools/binder_hero_video/build.sh
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
root="$(cd "$here/../.." && pwd)"
work="${WORK:-$(mktemp -d)}"
out="$root/assets/video"
node "$here/render.mjs" "$work/frames" 1920 0 287
vp9() { # $1 = output, $2 = scale, $3 = bitrate
  local args=(-y -framerate 24 -i "$work/frames/f%04d.png" -vf "scale=$2:flags=lanczos,format=yuv420p"
    -c:v libvpx-vp9 -b:v "$3" -maxrate "$3" -bufsize "$3" -row-mt 1 -tile-columns 2 -g 288 -auto-alt-ref 1 -lag-in-frames 25 -an)
  ffmpeg -loglevel error "${args[@]}" -pass 1 -passlogfile "$work/p$2" -deadline good -cpu-used 4 -f webm /dev/null
  ffmpeg -loglevel error "${args[@]}" -pass 2 -passlogfile "$work/p$2" -deadline good -cpu-used 1 "$1"
}
vp9 "$out/binder-hero.webm" 1920:1080 620k
vp9 "$out/binder-hero-720.webm" 1280:720 230k
# Poster = frame 0, so nothing jumps when the video starts.
cwebp -quiet -q 78 "$work/frames/f0000.png" -o "$out/binder-hero-poster.webp"
ls -la "$out"
