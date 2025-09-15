// lib/getCurrentUser.ts
import { getUserIdFromCookieCookieHeader } from "./auth";
import { prisma } from "./prisma";

export async function getCurrentUser(request: Request) {
  const cookie = request.headers.get("cookie") ?? undefined;
  const userId = getUserIdFromCookieCookieHeader(cookie);
  if (!userId) return null;
  const user = await prisma.user.findUnique({ where: { id: userId } });
  return user;
}
