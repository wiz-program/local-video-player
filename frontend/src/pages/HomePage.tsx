import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { FolderAccordion } from "../components/FolderAccordion";
import { buildFolderTree, type VideoGroup } from "../utils/folderTree";

export function HomePage() {
  const [videoGroups, setVideoGroups] = useState<VideoGroup[]>([]);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
  const folderTree = useMemo(() => buildFolderTree(videoGroups), [videoGroups]);

  const toggleFolder = (folder: string) => {
    setExpandedFolders((prev) => {
      const next = new Set(prev);
      if (next.has(folder)) {
        next.delete(folder);
      } else {
        next.add(folder);
      }
      return next;
    });
  };

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const response = await axios.get<VideoGroup[]>("/api/v1/videos");
        setVideoGroups(response.data);
      } catch (error) {
        console.error("動画一覧の取得に失敗しました:", error);
      }
    };
    fetchVideos();
  }, []);

  return (
    <div className="animate-fadeIn">
      <h2 className="text-lg font-bold text-zinc-400 mb-6 flex items-center gap-2">
        <span>📁</span> メディアライブラリ
      </h2>

      <div className="space-y-3">
        {folderTree.map((node) => (
          <FolderAccordion
            key={node.fullPath}
            node={node}
            expandedFolders={expandedFolders}
            onToggle={toggleFolder}
          />
        ))}
      </div>
    </div>
  );
}
