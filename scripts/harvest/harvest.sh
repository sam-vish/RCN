#!/bin/zsh
# usage: harvest.sh ID N  -> samples N frames evenly between 8% and 92% of duration
Y=${YTDLP:-yt-dlp}; id=$1; n=$2; out=${HARVEST:-harvest}/$id; mkdir -p $out
info=$($Y --js-runtimes node -f "137/248/bv*[height<=1080][protocol^=http]" --print "%(duration)s" -g "https://www.youtube.com/watch?v=$id" 2>/dev/null)
dur=$(echo "$info" | head -1); url=$(echo "$info" | tail -1)
[[ -z $url || $url != http* ]] && { echo "FAIL $id"; exit 1; }
for i in $(seq 0 $((n-1))); do
  t=$(( dur*8/100 + (dur*84/100)*i/(n-1) ))
  ffmpeg -nostdin -loglevel error -ss $t -i "$url" -frames:v 1 -q:v 2 -y $out/$(printf %05d $t).jpg &
  (( i % 4 == 3 )) && wait
done; wait
echo "OK $id $(ls $out | wc -l)"
