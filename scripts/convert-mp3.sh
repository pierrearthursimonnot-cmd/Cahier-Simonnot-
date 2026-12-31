#!/usr/bin/env bash
# Conversion batch des fichiers M4A en MP3 mono 64 kbps, cible -16 LUFS.
# Les fichiers existants ne sont jamais écrasés.

set -euo pipefail

usage() {
  cat <<'EOF'
Usage : ./convert-mp3.sh DOSSIER_M4A [DOSSIER_MP3]

Convertit récursivement les fichiers .m4a en .mp3 :
- mono, 64 kbps, 44,1 kHz ;
- normalisation loudnorm avec cible I=-16 LUFS, TP=-1,5 dBTP, LRA=11 ;
- arborescence relative conservée ;
- fichiers MP3 existants ignorés, jamais écrasés.

Le dossier de sortie vaut ./mp3 par défaut.
FFmpeg doit être installé. La variable FFMPEG permet d'indiquer son chemin.

Exemples :
  ./convert-mp3.sh "/chemin/vers/m4a" "/chemin/vers/mp3"
  FFMPEG=/opt/homebrew/bin/ffmpeg ./convert-mp3.sh ./audio
EOF
}

if [[ ${1:-} == "--help" || ${1:-} == "-h" ]]; then
  usage
  exit 0
fi

if [[ $# -lt 1 || $# -gt 2 ]]; then
  usage >&2
  exit 2
fi

if [[ ! -d $1 ]]; then
  printf 'Erreur : dossier source introuvable : %s\n' "$1" >&2
  exit 1
fi

ffmpeg_bin=${FFMPEG:-ffmpeg}
if ! command -v "$ffmpeg_bin" >/dev/null 2>&1; then
  printf 'Erreur : FFmpeg est introuvable. Installez-le ou définissez FFMPEG.\n' >&2
  exit 1
fi

input_dir=$(cd "$1" && pwd -P)
output_arg=${2:-./mp3}
mkdir -p "$output_arg"
output_dir=$(cd "$output_arg" && pwd -P)

converted=0
skipped=0

while IFS= read -r -d '' source; do
  if [[ $input_dir == "/" ]]; then
    relative=${source#/}
  else
    relative=${source#"$input_dir"/}
  fi
  relative_without_extension=${relative%.*}
  output="$output_dir/$relative_without_extension.mp3"

  if [[ -e $output ]]; then
    printf 'Ignoré, existe déjà : %s\n' "$output"
    skipped=$((skipped + 1))
    continue
  fi

  mkdir -p "$(dirname "$output")"
  printf 'Conversion : %s\n' "$relative"
  if ! "$ffmpeg_bin" \
    -nostdin \
    -hide_banner \
    -loglevel error \
    -n \
    -i "$source" \
    -map 0:a:0 \
    -vn \
    -ac 1 \
    -af 'loudnorm=I=-16:TP=-1.5:LRA=11' \
    -c:a libmp3lame \
    -b:a 64k \
    -ar 44100 \
    -map_metadata 0 \
    -id3v2_version 3 \
    "$output"; then
    # Le fichier final n'existait pas avant cette commande.
    rm -f "$output"
    printf 'Erreur pendant la conversion : %s\n' "$source" >&2
    exit 1
  fi
  converted=$((converted + 1))
done < <(find "$input_dir" -type f -iname '*.m4a' -print0)

printf 'Terminé : %d converti(s), %d ignoré(s). Sortie : %s\n' "$converted" "$skipped" "$output_dir"
