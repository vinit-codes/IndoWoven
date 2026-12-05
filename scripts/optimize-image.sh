#!/usr/bin/env bash
# Encode a single image for the site with its aspect ratio and orientation intact.
set -euo pipefail

if [[ $# -lt 3 || $# -gt 4 ]]; then
  echo "Usage: $0 SOURCE OUTPUT.webp MAX_EDGE [QUALITY]" >&2
  exit 2
fi

source=$1
output=$2
max_edge=$3
quality=${4:-94}
if [[ ! -f "$source" || "$output" != *.webp || -e "$output" ||
      ! "$max_edge" =~ ^[1-9][0-9]*$ || ! "$quality" =~ ^([1-9][0-9]?|100)$ ]]; then
  echo "Use an existing source, a new .webp output, a positive max edge and quality 1–100." >&2
  exit 2
fi

command -v magick >/dev/null || { echo "Install ImageMagick with WebP support." >&2; exit 1; }
mkdir -p "$(dirname "$output")"
scratch=$(mktemp "${output}.XXXXXX")
trap 'rm -f "$scratch"' EXIT

# Match browser orientation and color before removing EXIF and other metadata.
profiles=$(magick identify -quiet -format '%[profiles]' "${source}[0]")
color_args=(-colorspace sRGB)
if [[ ",$profiles," == *,icc,* ]]; then
  color_profile=${SRGB_ICC_PROFILE:-/System/Library/ColorSync/Profiles/sRGB Profile.icc}
  if [[ ! -f "$color_profile" ]]; then
    echo "Set SRGB_ICC_PROFILE to an sRGB ICC profile for color-managed input." >&2
    exit 2
  fi
  color_args=(-profile "$color_profile")
fi

magick "${source}[0]" -auto-orient "${color_args[@]}" -filter Lanczos \
  -resize "${max_edge}x${max_edge}>" -strip \
  -define webp:method=6 -define webp:use-sharp-yuv=1 -quality "$quality" "webp:$scratch"
magick identify -quiet -format '%m %wx%h %b\n' "$scratch"
chmod 644 "$scratch"
ln "$scratch" "$output"
