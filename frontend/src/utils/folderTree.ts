import { ROOT_FOLDER_LABEL } from "./videoPath";

export interface VideoGroup {
  folder: string;
  files: string[];
}

export interface FolderNode {
  name: string;
  fullPath: string;
  files: string[];
  children: FolderNode[];
}

function findOrCreateNode(level: FolderNode[], name: string, fullPath: string): FolderNode {
  let node = level.find((entry) => entry.name === name);
  if (!node) {
    node = { name, fullPath, files: [], children: [] };
    level.push(node);
  }
  return node;
}

function sortTree(nodes: FolderNode[]): FolderNode[] {
  return nodes
    .map((node) => ({ ...node, children: sortTree(node.children) }))
    .sort((a, b) => a.name.localeCompare(b.name, "ja"));
}

export function buildFolderTree(groups: VideoGroup[]): FolderNode[] {
  const roots: FolderNode[] = [];

  for (const group of groups) {
    if (group.folder === ROOT_FOLDER_LABEL) {
      roots.push({
        name: ROOT_FOLDER_LABEL,
        fullPath: ROOT_FOLDER_LABEL,
        files: group.files,
        children: [],
      });
      continue;
    }

    const segments = group.folder.split("/");
    let level = roots;
    let fullPath = "";

    for (let i = 0; i < segments.length; i++) {
      const segment = segments[i];
      fullPath = fullPath ? `${fullPath}/${segment}` : segment;
      const node = findOrCreateNode(level, segment, fullPath);
      if (i === segments.length - 1) {
        node.files = group.files;
      }
      level = node.children;
    }
  }

  return sortTree(roots);
}

export function countFiles(node: FolderNode): number {
  return node.files.length + node.children.reduce((sum, child) => sum + countFiles(child), 0);
}
