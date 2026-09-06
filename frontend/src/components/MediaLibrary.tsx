import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { FolderAccordion } from "./FolderAccordion";
import { buildFolderTree, type VideoGroup } from "../utils/folderTree";
import { ROOT_FOLDER_LABEL } from "../utils/videoPath";

interface MediaLibraryProps {
  activePath?: string;
}

function ancestorFolders(activePath: string): string[] {
  const segments = activePath.split("/");
  if (segments.length <= 1) {
    return [ROOT_FOLDER_LABEL];
  }

  const folders: string[] = [];
  for (let i = 1; i < segments.length; i++) {
    folders.push(segments.slice(0, i).join("/"));
  }
  return folders;
}

export function MediaLibrary({ activePath }: MediaLibraryProps) {
  const [videoGroups, setVideoGroups] = useState<VideoGroup[]>([]);
  const [expandedFolders, setExpandedFolders] = useState<Set<string>>(new Set());
  const folderTree = useMemo(() => buildFolderTree(videoGroups), [videoGroups]);

  // 再生中パスの親フォルダは effect で setState せず、表示時に合成する
  const visibleExpandedFolders = useMemo(() => {
    if (!activePath) return expandedFolders;

    const next = new Set(expandedFolders);
    for (const folder of ancestorFolders(activePath)) {
      next.add(folder);
    }
    return next;
  }, [activePath, expandedFolders]);

  const toggleFolder = (folder: string) => {
    setExpandedFolders((prev) => {
      const isExpanded =
        prev.has(folder) ||
        (activePath ? ancestorFolders(activePath).includes(folder) : false);
      const next = new Set(prev);
      if (isExpanded) {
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
    <div>
      <h2 className="text-lg font-bold text-zinc-400 mb-6 flex items-center gap-2">
        <span>📁</span> メディアライブラリ
      </h2>

      <div className="space-y-3">
        {folderTree.map((node) => (
          <FolderAccordion
            key={node.fullPath}
            node={node}
            expandedFolders={visibleExpandedFolders}
            onToggle={toggleFolder}
            activePath={activePath}
          />
        ))}
      </div>
    </div>
  );
}
