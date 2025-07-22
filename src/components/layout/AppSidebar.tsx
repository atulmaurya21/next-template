import { useState, useEffect } from 'react';
import { LayoutDashboard, Users, ChevronDown, Server, Globe } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
} from '../ui/SidebarComponent';

export default function AppSidebar() {
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [adminOpen, setAdminOpen] = useState(false);

  useEffect(() => {
    const name = localStorage.getItem('userName') || 'user';
    const email = localStorage.getItem('userEmail') || 'user@example.com';
    setUserName(name);
    setUserEmail(email);
  }, []);

  const getInitials = (email: string) => {
    return email.charAt(0).toUpperCase();
  };

  return (
    <Sidebar>
      {/* Header with Logo */}
      <SidebarHeader className="p-4">
        <Link href="/" className="flex items-center">
          <Image
            src="/assets/icons/logo-blue.png"
            alt="Qualtech Logo"
            width={120}
            height={32}
            className="h-8 w-auto"
          />
        </Link>
      </SidebarHeader>

      {/* Sidebar Content */}
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {/* Dashboard */}
              <SidebarMenuItem>
                <Link
                  href="/dashboard"
                  className="group flex w-full items-center gap-2 rounded-md px-2 py-1 text-sm font-medium hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <div
                  onClick={() => setAdminOpen(!adminOpen)}
                  className="cursor-pointer group flex w-full items-center gap-2 rounded-md px-2 py-1 text-sm font-medium hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                >
                  <Users className="w-4 h-4" />
                  <span>Admin</span>
                  <ChevronDown
                    className={`ml-auto h-4 w-4 transition-transform ${
                      adminOpen ? 'rotate-180' : ''
                    }`}
                  />
                </div>
                {adminOpen && (
                  <div className="ml-6 mt-1 space-y-1">
                    <Link
                      href="/tenant"
                      className="group flex w-full items-center gap-2 rounded-md px-2 py-1 text-sm font-medium hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    >
                      <Server className="w-4 h-4" />
                      <span>Tenant</span>
                    </Link>
                    <Link
                      href="/language"
                      className="group flex w-full items-center gap-2 rounded-md px-2 py-1 text-sm font-medium hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    >
                      <Globe className="w-4 h-4" />
                      <span>Language</span>
                    </Link>
                  </div>
                )}
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* Sidebar Footer with User Info */}
      <SidebarFooter className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="flex items-center space-x-2 p-2">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-white">{getInitials(userEmail)}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{userName}</p>
                <p className="text-xs text-muted-foreground">{userEmail}</p>
              </div>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
