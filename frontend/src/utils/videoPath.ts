export const ROOT_FOLDER_LABEL = "ルート直下";

export function buildVideoPath(folder: string, fileName: string): string {
  if (folder === ROOT_FOLDER_LABEL) {
    return fileName;
  }
  return `${folder}/${fileName}`;
}

export function buildVideoUrl(relativePath: string): string {
  const encodedPath = encodeURIComponent(relativePath);
  return `/api/v1/videos/play?path=${encodedPath}`;
}

export function getVideoTitle(relativePath: string): string {
  const segments = relativePath.split("/");
  return segments[segments.length - 1] ?? relativePath;
}
