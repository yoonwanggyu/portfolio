import fs from "fs";
import path from "path";

export interface FolderAssets {
  thumbnail: string | null;
  demoVideo: { name: string; src: string } | null;
  awardCertificate: { name: string; src: string } | null;
  images: { name: string; src: string }[];
  pdfs: { name: string; src: string }[];
}

const IMAGE_EXTENSIONS = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif"]);
const VIDEO_EXTENSIONS = new Set([".mp4", ".webm", ".mov"]);

/**
 * public/assets/{relativeDir} 폴더 안의 파일들을 자동으로 읽어옵니다.
 * - 파일명이 "썸네일" 또는 "thumbnail"로 시작하는 이미지 -> 카드 및 상세 상단 썸네일로 사용
 * - 그 외 이미지 파일 -> 상세 페이지 갤러리에 자동 표시
 * - 파일명이 "상장" 또는 "award"/"certificate"로 시작하는 .pdf -> 상장 증명 배너로 자동 표시
 * - 그 외 .pdf 파일 -> 상세 페이지 PDF 자료 열람/다운로드 버튼으로 자동 표시
 */
export function getFolderAssets(relativeDir: string): FolderAssets {
  const fullDir = path.join(process.cwd(), "public", "assets", relativeDir);

  if (!fs.existsSync(fullDir)) {
    return { thumbnail: null, demoVideo: null, awardCertificate: null, images: [], pdfs: [] };
  }

  let files: string[] = [];
  try {
    files = fs.readdirSync(fullDir).sort((a, b) => a.localeCompare(b, "ko"));
  } catch {
    return { thumbnail: null, demoVideo: null, awardCertificate: null, images: [], pdfs: [] };
  }

  let thumbnail: string | null = null;
  let demoVideo: { name: string; src: string } | null = null;
  let awardCertificate: { name: string; src: string } | null = null;
  const images: { name: string; src: string }[] = [];
  const pdfs: { name: string; src: string }[] = [];

  for (const file of files) {
    if (file.startsWith(".")) continue;

    const ext = path.extname(file).toLowerCase();
    const baseNameNFC = path.basename(file, path.extname(file)).normalize("NFC");
    const lowerBase = baseNameNFC.toLowerCase();
    const encodedPath = `/assets/${relativeDir}/${encodeURIComponent(file)}`;

    if (IMAGE_EXTENSIONS.has(ext)) {
      if (
        !thumbnail &&
        (lowerBase === "thumbnail" ||
          lowerBase.startsWith("thumbnail_") ||
          lowerBase.startsWith("thumbnail-") ||
          baseNameNFC === "썸네일" ||
          baseNameNFC.startsWith("썸네일_") ||
          baseNameNFC.startsWith("썸네일-"))
      ) {
        thumbnail = encodedPath;
      } else {
        images.push({ name: baseNameNFC, src: encodedPath });
      }
    } else if (VIDEO_EXTENSIONS.has(ext) && !demoVideo) {
      demoVideo = { name: baseNameNFC, src: encodedPath };
    } else if (ext === ".pdf") {
      if (
        !awardCertificate &&
        (baseNameNFC === "상장" ||
          baseNameNFC.startsWith("상장_") ||
          baseNameNFC.startsWith("상장-") ||
          lowerBase === "award" ||
          lowerBase.startsWith("award_") ||
          lowerBase.startsWith("award-") ||
          lowerBase === "certificate")
      ) {
        awardCertificate = { name: baseNameNFC, src: encodedPath };
      } else {
        pdfs.push({ name: baseNameNFC, src: encodedPath });
      }
    }
  }

  return { thumbnail, demoVideo, awardCertificate, images, pdfs };
}

/**
 * public/assets/profile 폴더에서 프로필 이미지를 자동으로 찾아옵니다.
 */
export function getProfileImage(): string | null {
  const fullDir = path.join(process.cwd(), "public", "assets", "profile");
  if (!fs.existsSync(fullDir)) return null;

  try {
    const files = fs.readdirSync(fullDir).sort((a, b) => a.localeCompare(b, "ko"));
    for (const file of files) {
      if (file.startsWith(".")) continue;
      const ext = path.extname(file).toLowerCase();
      if (IMAGE_EXTENSIONS.has(ext)) {
        return `/assets/profile/${encodeURIComponent(file)}`;
      }
    }
  } catch {
    return null;
  }

  return null;
}
