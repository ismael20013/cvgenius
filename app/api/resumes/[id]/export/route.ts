// app/api/resumes/[id]/export/route.ts
import { currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// POST /api/resumes/[id]/export - Générer et télécharger le PDF
export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { id } = await params;

    // Vérifier que le CV existe et appartient à l'utilisateur
    const resume = await prisma.resume.findUnique({
      where: { id },
      include: {
        experiences: {
          orderBy: { startDate: 'desc' },
        },
        educations: {
          orderBy: { startDate: 'desc' },
        },
        skills: true,
        projects: true,
      },
    });

    if (!resume) {
      return new NextResponse('Not Found', { status: 404 });
    }

    if (resume.userId !== user.id) {
      return new NextResponse('Forbidden', { status: 403 });
    }

    // Récupérer le HTML depuis le body (envoyé par le client)
    const body = await req.json();
    const { html } = body;

    if (!html) {
      return new NextResponse('HTML content required', { status: 400 });
    }

    // Pour l'instant, on retourne les données du CV
    // Le PDF sera généré côté client avec jsPDF
    return NextResponse.json({
      success: true,
      resume,
      message: 'PDF generation on client side',
    });
  } catch (error) {
    console.error('[EXPORT_PDF]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}