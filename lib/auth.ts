// lib/auth.ts
import { currentUser } from '@clerk/nextjs/server';

export async function getUserId(): Promise<string | null> {
  try {
    const user = await currentUser();
    return user?.id || null;
  } catch (error) {
    console.error('Error getting user:', error);
    return null;
  }
}

export async function requireAuth() {
  const userId = await getUserId();
  if (!userId) {
    throw new Error('Unauthorized');
  }
  return userId;
}

export async function getCurrentUser() {
  return await currentUser();
}