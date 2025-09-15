// lib/auth.ts
import { prisma } from "./prisma";
import { serialize, parse } from "cookie";
import crypto from "crypto";

const COOKIE_NAME = "bl_demo";
const SECRET = process.env.NEXTAUTH_SECRET || "dev_secret_change_me";

export function sign(payload: string) {
  const hmac = crypto.createHmac("sha256", SECRET);
  hmac.update(payload);
  return `${payload}.${hmac.digest("hex")}`;
}

export function verify(signed: string) {
  const parts = signed.split(".");
  if (parts.length !== 2) return null;
  const [payload, mac] = parts;
  const check = crypto.createHmac("sha256", SECRET).update(payload).digest("hex");
  if (check !== mac) return null;
  return payload;
}

export async function createDemoUser() {
  const email = "demo@buyerleads.local";
  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, name: "Demo User" },
  });
  return user;
}

export function getUserIdFromCookieCookieHeader(cookieHeader?: string) {
  if (!cookieHeader) return null;
  const cookies = parse(cookieHeader || "");
  const signed = cookies[COOKIE_NAME];
  if (!signed) return null;
  const payload = verify(signed);
  return payload;
}

export function createSessionCookie(userId: string) {
  const signed = sign(userId);
  return serialize(COOKIE_NAME, signed, {
    httpOnly: true,
    path: "/",
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });
}
