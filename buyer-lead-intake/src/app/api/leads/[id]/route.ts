import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { LeadCreateSchema } from "@/lib/validation/lead";
import { getCurrentUser } from "@/lib/getCurrentUser";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const user = await getCurrentUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = LeadCreateSchema.partial().safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const updated = await prisma.lead.update({
    where: { id: params.id, ownerId: user.id },
    data: parsed.data,
  });

  return NextResponse.json({ lead: updated });
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const user = await getCurrentUser(req);
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await prisma.lead.delete({
    where: { id: params.id, ownerId: user.id },
  });

  return NextResponse.json({ success: true });
}
