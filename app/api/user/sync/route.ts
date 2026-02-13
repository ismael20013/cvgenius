import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { clerkUserId, email, name, imageUrl } = body;

    const user = await prisma.user.upsert({
      where: {  clerkUserId : clerkUserId },
      update: {
        name,
        imageUrl,
      },
      create: {
        clerkUserId ,
        email,
        name,
        imageUrl,
      },
    });

    return NextResponse.json(user);
  } catch (error) {
    console.error("Erreur lors de la synchronisation Prisma:", error);
    return NextResponse.json({ error: "Erreur interne" }, { status: 500 });
  }
}