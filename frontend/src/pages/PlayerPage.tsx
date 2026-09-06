import { Navigate, useParams } from "react-router-dom";
import { MediaLibrary } from "../components/MediaLibrary";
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
    <div className="animate-fadeIn space-y-10">
      <VideoPlayer url={videoUrl} title={title} />

      <section className="border-t border-zinc-900 pt-8">
        <MediaLibrary activePath={relativePath} />
      </section>
    </div>
  );
}
