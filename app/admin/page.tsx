"use client";

import { useState } from "react";

type AppRow = {
  id: string;
  plan: string;
  amount: number;
  discord_user_id: string;
  discord_username: string;
  transfer_last5: string;
  note: string | null;
  status: string;
  created_at: string;
};

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [rows, setRows] = useState<AppRow[]>([]);
  const [msg, setMsg] = useState("");

  async function load() {
    const res = await fetch("/api/admin/applications", { headers: { "x-admin-password": password } });
    const data = await res.json();
    if (!res.ok) return setMsg(data.error || "讀取失敗");
    setRows(data.applications);
    setMsg(`共 ${data.applications.length} 筆`);
  }

  async function update(id: string, status: string) {
    const res = await fetch(`/api/admin/applications/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-password": password },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (!res.ok) return setMsg(data.error || "更新失敗");
    await load();
  }

  return (
    <main className="min-h-screen bg-slate-50 p-4 text-slate-800">
      <div className="mx-auto max-w-5xl space-y-4">
        <h1 className="text-3xl font-black">會員申請後台</h1>
        <div className="rounded-xl bg-white p-4 shadow-sm flex gap-2">
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="管理員密碼" className="h-12 flex-1 rounded-lg border px-3" />
          <button onClick={load} className="rounded-lg bg-teal-500 px-5 font-black text-white">讀取</button>
        </div>
        {msg && <div className="rounded-lg bg-white p-3 font-bold shadow-sm">{msg}</div>}
        <div className="space-y-3">
          {rows.map((r) => (
            <div key={r.id} className="rounded-xl bg-white p-4 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xl font-black">{r.plan} / NT${r.amount}</div>
                  <div className="text-sm text-slate-500">{new Date(r.created_at).toLocaleString()}</div>
                </div>
                <div className="rounded-full bg-slate-100 px-3 py-1 font-black">{r.status}</div>
              </div>
              <div className="mt-3 grid gap-2 md:grid-cols-2">
                <div>Discord ID：<b>{r.discord_user_id}</b></div>
                <div>Discord 名稱：<b>{r.discord_username}</b></div>
                <div>匯款後五碼：<b>{r.transfer_last5}</b></div>
                <div>備註：{r.note || "無"}</div>
              </div>
              <div className="mt-4 flex gap-2">
                <button onClick={() => update(r.id, "approved")} className="rounded-lg bg-green-600 px-4 py-2 font-black text-white">通過</button>
                <button onClick={() => update(r.id, "rejected")} className="rounded-lg bg-red-500 px-4 py-2 font-black text-white">拒絕</button>
                <button onClick={() => update(r.id, "pending")} className="rounded-lg bg-slate-500 px-4 py-2 font-black text-white">待審</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
