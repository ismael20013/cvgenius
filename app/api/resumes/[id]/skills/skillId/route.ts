// app/api/resumes/[id]/skills/[skillId]/route.ts
import { currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// PATCH /api/resumes/[id]/skills/[skillId]
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string; skillId: string }> }
) {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { skillId } = await params;
    const body = await req.json();

    const { name, level } = body;

    const skill = await prisma.skill.findUnique({
      where: { id: skillId },
      include: { resume: true },
    });

    if (!skill || skill.resume.userId !== user.id) {
      return new NextResponse('Not Found', { status: 404 });
    }

    const updatedSkill = await prisma.skill.update({
      where: { id: skillId },
      data: {
        name: name !== undefined ? name : skill.name,
        level: level !== undefined ? level : skill.level,
      },
    });

    return NextResponse.json(updatedSkill);
  } catch (error) {
    console.error('[SKILL_PATCH]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}

// DELETE /api/resumes/[id]/skills/[skillId]
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string; skillId: string }> }
) {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { skillId } = await params;

    const skill = await prisma.skill.findUnique({
      where: { id: skillId },
      include: { resume: true },
    });

    if (!skill || skill.resume.userId !== user.id) {
      return new NextResponse('Not Found', { status: 404 });
    }

    await prisma.skill.delete({
      where: { id: skillId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[SKILL_DELETE]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}