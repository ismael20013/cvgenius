// app/api/resumes/route.ts
import { currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET /api/resumes - Lister tous les CV de l'utilisateur
export async function GET() {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const resumes = await prisma.resume.findMany({
      where: {
        userId: user.id,
      },
      orderBy: {
        updatedAt: 'desc',
      },
      select: {
        id: true,
        title: true,
        firstName: true,
        lastName: true,
        jobTitle: true,
        templateId: true,
        colorTheme: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return NextResponse.json(resumes);
  } catch (error) {
    console.error('[RESUMES_GET]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}

// POST /api/resumes - Créer un nouveau CV
export async function POST(req: Request) {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const body = await req.json();
    const { title } = body;

    if (!title || typeof title !== 'string') {
      return new NextResponse('Title is required', { status: 400 });
    }

    // Vérifier si l'utilisateur existe dans notre DB, sinon le créer
    let dbUser = await prisma.user.findUnique({
      where: { clerkUserId: user.id },
    });

    if (!dbUser) {
      // Créer l'utilisateur dans notre base de données
      dbUser = await prisma.user.create({
        data: {
          clerkUserId: user.id,
          email: user.emailAddresses?.[0]?.emailAddress || '',
          name: user.firstName
            ? `${user.firstName} ${user.lastName || ''}`.trim()
            : null,
          imageUrl: user.imageUrl || null,
        },
      });
    }

    // Créer le CV
    const resume = await prisma.resume.create({
      data: {
        userId: user.id,
        title: title.trim(),
        templateId: 'modern-1',
        colorTheme: '#3b82f6',
      },
    });

    return NextResponse.json(resume);
  } catch (error) {
    console.error('[RESUMES_POST]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}