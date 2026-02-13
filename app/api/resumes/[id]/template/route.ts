// app/api/resumes/[id]/template/route.ts
import { currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// PATCH /api/resumes/[id]/template - Changer le template et/ou la couleur
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();
    const { templateId, colorTheme } = body;

    // Vérifier que le CV existe et appartient à l'utilisateur
    const resume = await prisma.resume.findUnique({
      where: { id },
    });

    if (!resume) {
      return new NextResponse('Not Found', { status: 404 });
    }

    if (resume.userId !== user.id) {
      return new NextResponse('Forbidden', { status: 403 });
    }

    // Mettre à jour le template et/ou la couleur
    const updatedResume = await prisma.resume.update({
      where: { id },
      data: {
        templateId: templateId !== undefined ? templateId : resume.templateId,
        colorTheme: colorTheme !== undefined ? colorTheme : resume.colorTheme,
      },
    });

    return NextResponse.json(updatedResume);
  } catch (error) {
    console.error('[TEMPLATE_PATCH]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}