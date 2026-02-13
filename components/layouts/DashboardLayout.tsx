'use client';

import React from 'react';
import { UserButton } from '@clerk/nextjs';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  FileText,
  Plus,
  Settings,
  CreditCard,
  HelpCircle,
  Menu,
  X,
  LucideIcon
} from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

interface NavigationItem {
  name: string;
  href: string;
  icon: LucideIcon;
  current: boolean;
  primary?: boolean;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const pathname = usePathname();

  const navigation: NavigationItem[] = [
    {
      name: 'Tableau de bord',
      href: '/dashboard',
      icon: LayoutDashboard,
      current: pathname === '/dashboard'
    },
    {
      name: 'Mes CV',
      href: '/dashboard/resumes',
      icon: FileText,
      current: pathname.startsWith('/dashboard/resumes')
    },
    {
      name: 'Créer un CV',
      href: '/dashboard/resumes/new',
      icon: Plus,
      current: pathname === '/dashboard/resumes/new',
      primary: true
    }
  ];

  const secondaryNavigation: NavigationItem[] = [
    {
      name: 'Paramètres',
      href: '/dashboard/settings',
      icon: Settings,
      current: pathname === '/dashboard/settings'
    },
    {
      name: 'Abonnement',
      href: '/dashboard/billing',
      icon: CreditCard,
      current: pathname === '/dashboard/billing'
    },
    {
      name: 'Aide',
      href: '/dashboard/help',
      icon: HelpCircle,
      current: pathname === '/dashboard/help'
    }
  ];

  return (
    <div className="min-h-screen bg-base-200">
      {/* Mobile Header */}
      <div className="lg:hidden bg-base-100 border-b border-base-300 sticky top-0 z-40">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <FileText className="w-6 h-6 text-primary" />
            <span className="text-xl font-black">
              CV<span className="text-secondary">Genius</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <UserButton afterSignOutUrl="/" />
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="btn btn-ghost btn-sm"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar Overlay (Mobile) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 z-50 h-full w-72 bg-base-100 border-r border-base-300
          transform transition-transform duration-300 ease-in-out
          lg:translate-x-0 lg:static
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-base-300">
            <Link href="/dashboard" className="flex items-center gap-2">
              <div className="bg-primary p-1.5 rounded-lg">
                <FileText className="w-6 h-6 text-primary-content" />
              </div>
              <span className="text-2xl font-black tracking-tight">
                CV<span className="text-secondary">Genius</span>
              </span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-8 overflow-y-auto">
            {/* Primary Navigation */}
            <div className="space-y-1">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all
                      ${item.primary 
                        ? 'bg-primary text-primary-content hover:bg-primary-focus shadow-lg shadow-primary/20' 
                        : item.current
                        ? 'bg-primary/10 text-primary'
                        : 'text-base-content/70 hover:bg-base-200 hover:text-base-content'
                      }
                    `}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.name}</span>
                  </Link>
                );
              })}
            </div>

            {/* Divider */}
            <div className="border-t border-base-300" />

            {/* Secondary Navigation */}
            <div className="space-y-1">
              <p className="px-4 text-xs font-semibold text-base-content/40 uppercase tracking-wider mb-3">
                Compte
              </p>
              {secondaryNavigation.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`
                      flex items-center gap-3 px-4 py-2.5 rounded-xl font-medium transition-all
                      ${item.current
                        ? 'bg-base-200 text-base-content'
                        : 'text-base-content/60 hover:bg-base-200 hover:text-base-content'
                      }
                    `}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{item.name}</span>
                  </Link>
                );
              })}
            </div>
          </nav>

          {/* User Profile (Desktop) */}
          <div className="hidden lg:block border-t border-base-300 p-4">
            <div className="flex items-center gap-3 px-2">
              <UserButton afterSignOutUrl="/" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-base-content truncate">
                  Mon compte
                </p>
                <p className="text-xs text-base-content/50">
                  Plan gratuit
                </p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-72 min-h-screen">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
