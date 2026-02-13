// app/api/resumes/[id]/experiences/[expId]/route.ts
import { currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// PATCH /api/resumes/[id]/experiences/[expId] - Modifier une expérience
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string; expId: string }> }
) {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { id: resumeId, expId } = await params;
    const body = await req.json();

    const { company, position, startDate, endDate, description, current } = body;

    // Vérifier que l'expérience existe et appartient à un CV de l'utilisateur
    const experience = await prisma.experience.findUnique({
      where: { id: expId },
      include: { resume: true },
    });

    if (!experience || experience.resume.userId !== user.id) {
      return new NextResponse('Not Found', { status: 404 });
    }

    // Mettre à jour
    const updatedExperience = await prisma.experience.update({
      where: { id: expId },
      data: {
        company: company !== undefined ? company : experience.company,
        position: position !== undefined ? position : experience.position,
        startDate: startDate ? new Date(startDate) : experience.startDate,
        endDate: endDate !== undefined ? (endDate ? new Date(endDate) : null) : experience.endDate,
        description: description !== undefined ? description : experience.description,
        current: current !== undefined ? current : experience.current,
      },
    });

    return NextResponse.json(updatedExperience);
  } catch (error) {
    console.error('[EXPERIENCE_PATCH]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}

// DELETE /api/resumes/[id]/experiences/[expId] - Supprimer une expérience
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string; expId: string }> }
) {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { expId } = await params;

    // Vérifier que l'expérience existe et appartient à un CV de l'utilisateur
    const experience = await prisma.experience.findUnique({
      where: { id: expId },
      include: { resume: true },
    });

    if (!experience || experience.resume.userId !== user.id) {
      return new NextResponse('Not Found', { status: 404 });
    }

    // Supprimer
    await prisma.experience.delete({
      where: { id: expId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[EXPERIENCE_DELETE]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}