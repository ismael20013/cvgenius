// app/api/resumes/[id]/educations/route.ts
import { currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// POST /api/resumes/[id]/educations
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

    const { school, degree, field, startDate, endDate, description } = body;

    // Validation
    if (!school || !degree || !startDate) {
      return new NextResponse('Missing required fields', { status: 400 });
    }

    // Vérifier que le CV appartient à l'utilisateur
    const resume = await prisma.resume.findUnique({
      where: { id: resumeId },
    });

    if (!resume || resume.userId !== user.id) {
      return new NextResponse('Not Found', { status: 404 });
    }

    // Créer la formation
    const education = await prisma.education.create({
      data: {
        resumeId,
        school,
        degree,
        field: field || null,
        startDate: new Date(startDate),
        endDate: endDate ? new Date(endDate) : null,
        description: description || null,
      },
    });

    return NextResponse.json(education);
  } catch (error) {
    console.error('[EDUCATIONS_POST]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}

// GET /api/resumes/[id]/educations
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

    const educations = await prisma.education.findMany({
      where: { resumeId },
      orderBy: { startDate: 'desc' },
    });

    return NextResponse.json(educations);
  } catch (error) {
    console.error('[EDUCATIONS_GET]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}