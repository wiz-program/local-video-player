import { Link } from "react-router-dom";
import { buildVideoPath } from "../utils/videoPath";
import { countFiles, type FolderNode } from "../utils/folderTree";

interface FolderAccordionProps {
  node: FolderNode;
  depth?: number;
  expandedFolders: Set<string>;
  onToggle: (fullPath: string) => void;
}

export function FolderAccordion({
  node,
  depth = 0,
  expandedFolders,
  onToggle,
}: FolderAccordionProps) {
  const isExpanded = expandedFolders.has(node.fullPath);
  const itemCount = countFiles(node);
  const isNested = depth > 0;
  const contentIndent = `${(depth + 1) * 1.25}rem`;
  const fileIndent = `${(depth + 2) * 1.25}rem`;

  return (
    <div
      className={
        isNested
          ? "bg-zinc-950/40 border border-zinc-900/80 rounded-lg overflow-hidden"
          : "bg-zinc-900/40 border border-zinc-900 rounded-xl overflow-hidden"
      }
    >
      <button
        type="button"
        onClick={() => onToggle(node.fullPath)}
        aria-expanded={isExpanded}
        className={`w-full bg-zinc-900/60 py-3 flex items-center gap-2.5 text-left transition-colors hover:bg-zinc-900/80 ${
          isNested ? "py-2.5" : ""
        }`}
        style={{ paddingLeft: contentIndent, paddingRight: "1.25rem" }}
      >
        <span
          className={`text-zinc-500 text-xs transition-transform duration-200 ${
            isExpanded ? "rotate-90" : ""
          }`}
        >
          ▶
        </span>
        <span className={isNested ? "text-base" : "text-xl"}>📂</span>
        <h3
          className={`font-semibold text-zinc-200 tracking-wide ${
            isNested ? "text-sm" : ""
          }`}
        >
          {node.name}
        </h3>
        <span className="ml-auto text-xs font-mono text-zinc-500 bg-zinc-950 px-2 py-0.5 rounded-full">
          {itemCount} items
        </span>
      </button>

      <div
        className={`grid transition-[grid-template-rows] duration-200 ease-out ${
          isExpanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-t border-zinc-900 pt-2 pb-3 space-y-2">
            {node.files.length > 0 && (
              <ul className={`divide-y divide-zinc-900/60 ${isNested ? "rounded-md overflow-hidden" : ""}`}>
                {node.files.map((file) => {
                  const relativePath = buildVideoPath(node.fullPath, file);

                  return (
                    <li key={file} className="transition-colors hover:bg-zinc-900/30">
                      <Link
                        to={`/watch/${encodeURIComponent(relativePath)}`}
                        className="w-full text-left py-3.5 pr-6 text-zinc-300 hover:text-red-400 font-medium text-sm flex items-center justify-between group"
                        style={{ paddingLeft: fileIndent }}
                      >
                        <div className="flex items-center gap-3 truncate mr-4">
                          <span className="text-zinc-600 group-hover:text-red-500 transition-colors">
                            ▶
                          </span>
                          <span className="truncate">{file}</span>
                        </div>
                        <span className="text-xs text-zinc-600 group-hover:text-zinc-400 font-mono shrink-0 transition-colors border border-transparent group-hover:border-zinc-800 px-2 py-0.5 rounded">
                          PLAY
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}

            {node.children.map((child) => (
              <FolderAccordion
                key={child.fullPath}
                node={child}
                depth={depth + 1}
                expandedFolders={expandedFolders}
                onToggle={onToggle}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
