import { Link, Navigate, useParams } from "react-router-dom";
import { VideoPlayer } from "../components/VideoPlayer";
import { buildVideoUrl, getVideoTitle } from "../utils/videoPath";

export function PlayerPage() {
  const { encodedPath } = useParams<{ encodedPath: string }>();

  if (!encodedPath) {
    return <Navigate to="/" replace />;
  }

  const relativePath = decodeURIComponent(encodedPath);
  const videoUrl = buildVideoUrl(relativePath);
  const title = getVideoTitle(relativePath);

  return (
    <div className="animate-fadeIn">
      <div className="max-w-4xl mx-auto mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-zinc-300 font-medium text-sm rounded-lg transition-all shadow-md group active:scale-95"
        >
          <span className="inline-block transition-transform group-hover:-translate-x-1">←</span>
          動画一覧に戻る
        </Link>
      </div>

      <VideoPlayer url={videoUrl} title={title} />
    </div>
  );
}
