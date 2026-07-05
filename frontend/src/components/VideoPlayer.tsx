import { useEffect, useRef } from "react";

interface VideoPlayerProps {
  url: string;
  title: string;
}

export function VideoPlayer({ url, title }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // 動画URLが切り替わったときに強制的に再読込させて先読みを走らせる
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
    }
  }, [url]);

  return (
    <div className="w-full max-w-4xl mx-auto bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl text-white">
      {/* 動画のタイトル */}
      <div className="flex items-center gap-3 mb-4">
        <span className="flex h-3 w-3 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
        </span>
        <h3 className="text-xl font-bold tracking-wide truncate">NOW PLAYING: {title}</h3>
      </div>

      {/* メインビデオタグ */}
      <div className="relative aspect-video bg-black rounded-xl overflow-hidden shadow-inner group">
        <video
          ref={videoRef}
          src={url}
          controls
          preload="auto"
          className="w-full h-full object-contain"
        />
      </div>

      {/*  足元のTipsメッセージ */}
      <p className="text-xs text-zinc-500 mt-4 flex items-center gap-1.5">
        <span>高速先読みキャッシュ有効化済み。拡張機能（Video Speed Controller）のシークも爆速です。</span>
      </p>
    </div>
  );
}