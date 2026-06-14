'use client';

import { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { cn } from '@/lib/utils';

interface PageWrapperProps {
  children: React.ReactNode;
  userName: string;
  userEmail: string;
  companyName: string;
  onSignOut: () => void;
}

export function PageWrapper({ children, userName, userEmail, companyName, onSignOut }: PageWrapperProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar onToggle={() => setSidebarOpen(false)} />
      
      <div className={cn('transition-all duration-300 lg:pl-72', 'min-h-screen')}>
        <Topbar
          userName={userName}
          userEmail={userEmail}
          companyName={companyName}
          onMenuClick={() => setSidebarOpen(true)}
          onSignOut={onSignOut}
        />
        <main className="p-4 sm:p-6 lg:p-8" role="main">
          {children}
        </main>
      </div>

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
    </div>
  );
}