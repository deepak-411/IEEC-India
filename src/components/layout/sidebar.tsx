'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, User, FileText, LogOut, Shield } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { UserSession } from '@/app/lib/auth';
import { logoutAction } from '@/app/actions';

interface SidebarProps extends React.HTMLAttributes<HTMLDivElement> {
  user: UserSession;
}

export function Sidebar({ className, user }: SidebarProps) {
  const pathname = usePathname();
  
  const isAdmin = user.role === 'admin';

  const commonRoutes = [
    {
      href: isAdmin ? '/dashboard/admin' : '/dashboard',
      label: 'Dashboard',
      icon: Home,
    },
    {
      href: '/founder', // Example profile link
      label: 'Profile',
      icon: User,
    },
  ];

  const adminRoutes = [
    ...commonRoutes,
    {
        href: '/dashboard/admin/organizations',
        label: 'Organizations',
        icon: Shield
    }
  ];

  const orgRoutes = [
    ...commonRoutes,
    {
        href: '/dashboard/papers',
        label: 'My Papers',
        icon: FileText
    }
  ];

  const routes = isAdmin ? adminRoutes : orgRoutes;

  return (
    <div className={cn('hidden border-r bg-muted/40 md:block', className)}>
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Logo />
          </Link>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {routes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                  pathname === route.href && 'bg-muted text-primary'
                )}
              >
                <route.icon className="h-4 w-4" />
                {route.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="mt-auto p-4">
          <form action={logoutAction}>
            <Button size="sm" className="w-full" variant="ghost">
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
