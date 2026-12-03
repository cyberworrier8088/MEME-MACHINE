import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const projectInput = z.object({
  title: z.string().trim().max(80),
  summary: z.string().trim().max(500),
  repository: z.string().max(500),
  demo: z.string().max(500).optional(),
  hackatimeUrl: z.string().max(500).optional(),
  buildLogUrl: z.string().max(500).optional(),
  hours: z.union([z.literal(""), z.coerce.number().int().min(1).max(500)]).optional(),
  submit: z.boolean().optional(),
}).superRefine((project, context) => {
  if (project.submit) {
    if (project.title.length < 3) context.addIssue({ code: "custom", path: ["title"], message: "Add a project name with at least 3 characters." });
    if (project.summary.length < 20) context.addIssue({ code: "custom", path: ["summary"], message: "Describe the project in at least 20 characters." });
    if (!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+(?:\/.*)?$/.test(project.repository)) context.addIssue({ code: "custom", path: ["repository"], message: "Add a valid GitHub repository URL." });
  }
  if (project.demo && !/^https?:\/\//i.test(project.demo)) context.addIssue({ code: "custom", path: ["demo"], message: "The demo must start with http:// or https://." });
  if (project.hackatimeUrl && !/^https?:\/\//i.test(project.hackatimeUrl)) context.addIssue({ code: "custom", path: ["hackatimeUrl"], message: "The Hackatime link must start with http:// or https://." });
  if (project.buildLogUrl && !/^https?:\/\//i.test(project.buildLogUrl)) context.addIssue({ code: "custom", path: ["buildLogUrl"], message: "The build log link must start with http:// or https://." });
});

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Sign in to save a project." }, { status: 401 });
  const parsed = projectInput.safeParse(await request.json());
  if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Check the project details." }, { status: 400 });
  const data = parsed.data;
  if (data.submit && session.user.eligible !== true) return NextResponse.json({ error: "Your Hack Club Auth account must confirm YSWS eligibility before submitting." }, { status: 403 });
  const project = await prisma.project.create({
    data: {
      title: data.title,
      summary: data.summary,
      repository: data.repository,
      demo: data.demo || null,
      hackatimeUrl: data.hackatimeUrl || null,
      buildLogUrl: data.buildLogUrl || null,
      hours: data.hours === "" || data.hours === undefined ? null : data.hours,
      status: data.submit ? "SUBMITTED" : "DRAFT",
      userId: session.user.id,
    },
    select: { id: true },
  });
  return NextResponse.json({ id: project.id }, { status: 201 });
}
