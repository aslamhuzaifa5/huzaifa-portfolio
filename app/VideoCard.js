"use client";
import { useEffect, useRef, useState } from "react";

function youtubeId(url = "") {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/|live\/))([\w-]{6,})/);
  return m ? m[1] : null;
}

export default function VideoCard({ video }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const id = youtubeId(video.url);

  useEffect(() => {
    if (!id || !ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => setPlaying(e.isIntersecting),
      { threshold: 0.35 }
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, [id]);

  return (
    <a ref={ref} className="video-card" href={video.url} target="_blank" rel="noreferrer">
      <div className="thumb" style={video.thumbnailUrl ? { backgroundImage: `url(${video.thumbnailUrl})` } : undefined}>
        {id && playing ? (
          <iframe
            className="thumb-video"
            src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&playsinline=1&rel=0`}
            title={video.title}
            allow="autoplay; encrypted-media"
            loading="lazy"
          />
        ) : (
          <span className="play">▶</span>
        )}
      </div>
      <h3>{video.title}</h3>
    </a>
  );
}
