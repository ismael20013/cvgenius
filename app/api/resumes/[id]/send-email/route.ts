// app/api/resumes/[id]/send-email/route.ts
import { currentUser } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  // Log de démarrage - VOUS DEVEZ VOIR CECI
  console.log('🚀🚀🚀 EMAIL ROUTE CALLED 🚀🚀🚀');
  
  try {
    const user = await currentUser();
    console.log('👤 User:', user?.id);

    if (!user) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { id } = await params;
    console.log('📄 Resume ID:', id);

    const resume = await prisma.resume.findUnique({
      where: { id },
      include: {
        experiences: { orderBy: { startDate: 'desc' } },
        educations: { orderBy: { startDate: 'desc' } },
        skills: true,
        projects: true,
      },
    });

    if (!resume || resume.userId !== user.id) {
      return new NextResponse('Not Found', { status: 404 });
    }

    const userEmail = user.emailAddresses?.[0]?.emailAddress;
    console.log('📧 Email to send to:', userEmail);

    if (!userEmail) {
      return new NextResponse('Email not found', { status: 400 });
    }

    // Vérifier Resend
    const hasKey = !!process.env.RESEND_API_KEY;
    console.log('🔑 Resend key configured:', hasKey);

    if (!hasKey) {
      console.log('❌ NO RESEND KEY FOUND!');
      console.log('Please add RESEND_API_KEY to .env');
      
      return NextResponse.json({ 
        success: false, 
        message: 'Configuration manquante: Ajoutez RESEND_API_KEY dans .env',
        needsConfig: true
      });
    }

    // Envoyer l'email
    console.log('📨 Attempting to send email...');
    
    const { Resend } = await import('resend');
    const resend = new Resend(process.env.RESEND_API_KEY);

    const { data, error } = await resend.emails.send({
      from: 'CVGenius <onboarding@resend.dev>',
      to: [userEmail],
      subject: `Votre CV - ${resume.title}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; border-radius: 10px; text-align: center;">
            <h1>📄 Votre CV est prêt !</h1>
          </div>
          
          <div style="background: #f9fafb; padding: 30px; border-radius: 10px; margin-top: 20px;">
            <h2>Bonjour ${resume.firstName || 'cher utilisateur'} 👋</h2>
            <p>Votre CV <strong>"${resume.title}"</strong> a été généré avec succès.</p>
            
            <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h3 style="color: #667eea;">${resume.firstName || ''} ${resume.lastName || ''}</h3>
              <p><strong>${resume.jobTitle || ''}</strong></p>
              ${resume.email ? `<p>📧 ${resume.email}</p>` : ''}
              ${resume.phone ? `<p>📱 ${resume.phone}</p>` : ''}
            </div>

            <p style="margin-top: 20px;">
              <strong>Pour sauvegarder en PDF :</strong><br>
              Ouvrez cet email → Menu → Imprimer → Enregistrer au format PDF
            </p>
          </div>

          <div style="text-align: center; color: #666; font-size: 14px; margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd;">
            <p>CVGenius - Créez des CV professionnels</p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error('❌ Resend error:', error);
      return NextResponse.json({ 
        success: false, 
        message: error.message 
      }, { status: 500 });
    }

    console.log('✅ EMAIL SENT SUCCESSFULLY!');
    console.log('Email ID:', data?.id);

    return NextResponse.json({ 
      success: true, 
      message: 'Email envoyé avec succès !',
      emailId: data?.id,
      sentTo: userEmail
    });

  } catch (error) {
    console.error('💥 FATAL ERROR:', error);
    return NextResponse.json({ 
      success: false, 
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}