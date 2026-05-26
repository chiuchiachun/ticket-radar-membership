import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

function cleanText(value: unknown, max = 200) {
  return String(value ?? "").trim().slice(0, max);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const plan = cleanText(body.plan);
    const discordUserId = cleanText(body.discordUserId, 80);
    const discordUsername = cleanText(body.discordUsername, 80);
    const transferLast5 = cleanText(body.transferLast5, 5);
    const note = cleanText(body.note, 500);

    if (plan !== "Plus" && plan !== "Pro") {
      return NextResponse.json({ error: "方案錯誤" }, { status: 400 });
    }
    if (!discordUserId || !discordUsername || !/^\d{5}$/.test(transferLast5)) {
      return NextResponse.json({ error: "請確認 Discord 資料與匯款後五碼" }, { status: 400 });
    }

    const amount = plan === "Plus" ? 79 : 119;

    const { data, error } = await supabaseAdmin
      .from("membership_applications")
      .insert({
        plan,
        amount,
        discord_user_id: discordUserId,
        discord_username: discordUsername,
        transfer_last5: transferLast5,
        note,
      })
      .select("id, plan, amount, created_at")
      .single();

    if (error) throw error;

    const webhook = process.env.DISCORD_ADMIN_WEBHOOK_URL;
    if (webhook) {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content:
            `🧾 新會員申請\n` +
            `方案：${plan}\n` +
            `金額：NT$${amount}\n` +
            `Discord ID：${discordUserId}\n` +
            `Discord 名稱：${discordUsername}\n` +
            `匯款後五碼：${transferLast5}\n` +
            `備註：${note || "無"}`,
        }),
      }).catch(() => null);
    }

    return NextResponse.json({ ok: true, application: data });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "送出失敗，請稍後再試" }, { status: 500 });
  }
}
