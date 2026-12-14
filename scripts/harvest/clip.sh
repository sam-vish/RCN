#!/bin/zsh
# clip.sh ID START DUR NAME  -> footage/NAME.mp4 (native 1080p from the DASH stream, near-lossless re-encode)
Y=${YTDLP:-yt-dlp}
url=$($Y --js-runtimes node -f "137/bv*[height<=1080][protocol^=http][vcodec^=avc1]" -g "https://www.youtube.com/watch?v=$1" 2>/dev/null | tail -1)
ffmpeg -nostdin -loglevel error -ss $2 -i "$url" -t $3 -c:v libx264 -crf 10 -preset veryfast -an -y footage/$4.mp4 && echo "OK $4"
