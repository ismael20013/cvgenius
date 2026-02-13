// app/api/resumes/stats/route.ts
import { currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET /api/resumes/stats - Récupérer les statistiques de l'utilisateur
export async function GET() {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    // Compter le nombre total de CV
    const totalResumes = await prisma.resume.count({
      where: {
        userId: user.id,
      },
    });

    // Compter les CV créés ce mois
    const startOfMonth = new Date();
    startOfMonth.setDate(1);
    startOfMonth.setHours(0, 0, 0, 0);

    const resumesThisMonth = await prisma.resume.count({
      where: {
        userId: user.id,
        createdAt: {
          gte: startOfMonth,
        },
      },
    });

    // Récupérer le dernier CV modifié
    const lastUpdated = await prisma.resume.findFirst({
      where: {
        userId: user.id,
      },
      orderBy: {
        updatedAt: 'desc',
      },
      select: {
        updatedAt: true,
      },
    });

    return NextResponse.json({
      totalResumes,
      resumesThisMonth,
      lastUpdated: lastUpdated?.updatedAt || null,
      // TODO: Ajouter d'autres stats comme téléchargements, vues, etc.
      downloads: 0, // Placeholder
      views: 0, // Placeholder
    });
  } catch (error) {
    console.error('[RESUMES_STATS]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}