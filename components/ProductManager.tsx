"use client";

import { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { Product } from "@/lib/types";
import { uploadImage } from "@/lib/upload";

const SAMPLE_IMAGE = "https://placehold.co/600x600/199716/ffffff?text=thiscook";

export default function ProductManager() {
  const [products, setProducts] = useState<Product[]>([]);
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [price, setPrice] = useState("");
  const [purchaseUrl, setPurchaseUrl] = useState("");
  const [mapColor, setMapColor] = useState("#199716");
  const [mapDistance, setMapDistance] = useState(50);
  const [uploading, setUploading] = useState(false);

  async function load() {
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    setProducts(snap.docs.map((d) => ({ id: d.id, ...(d.data() as any) })));
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file || !title || !company || !price || !purchaseUrl) return;
    setUploading(true);
    const imageUrl = await uploadImage(file, `products/${Date.now()}_${file.name}`);
    await addDoc(collection(db, "products"), {
      imageUrl,
      title,
      company,
      price: Number(price),
      purchaseUrl,
      mapColor,
      mapDistance,
      likesCount: 0,
      createdAt: Date.now()
    });
    resetForm();
    setUploading(false);
    load();
  }

  async function addSample() {
    setUploading(true);
    await addDoc(collection(db, "products"), {
      imageUrl: SAMPLE_IMAGE,
      title: "샘플 클렌징 오일",
      company: "thiscook lab",
      price: 18000,
      purchaseUrl: "https://example.com",
      mapColor: "#199716",
      mapDistance: 30,
      likesCount: 0,
      createdAt: Date.now()
    });
    setUploading(false);
    load();
  }

  function resetForm() {
    setFile(null);
    setTitle("");
    setCompany("");
    setPrice("");
    setPurchaseUrl("");
    setMapColor("#199716");
    setMapDistance(50);
  }

  async function remove(id: string) {
    await deleteDoc(doc(db, "products", id));
    load();
  }

  return (
    <div>
      <button
        onClick={addSample}
        disabled={uploading}
        className="mb-4 w-full rounded-xl2 border border-dashed border-brand py-3 text-sm font-bold text-brand disabled:opacity-50"
      >
        샘플 제품 1개 바로 추가 (테스트용)
      </button>

      <form
        onSubmit={handleSubmit}
        className="mb-6 flex flex-col gap-3 rounded-xl2 border border-gray-200 bg-white p-4"
      >
        <p className="text-sm font-bold">제품 등록</p>
        <input type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] || null)} />
        <input
          placeholder="제품명"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
        />
        <input
          placeholder="브랜드/회사명"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
        />
        <input
          type="number"
          placeholder="가격"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
        />
        <input
          placeholder="구매 링크 URL"
          value={purchaseUrl}
          onChange={(e) => setPurchaseUrl(e.target.value)}
          className="rounded-lg border border-gray-200 px-3 py-2 text-sm"
        />
        <div className="flex items-center gap-3">
          <label className="text-xs text-gray-400">맵 색상</label>
          <input
            type="color"
            value={mapColor}
            onChange={(e) => setMapColor(e.target.value)}
            className="h-8 w-14"
          />
        </div>
        <div>
          <label className="text-xs text-gray-400">맵 거리 ({mapDistance})</label>
          <input
            type="range"
            min={0}
            max={100}
            value={mapDistance}
            onChange={(e) => setMapDistance(Number(e.target.value))}
            className="w-full"
          />
        </div>
        <button
          disabled={uploading}
          className="rounded-lg bg-brand py-2 text-sm font-bold text-white disabled:opacity-50"
        >
          {uploading ? "업로드 중" : "등록"}
        </button>
      </form>

      <div className="flex flex-col gap-2">
        {products.map((p) => (
          <div
            key={p.id}
            className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-3"
          >
            <img src={p.imageUrl} alt={p.title} className="h-12 w-12 rounded object-cover" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs text-gray-400">{p.company}</p>
              <p className="truncate text-sm font-bold">{p.title}</p>
              <p className="text-xs text-gray-400">좋아요 {p.likesCount || 0}</p>
            </div>
            <button onClick={() => remove(p.id)} className="text-xs text-red-400">
              삭제
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
