// app/api/resumes/[id]/projects/[projectId]/route.ts
import { currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// PATCH /api/resumes/[id]/projects/[projectId]
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string; projectId: string }> }
) {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { projectId } = await params;
    const body = await req.json();

    const { name, description, link } = body;

    const project = await prisma.project.findUnique({
      where: { id: projectId },
      include: { resume: true },
    });

    if (!project || project.resume.userId !== user.id) {
      return new NextResponse('Not Found', { status: 404 });
    }

    const updatedProject = await prisma.project.update({
      where: { id: projectId },
      data: {
        name: name !== undefined ? name : project.name,
        description: description !== undefined ? description : project.description,
        link: link !== undefined ? link : project.link,
      },
    });

    return NextResponse.json(updatedProject);
  } catch (error) {
    console.error('[PROJECT_PATCH]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}

// DELETE /api/resumes/[id]/projects/[projectId]
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string; projectId: string }> }
) {
  try {
    const user = await currentUser();

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { projectId } = await params;

    const project = await prisma.project.findUnique({
      where: { id: projectId },
      include: { resume: true },
    });

    if (!project || project.resume.userId !== user.id) {
      return new NextResponse('Not Found', { status: 404 });
    }

    await prisma.project.delete({
      where: { id: projectId },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('[PROJECT_DELETE]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}