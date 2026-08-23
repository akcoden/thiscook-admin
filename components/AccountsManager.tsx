"use client";

import { useEffect, useState } from "react";
import { collection, doc, getDocs, orderBy, query, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { AppUser } from "@/lib/types";

export default function AccountsManager() {
  const [users, setUsers] = useState<AppUser[]>([]);
  const [newAdminUid, setNewAdminUid] = useState("");
  const [message, setMessage] = useState("");

  async function load() {
    const q = query(collection(db, "users"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    setUsers(snap.docs.map((d) => d.data() as AppUser));
  }

  useEffect(() => {
    load();
  }, []);

  async function grantAdmin(e: React.FormEvent) {
    e.preventDefault();
    if (!newAdminUid.trim()) return;
    await setDoc(doc(db, "admins", newAdminUid.trim()), { role: "admin" });
    setMessage(`${newAdminUid} 관리자로 지정 완료`);
    setNewAdminUid("");
  }

  return (
    <div className="flex flex-col gap-4">
      <form
        onSubmit={grantAdmin}
        className="flex flex-col gap-3 rounded-xl2 border border-gray-200 bg-white p-4"
      >
        <p className="text-sm font-bold">관리자 지정</p>
        <p className="text-xs text-gray-400">
          아래 목록에서 uid를 복사해 입력하면 해당 계정이 관리자가 됩니다
        </p>
        <div className="flex gap-2">
          <input
            value={newAdminUid}
            onChange={(e) => setNewAdminUid(e.target.value)}
            placeholder="회원 uid"
            className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm"
          />
          <button className="rounded-lg bg-ink px-4 py-2 text-sm font-bold text-white">
            지정
          </button>
        </div>
        {message && <p className="text-xs text-brand">{message}</p>}
      </form>

      <div className="rounded-xl2 border border-gray-200 bg-white p-4">
        <p className="mb-3 text-sm font-bold">전체 회원 ({users.length})</p>
        <div className="flex flex-col gap-2">
          {users.map((u) => (
            <div key={u.uid} className="rounded-lg bg-gray-50 px-3 py-2">
              <p className="text-sm font-bold">{u.displayName}</p>
              <p className="text-xs text-gray-400">{u.email}</p>
              <p className="text-xs text-gray-300">{u.uid}</p>
            </div>
          ))}
          {users.length === 0 && (
            <p className="text-xs text-gray-300">아직 가입한 회원이 없어요</p>
          )}
        </div>
      </div>
    </div>
  );
}
