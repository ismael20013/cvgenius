import { auth } from '@clerk/nextjs/server';
import { redirect } from 'next/navigation';
import DashboardLayout from '@/components/layouts/DashboardLayout';

export default async function DashboardRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();

  // Rediriger vers la page de connexion si non authentifié
  if (!userId) {
    redirect('/sign-in');
  }

  return <DashboardLayout>{children}</DashboardLayout>;
}