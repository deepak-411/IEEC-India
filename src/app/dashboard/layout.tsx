import type { ReactNode } from 'react';
import { Sidebar } from '@/components/layout/sidebar';
import { getSession } from '@/app/lib/auth';
import { redirect } from 'next/navigation';
import { Toaster } from '@/components/ui/toaster';

export default async function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getSession();
  if (!session) {
    redirect('/login');
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar user={session} />
      <main className="flex-1 p-4 md:p-8">
        {children}
      </main>
      <Toaster />
    </div>
  );
}
