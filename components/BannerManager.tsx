"use client";

import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  updateDoc,
  getDocs,
  orderBy,
  query
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Banner } from "@/lib/types";
import { uploadImage, buildBannerFileName } from "@/lib/upload";

export default function BannerManager() {
  const [banners, setBanners] = useState<Banner[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [type, setType] = useState<"internal" | "product" | "ad">("product");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [linkUrl, setLinkUrl] = useState("");
  const [uploading, setUploading] = useState(false);

  async function load() {
    const q = query(collection(db, "banners"), orderBy("order", "asc"));
    const snap = await getDocs(q);
    setBanners(snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })));
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    setUploading(true);
    const fileName = buildBannerFileName(type, banners.length + 1);
    const imageUrl = await uploadImage(file, `banners/${fileName}`);
    await addDoc(collection(db, "banners"), {
      fileName,
      imageUrl,
      type,
      title,
      description,
      linkUrl,
      order: banners.length,
      active: true,
      createdAt: Date.now()
    });
    setFile(null);
    setTitle("");
    setDescription("");
    setLinkUrl("");
    setUploading(false);
    load();
  }

  async function toggleActive(b: Banner) {
    await updateDoc(doc(db, "banners", b.id), { active: !b.active });
    load();
  }

  async function remove(id: string) {
    await deleteDoc(doc(db, "banners", id));
    load();
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="mb-6 flex flex-col gap-3 rounded-xl2 border border-gray-200 bg-white p-4"
      >
        <p className="text-sm font-bold">배너 등록</p>
        <input
          type="file"
          accept="image/jpeg,image/jpg"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value as any)}
          className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
        >
          <option value="internal">내부 설명 (0000)</option>
          <option value="product">제품 배너</option>
          <option value="ad">화장품회사 광고</option>
        </select>
        <input
          placeholder="제목"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
        />
        <textarea
          placeholder="설명"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
        />
        <input
          placeholder="연결 URL (선택)"
          value={linkUrl}
          onChange={(e) => setLinkUrl(e.target.value)}
          className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
        />
        <button
          disabled={uploading || !file}
          className="rounded-lg bg-brand py-2 text-sm font-bold text-white disabled:opacity-50"
        >
          {uploading ? "업로드 중" : "등록"}
        </button>
      </form>

      <div className="flex flex-col gap-2">
        {banners.map((b) => (
          <div
            key={b.id}
            className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3"
          >
            <img src={b.imageUrl} alt={b.title} className="h-12 w-20 rounded object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs text-gray-400">{b.fileName} · {b.type}</p>
              <p className="truncate text-sm font-bold">{b.title}</p>
            </div>
            <button
              onClick={() => toggleActive(b)}
              className={`rounded-lg px-2 py-1 text-xs font-bold ${
                b.active ? "bg-brand-light text-brand" : "bg-gray-100 text-gray-400"
              }`}
            >
              {b.active ? "노출중" : "숨김"}
            </button>
            <button onClick={() => remove(b.id)} className="text-xs text-red-400">
              삭제
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
