# Ticket Radar Membership - 方案 A 人工匯款審核版

## 功能
- 手機版會員申請頁
- Plus / Pro 方案切換
- 填寫 Discord ID、Discord 名稱、匯款後五碼、備註
- 申請資料寫入 Supabase
- 新申請自動推送 Discord Webhook 給管理員
- `/admin` 後台審核：通過 / 拒絕 / 待審

## 安裝
```bash
npm install
cp .env.example .env.local
npm run dev
```

## Supabase 設定
1. 建立 Supabase 專案
2. 到 SQL Editor 執行 `supabase/schema.sql`
3. 到 Project Settings > API 複製：
   - Project URL → `SUPABASE_URL`
   - service_role key → `SUPABASE_SERVICE_ROLE_KEY`

## Discord Webhook
1. Discord 頻道設定 > 整合 > Webhook
2. 複製 Webhook URL
3. 填入 `.env.local` 的 `DISCORD_ADMIN_WEBHOOK_URL`

## 付款 QR Code
把你的付款圖片放到：

```text
public/payment-qr.png
```

## Vercel 部署
1. 上傳到 GitHub
2. Vercel Import Project
3. Environment Variables 填入：
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `DISCORD_ADMIN_WEBHOOK_URL`
   - `ADMIN_PASSWORD`
4. Deploy

## 網址
- 前台：`https://你的網域/`
- 後台：`https://你的網域/admin`
