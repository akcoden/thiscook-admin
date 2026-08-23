import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "@/lib/firebase";

export async function uploadImage(file: File, path: string): Promise<string> {
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}

// 배너 파일명 규칙: 내부 배너 0000_N.jpg, 제품/광고 배너 YYMMDD+순번.jpg (e.g. 2501021.jpg)
export function buildBannerFileName(type: "internal" | "product" | "ad", seq: number) {
  if (type === "internal") return `0000_${seq}.jpg`;
  const now = new Date();
  const yy = String(now.getFullYear()).slice(2);
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yy}${mm}${dd}${seq}.jpg`;
}
