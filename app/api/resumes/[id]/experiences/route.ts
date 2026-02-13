// app/api/resumes/[id]/experiences/route.ts
import { currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// POST /api/resumes/[id]/experiences - Créer une expérience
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

    const { company, position, startDate, endDate, description, current } = body;

    // Validation
    if (!company || !position || !startDate) {
      return new NextResponse('Missing required fields', { status: 400 });
    }

    // Vérifier que le CV appartient à l'utilisateur
    const resume = await prisma.resume.findUnique({
      where: { id: resumeId },
    });

    if (!resume || resume.userId !== user.id) {
      return new NextResponse('Not Found', { status: 404 });
    }

    // Créer l'expérience
    const experience = await prisma.experience.create({
      data: {
        resumeId,
        company,
        position,
        startDate: new Date(startDate),
        endDate: endDate ? new Date(endDate) : null,
        description: description || null,
        current: current || false,
      },
    });

    return NextResponse.json(experience);
  } catch (error) {
    console.error('[EXPERIENCES_POST]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}

// GET /api/resumes/[id]/experiences - Lister toutes les expériences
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

    // Vérifier que le CV appartient à l'utilisateur
    const resume = await prisma.resume.findUnique({
      where: { id: resumeId },
    });

    if (!resume || resume.userId !== user.id) {
      return new NextResponse('Not Found', { status: 404 });
    }

    const experiences = await prisma.experience.findMany({
      where: { resumeId },
      orderBy: { startDate: 'desc' },
    });

    return NextResponse.json(experiences);
  } catch (error) {
    console.error('[EXPERIENCES_GET]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}