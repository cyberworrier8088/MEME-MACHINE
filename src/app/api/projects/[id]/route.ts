import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const decisionInput = z.object({ reviewerNote: z.string().trim().min(5).max(1000) });

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await getServerSession(authOptions);
  if (session?.user.role !== "organizer") return NextResponse.json({ error: "Organizer access required." }, { status: 403 });
  const parsed = decisionInput.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: "Choose a decision and provide a note." }, { status: 400 });
  const { id } = await params;
  const result = await prisma.project.updateMany({
    where: { id, status: "SUBMITTED" },
    data: { status: "NEEDS_CHANGES", reviewerNote: parsed.data.reviewerNote },
  });
  if (!result.count) return NextResponse.json({ error: "Submitted project not found." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
