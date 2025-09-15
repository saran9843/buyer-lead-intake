import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { LeadCreateSchema } from "@/lib/validation/lead";
import { getCurrentUser } from "@/lib/getCurrentUser";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const q = url.searchParams.get("q") ?? undefined;
  const status = url.searchParams.get("status") ?? undefined;
  const limit = Number(url.searchParams.get("limit") ?? 50);
  const skip = Number(url.searchParams.get("skip") ?? 0);

  const where: any = {};
  if (status) where.status = status;
  if (q) {
    where.OR = [
      { firstName: { contains: q, mode: "insensitive" } },
      { lastName: { contains: q, mode: "insensitive" } },
      { email: { contains: q, mode: "insensitive" } },
      { phone: { contains: q, mode: "insensitive" } },
      { notes: { contains: q, mode: "insensitive" } },
    ];
  }

  const user = await getCurrentUser(request);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const leads = await prisma.lead.findMany({
    where: { ownerId: user.id, ...where },
    orderBy: { createdAt: "desc" },
    take: limit,
    skip,
  });

  return NextResponse.json({ leads });
}

export async function POST(request: Request) {
  const user = await getCurrentUser(request);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json();
  const parsed = LeadCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const created = await prisma.lead.create({
    data: {
      ...parsed.data,
      ownerId: user.id,
    },
  });

  return NextResponse.json({ lead: created });
}
