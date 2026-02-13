// app/api/resumes/[id]/route.ts
import { currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { Prisma } from '@prisma/client';

// GET /api/resumes/[id]
export async function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> } //  params est une Promise
) {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    // Await params avant d'accéder à id
    const { id } = await params;

    // Vérifier si le CV existe et appartient à l'utilisateur
    const resume = await prisma.resume.findUnique({
      where: {
        id: id,
      },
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

    // Vérifier que le CV existe et appartient à l'utilisateur
    if (!resume) {
      return new NextResponse('Not Found', { status: 404 });
    }

    if (resume.userId !== user.id) {
      return new NextResponse('Forbidden', { status: 403 });
    }

    return NextResponse.json(resume);
  } catch (error) {
    console.error('[RESUME_GET] Error:', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}

// PATCH /api/resumes/[id]
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> } //  params est une Promise
) {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    // Await params
    const { id } = await params;

    const body = await req.json();
    const {
      title,
      firstName,
      lastName,
      email,
      phone,
      address,
      jobTitle,
      bio,
      profilePic,
      templateId,
      colorTheme,
    } = body;

    // Vérifier que le CV existe et appartient à l'utilisateur
    const existingResume = await prisma.resume.findUnique({
      where: {
        id: id,
      },
    });

    if (!existingResume) {
      return new NextResponse('Not Found', { status: 404 });
    }

    if (existingResume.userId !== user.id) {
      return new NextResponse('Forbidden', { status: 403 });
    }

    // Préparer les données à mettre à jour
    const updateData: Prisma.ResumeUpdateInput = {}

    if (title !== undefined) updateData.title = title;
    if (firstName !== undefined) updateData.firstName = firstName;
    if (lastName !== undefined) updateData.lastName = lastName;
    if (email !== undefined) updateData.email = email;
    if (phone !== undefined) updateData.phone = phone;
    if (address !== undefined) updateData.address = address;
    if (jobTitle !== undefined) updateData.jobTitle = jobTitle;
    if (bio !== undefined) updateData.bio = bio;
    if (profilePic !== undefined) updateData.profilePic = profilePic;
    if (templateId !== undefined) updateData.templateId = templateId;
    if (colorTheme !== undefined) updateData.colorTheme = colorTheme;

    // Mettre à jour
    const resume = await prisma.resume.update({
      where: {
        id: id,
      },
      data: updateData,
    });

    return NextResponse.json(resume);
  } catch (error) {
    console.error('[RESUME_PATCH] Error:', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}

// DELETE /api/resumes/[id]
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> } // ✅ params est une Promise
) {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    // ✅ Await params
    const { id } = await params;

    // Vérifier que le CV existe et appartient à l'utilisateur
    const existingResume = await prisma.resume.findUnique({
      where: {
        id: id,
      },
    });

    if (!existingResume) {
      return new NextResponse('Not Found', { status: 404 });
    }

    if (existingResume.userId !== user.id) {
      return new NextResponse('Forbidden', { status: 403 });
    }

    // Supprimer
    await prisma.resume.delete({
      where: {
        id: id,
      },
    });

    return NextResponse.json({
      success: true,
      message: 'CV supprimé avec succès',
    });
  } catch (error) {
    console.error('[RESUME_DELETE] Error:', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}