import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/getCurrentUser";

export async function GET(req: Request) {
  const user = await getCurrentUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const byStatus = await prisma.lead.groupBy({
    by: ["status"],
    _count: { status: true },
    where: { ownerId: user.id },
  });

  const bySource = await prisma.lead.groupBy({
    by: ["source"],
    _count: { source: true },
    where: { ownerId: user.id },
  });

  return NextResponse.json({ byStatus, bySource });
}
