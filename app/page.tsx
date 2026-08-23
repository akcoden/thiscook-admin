"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "@/lib/firebase";
import BannerManager from "@/components/BannerManager";
import ProductManager from "@/components/ProductManager";
import AccountsManager from "@/components/AccountsManager";

const tabs = [
  { key: "product", label: "제품" },
  { key: "banner", label: "배너" },
  { key: "accounts", label: "계정" }
] as const;

type TabKey = (typeof tabs)[number]["key"];

export default function DashboardPage() {
  const router = useRouter();
  const [checked, setChecked] = useState(false);
  const [tab, setTab] = useState<TabKey>("product");

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) {
        router.replace("/login");
        return;
      }
      const snap = await getDoc(doc(db, "admins", u.uid));
      if (!snap.exists()) {
        router.replace("/login");
        return;
      }
      setChecked(true);
    });
    return () => unsub();
  }, [router]);

  async function handleLogout() {
    await signOut(auth);
    router.replace("/login");
  }

  if (!checked) {
    return (
      <div className="flex h-screen items-center justify-center">
        <span className="text-sm text-gray-400">확인 중</span>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-xl font-extrabold">thiscook 관리자</h1>
        <button onClick={handleLogout} className="text-xs text-gray-400">
          로그아웃
        </button>
      </div>

      <div className="mb-6 flex gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`rounded-full px-4 py-2 text-sm font-bold ${
              tab === t.key ? "bg-ink text-white" : "bg-white text-gray-400"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "product" && <ProductManager />}
      {tab === "banner" && <BannerManager />}
      {tab === "accounts" && <AccountsManager />}
    </div>
  );
}
