import { Webhook } from 'svix'
import { headers } from 'next/headers'
import { WebhookEvent } from '@clerk/nextjs/server'
import prisma from '@/lib/prisma'

export async function POST(req: Request) {
  // 1. Récupérer le secret du webhook depuis les variables d'environnement
  const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET

  if (!WEBHOOK_SECRET) {
    throw new Error('Please add WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local')
  }

  // 2. Récupérer les headers Svix pour la vérification
  const headerPayload = await headers();
  const svix_id = headerPayload.get("svix-id");
  const svix_timestamp = headerPayload.get("svix-timestamp");
  const svix_signature = headerPayload.get("svix-signature");


  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Error occured -- no svix headers', { status: 400 })
  }

  // 3. Récupérer le corps de la requête
  const payload = await req.json()
  const body = JSON.stringify(payload);

  // 4. Vérifier la signature
  const wh = new Webhook(WEBHOOK_SECRET);
  let evt: WebhookEvent

  try {
    evt = wh.verify(body, {
      "svix-id": svix_id,
      "svix-timestamp": svix_timestamp,
      "svix-signature": svix_signature,
    }) as WebhookEvent
  } catch (err) {
    console.error('Error verifying webhook:', err);
    return new Response('Error occured', { status: 400 })
  }

  // 5. Traiter l'événement
  const eventType = evt.type;

  if (eventType === 'user.created' || eventType === 'user.updated') {
    const { id, first_name, last_name, email_addresses, image_url } = evt.data;

    await prisma.user.upsert({
      where: { clerkUserId: id },
      update: {
        name: `${first_name} ${last_name}`,
        email: email_addresses[0].email_address,
        imageUrl: image_url,
      },
      create: {
        clerkUserId: id,
        name: `${first_name} ${last_name}`,
        email: email_addresses[0].email_address,
        imageUrl: image_url,
      },
    });
  }

  // ... (reste du code au-dessus)

  // GESTION CRÉATION ET MISE À JOUR
  if (eventType === 'user.created' || eventType === 'user.updated') {
    const { id, first_name, last_name, email_addresses, image_url } = evt.data;

    await prisma.user.upsert({
      where: { clerkUserId: id },
      update: {
        name: `${first_name} ${last_name}`,
        email: email_addresses[0].email_address,
        imageUrl: image_url,
      },
      create: {
       clerkUserId: id,
        name: `${first_name} ${last_name}`,
        email: email_addresses[0].email_address,
        imageUrl: image_url,
      },
    });
  }

  // GESTION SUPPRESSION
  if (eventType === 'user.deleted') {
    const { id } = evt.data;

    if (!id) return new Response('Error: No user id provided', { status: 400 });

    await prisma.user.delete({
      where: {clerkUserId: id },
    });
  }

  return new Response('Webhook processed', { status: 200 })
}



  //return new Response('', { status: 200 })
//}