// app/api/auth/demo/route.ts
import { NextResponse } from "next/server";
import { createDemoUser, createSessionCookie } from "@/lib/auth";

export async function POST() {
  const user = await createDemoUser();
  const cookie = createSessionCookie(user.id);
  const res = NextResponse.json({ ok: true, user: { id: user.id, email: user.email, name: user.name } });
  res.headers.set("Set-Cookie", cookie);
  return res;
}
