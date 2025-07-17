'use client';

import type React from 'react';
import AppSidebar from '@qcVkyc/components/layout/AppSidebar';
import { SidebarProvider } from '@qcVkyc/components/ui/SidebarComponent';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {

  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="flex-1">{children}</main>
    </SidebarProvider>
  );
}
