"use client";

import { useState } from "react";
import { Bell, BadgeCheck, Crown, Send, Ticket, Check, X, Target } from "lucide-react";

type Plan = "Plus" | "Pro";

export default function Page() {
  const [plan, setPlan] = useState<Plan>("Plus");
  const [form, setForm] = useState({ discordUserId: "", discordUsername: "", transferLast5: "", note: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const amount = plan === "Plus" ? 79 : 119;

  async function submit() {
    setLoading(true);
    setMessage("");
    const res = await fetch("/api/applications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ plan, ...form }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) return setMessage(data.error || "送出失敗");
    setMessage("申請已送出，請等待管理員審核。");
    setForm({ discordUserId: "", discordUsername: "", transferLast5: "", note: "" });
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 via-cyan-50 to-white text-slate-700">
      <div className="sticky top-0 z-20 bg-black text-white text-center py-4 font-bold">監票控制台</div>
      <main className="mx-auto max-w-md px-4 py-8 space-y-6">
        <section className="space-y-5">
          <div className="flex items-center gap-3 text-teal-600 font-extrabold"><Target /> TICKET RADAR MEMBERSHIP</div>
          <h1 className="text-4xl font-black leading-tight text-slate-800">選好通知層級，完成申請</h1>
          <p className="text-lg leading-relaxed text-slate-500 font-medium">先選方案，再填 Discord 資料與匯款資訊。管理員確認入帳後會開通 30 天會員權益。</p>
        </section>

        <section className="space-y-3">
          {["選擇方案", "填入資料", "完成匯款", "送出申請"].map((text, i) => (
            <div key={text} className="flex items-center gap-4 rounded-xl border border-cyan-100 bg-white/85 px-5 py-4 shadow-sm">
              <div className="grid h-9 w-9 place-items-center rounded-full bg-teal-100 text-xl font-black text-teal-700">{i + 1}</div>
              <div className="text-xl font-bold text-slate-500">{text}</div>
            </div>
          ))}
        </section>

        <PlanCard title="Free" subtitle="公開清票提醒" price="免費" badge="免費公開提醒" icon={<Bell className="text-teal-500" />} items={[[true,"知道活動有票況異動"],[false,"只能收到部分活動通知"],[false,"不顯示票種、票區與張數"]]} />
        <PlanCard title="Plus" subtitle="高階會員頻道" price="NT$79 / 月" badge={plan === "Plus" ? "✓ 目前選擇" : "選擇 Plus 方案"} active={plan === "Plus"} icon={<BadgeCheck className="text-blue-600" />} onClick={() => setPlan("Plus")} items={[[true,"完整公開清票通知"],[true,"查看票價、票區與剩餘資訊"],[true,"解鎖所有公開監測活動"]]} />
        <PlanCard title="Pro" subtitle="私人條件通知" price="NT$119 / 月" badge={plan === "Pro" ? "✓ 目前選擇" : "選擇 Pro 方案"} active={plan === "Pro"} purple icon={<Crown className="text-purple-600" />} onClick={() => setPlan("Pro")} items={[[true,"包含 Plus 權益"],[true,"每月 2 場私人監測"]]} />

        <section className="rounded-2xl border border-cyan-100 bg-white p-6 shadow-sm space-y-5">
          <div>
            <div className="font-black text-teal-600">{plan} 申請</div>
            <h2 className="mt-2 text-3xl font-black text-slate-800">{plan === "Plus" ? "完整公開清票通知" : "私人條件通知"}</h2>
            <div className={`mt-5 text-4xl font-black ${plan === "Plus" ? "text-amber-600" : "text-purple-600"}`}>NT${amount}</div>
          </div>
          <div className="h-px bg-cyan-100" />
          <Input label="Discord 使用者 ID" value={form.discordUserId} onChange={(v) => setForm({ ...form, discordUserId: v })} />
          <Input label="Discord 使用者名稱" value={form.discordUsername} onChange={(v) => setForm({ ...form, discordUsername: v })} />
          <Input label="匯款後五碼" value={form.transferLast5} maxLength={5} onChange={(v) => setForm({ ...form, transferLast5: v.replace(/\D/g, "") })} />
          <Input label="備註（選填）" value={form.note} onChange={(v) => setForm({ ...form, note: v })} />
          <div className="rounded-xl border border-cyan-100 bg-cyan-50/60 p-5 text-lg leading-relaxed text-slate-500 font-medium">審核通過後請確認是否已被加入 Discord 高階會員頻道。</div>
          {message && <div className="rounded-xl bg-slate-100 p-4 font-bold text-slate-700">{message}</div>}
          <button disabled={loading} onClick={submit} className="inline-flex items-center gap-3 rounded-xl bg-teal-500 px-7 py-4 text-xl font-black text-white shadow-sm disabled:opacity-50"><Send />{loading ? "送出中..." : `送出 ${plan} 申請`}</button>
        </section>

        <section className="rounded-2xl border border-cyan-100 bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-3"><Ticket className="text-teal-500" /><div><h3 className="text-xl font-black text-slate-800">匯款 QR Code</h3><p className="text-slate-500 font-medium">申請前先完成對應方案金額轉帳</p></div></div>
          <img src="/payment-qr.png" alt="付款 QR Code" className="w-full rounded-xl border border-cyan-100" onError={(e) => { e.currentTarget.style.display = 'none'; }} />
          <div className="space-y-3 text-lg font-bold">
            <div className="flex justify-between rounded-xl border border-cyan-100 px-4 py-4"><span>Plus</span><span className="text-blue-600">NT$79 / 月</span></div>
            <div className="flex justify-between rounded-xl border border-cyan-100 px-4 py-4"><span>Pro</span><span className="text-purple-600">NT$119 / 月</span></div>
          </div>
          <p className="text-slate-500 font-medium leading-relaxed">請將你的付款 QR Code 圖片放到 public/payment-qr.png。</p>
        </section>
      </main>
    </div>
  );
}

function PlanCard({ title, subtitle, price, badge, active, items, icon, onClick, purple }: any) {
  return <section className={`rounded-2xl border bg-white p-6 shadow-sm ${active ? (purple ? "border-purple-300 bg-purple-50/50 ring-2 ring-purple-100" : "border-blue-300 bg-blue-50/70 ring-2 ring-blue-100") : "border-cyan-100"}`}>
    <div className="mb-5 flex items-start justify-between gap-4"><div className="grid h-14 w-14 place-items-center rounded-xl bg-cyan-50">{icon}</div><button onClick={onClick} className={`rounded-full border px-5 py-2 text-sm font-black ${purple ? "border-purple-200 text-purple-700 bg-purple-50" : "border-blue-200 text-blue-700 bg-blue-50"}`}>{badge}</button></div>
    <div className="flex items-end justify-between gap-4"><div><h2 className="text-4xl font-black text-slate-800">{title}</h2><p className="mt-4 text-xl font-bold text-slate-500">{subtitle}</p></div><div className={`whitespace-nowrap text-xl font-black ${purple ? "text-purple-600" : "text-amber-600"}`}>{price}</div></div>
    <div className="mt-5 space-y-3 text-xl font-bold text-slate-500">{items.map(([ok, text]: any) => <div key={text} className="flex items-center gap-3">{ok ? <Check className="text-teal-500" /> : <X className="text-red-400" />}<span>{text}</span></div>)}</div>
  </section>;
}

function Input({ label, value, onChange, maxLength }: any) {
  return <div><label className="mb-2 block text-lg font-bold text-slate-500">{label}</label><input value={value} maxLength={maxLength} onChange={(e) => onChange(e.target.value)} className="h-14 w-full rounded-xl border border-cyan-100 bg-white px-4 outline-none focus:border-teal-400" /></div>;
}
