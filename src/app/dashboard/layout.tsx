'use client';

import type { ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/auth-context';
import { Sidebar } from '@/components/layout/sidebar';
import { Toaster } from '@/components/ui/toaster';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  if (loading) {
    return (
        <div className="flex min-h-screen bg-background">
            <Skeleton className="hidden w-[280px] border-r bg-muted/40 md:block" />
            <main className="flex-1 p-4 md:p-8">
                <Skeleton className="h-8 w-1/4 mb-4" />
                <Skeleton className="h-4 w-1/2 mb-8" />
                <Skeleton className="w-full h-[60vh]" />
            </main>
        </div>
    );
  }

  if (!user) {
    router.replace('/login');
    return null;
  }
  
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar user={user} />
      <main className="flex-1 p-4 md:p-8">
        {children}
      </main>
      <Toaster />
    </div>
  );
}
