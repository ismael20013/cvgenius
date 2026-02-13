// app/api/resumes/[id]/educations/[eduId]/route.ts
import { currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// PATCH /api/resumes/[id]/educations/[eduId]
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string; eduId: string }> }
) {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { eduId } = await params;
    const body = await req.json();

    const { school, degree, field, startDate, endDate, description } = body;

    const education = await prisma.education.findUnique({
      where: { id: eduId },
      include: { resume: true },
    });

    if (!education || education.resume.userId !== user.id) {
      return new NextResponse('Not Found', { status: 404 });
    }

    const updatedEducation = await prisma.education.update({
      where: { id: eduId },
      data: {
        school: school !== undefined ? school : education.school,
        degree: degree !== undefined ? degree : education.degree,
        field: field !== undefined ? field : education.field,
        startDate: startDate ? new Date(startDate) : education.startDate,
        endDate: endDate !== undefined ? (endDate ? new Date(endDate) : null) : education.endDate,
        description: description !== undefined ? description : education.description,
      },
    });

    return NextResponse.json(updatedEducation);
  } catch (error) {
    console.error('[EDUCATION_PATCH]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}

// DELETE /api/resumes/[id]/educations/[eduId]
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string; eduId: string }> }
) {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { eduId } = await params;

    const education = await prisma.education.findUnique({
      where: { id: eduId },
      include: { resume: true },
    });

    if (!education || education.resume.userId !== user.id) {
      return new NextResponse('Not Found', { status: 404 });
    }

    await prisma.education.delete({
      where: { id: eduId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[EDUCATION_DELETE]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}