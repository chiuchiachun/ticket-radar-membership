import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabaseAdmin";

function isAdmin(req: NextRequest) {
  return req.headers.get("x-admin-password") === process.env.ADMIN_PASSWORD;
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  if (!isAdmin(req)) return NextResponse.json({ error: "未授權" }, { status: 401 });

  const body = await req.json();
  const status = String(body.status || "");
  if (!["pending", "approved", "rejected"].includes(status)) {
    return NextResponse.json({ error: "狀態錯誤" }, { status: 400 });
  }

  const { data, error } = await supabaseAdmin
    .from("membership_applications")
    .update({ status, reviewed_at: status === "pending" ? null : new Date().toISOString() })
    .eq("id", params.id)
    .select("*")
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ application: data });
}
