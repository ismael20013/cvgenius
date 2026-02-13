// app/api/resumes/[id]/skills/route.ts
import { currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// POST /api/resumes/[id]/skills
export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { id: resumeId } = await params;
    const body = await req.json();

    const { name, level } = body;

    if (!name) {
      return new NextResponse('Name is required', { status: 400 });
    }

    const resume = await prisma.resume.findUnique({
      where: { id: resumeId },
    });

    if (!resume || resume.userId !== user.id) {
      return new NextResponse('Not Found', { status: 404 });
    }

    const skill = await prisma.skill.create({
      data: {
        resumeId,
        name,
        level: level || null,
      },
    });

    return NextResponse.json(skill);
  } catch (error) {
    console.error('[SKILLS_POST]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}

// GET /api/resumes/[id]/skills
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { id: resumeId } = await params;

    const resume = await prisma.resume.findUnique({
      where: { id: resumeId },
    });

    if (!resume || resume.userId !== user.id) {
      return new NextResponse('Not Found', { status: 404 });
    }

    const skills = await prisma.skill.findMany({
      where: { resumeId },
    });

    return NextResponse.json(skills);
  } catch (error) {
    console.error('[SKILLS_GET]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}