'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@qcVkyc/components/ui/Cards';
import Button from '@qcVkyc/components/ui/Buttons';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@qcVkyc/components/ui/DropdownMenu';
import { User, Lock, LogOut, LayoutDashboard } from 'lucide-react';
import { useEffect, useState } from 'react';
import ChangePasswordModal from '@qcVkyc/components/ui/ChangePasswordDialog';
import Avatar, { AvatarFallback } from '@qcVkyc/components/ui/AvatarIcon';
import Badge from '@qcVkyc/components/ui/Badges';
import { useSidebar } from '@qcVkyc/components/ui/SidebarComponent';
import { useRouter } from 'next/navigation';
import { showSuccessToast } from '@qcVkyc/utils/toast';
import { authService } from '@qcVkyc/services/admin';
import AdminLayout from '@qcVkyc/components/layout/AdminLayout';

function DashboardContent() {
  const router = useRouter();
  const { toggleSidebar } = useSidebar();
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');

  useEffect(() => {
    const name = localStorage.getItem('userName') || 'user';
    const email = localStorage.getItem('userEmail') || 'user@example.com';
    setUserName(name);
    setUserEmail(email);
  }, []);

  const getInitials = (email: string) => {
    return email.charAt(0).toUpperCase();
  };

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    try {
      setIsLoggingOut(true);
      setDropdownOpen(false);
      
      const result = await authService.logout();
      if (!result.success) {
        console.error('Logout failed:', result.message);
      }
      // Redirect to login in all cases (success or failure)
      showSuccessToast(result.message)  
      router.push('/login');
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div className="flex items-center space-x-0">
          <button
            type="button"
            onClick={toggleSidebar}
            aria-label="Toggle Sidebar"
            className="p-1 rounded hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <LayoutDashboard className="w-7 h-7 text-blue-700" />
          </button>
          <h2 className="text-3xl font-bold tracking-tight flex items-center gap-0">
            Dashboard
          </h2>
        </div>
        <div className="flex items-center space-x-2">
          <DropdownMenu open={dropdownOpen} onOpenChange={setDropdownOpen}>
            <DropdownMenuTrigger asChild>
              <Button  noFocusOutline className="relative h-8 w-8 rounded-full select-none bg-transparent hover:bg-transparent">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-blue-600 text-white">
                    {getInitials(userEmail)}
                  </AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 rounded-md border border-gray-200 bg-white p-1 shadow-lg" align="end">
              <DropdownMenuItem
                onClick={() => {
                  setDropdownOpen(false);
                  window.location.href = '/profile';
                }}
                className="flex cursor-pointer items-center rounded-sm px-2 py-2 text-sm text-gray-700 outline-none hover:bg-gray-100 focus:bg-gray-100"
              >
                <User className="mr-3 h-4 w-4 text-gray-500" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => {
                  setShowChangePassword(true);
                  setDropdownOpen(false);
                }}
                className="flex cursor-pointer items-center rounded-sm px-2 py-2 text-sm text-gray-700 outline-none hover:bg-gray-100 focus:bg-gray-100"
              >
                <Lock className="mr-3 h-4 w-4 text-gray-500" />
                <span>Change Password</span>
              </DropdownMenuItem>
              <div className="my-1 h-px bg-gray-100"></div>
              <DropdownMenuItem
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="flex cursor-pointer items-center rounded-sm px-2 py-2 text-sm text-red-600 outline-none hover:bg-red-50 focus:bg-red-50 disabled:opacity-50"
              >
                {isLoggingOut ? (
                  <>
                    <svg className="mr-3 h-4 w-4 animate-spin text-red-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Logging out...</span>
                  </>
                ) : (
                  <>
                    <LogOut className="mr-3 h-4 w-4 text-red-500" />
                    <span>Logout</span>
                  </>
                )}
              </DropdownMenuItem>
            </DropdownMenuContent>
            <ChangePasswordModal
              open={showChangePassword}
              onClose={() => setShowChangePassword(false)}
            />
          </DropdownMenu>
        </div>
      </div>

      <div className="space-y-4">
        <div className="text-sm text-muted-foreground">
          <span className="text-blue-600">Dashboard</span> / Home
        </div>

        <div className="space-y-4">
          <div>
            <h1 className="text-2xl font-bold">Welcome back, {userName}!</h1>
            <p className="text-muted-foreground">
              Here&apos;s what&apos;s happening with your projects today.
            </p>
          </div>

          {/* Cards */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  TOTAL USERS
                </CardTitle>
                <Badge variant="secondary" className="text-green-600 bg-green-100"></Badge>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold"></div>
                <div className="flex items-center text-xs text-green-600">
                  {/* <TrendingUp className="mr-1 h-3 w-3" /> */}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  ACTIVE SESSIONS
                </CardTitle>
                <Badge variant="secondary" className="text-green-600 bg-green-100"></Badge>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold"></div>
                <div className="flex items-center text-xs text-green-600">
                  {/* <TrendingUp className="mr-1 h-3 w-3" /> */}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  STORAGE USED
                </CardTitle>
                <Badge variant="secondary" className="text-red-600 bg-red-100"></Badge>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold"></div>
                <div className="flex items-center text-xs text-red-600">
                  {/* <TrendingDown className="mr-1 h-3 w-3" /> */}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  TOTAL REVENUE
                </CardTitle>
                <Badge variant="secondary" className="text-green-600 bg-green-100"></Badge>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold"></div>
                <div className="flex items-center text-xs text-green-600">
                  {/* <TrendingUp className="mr-1 h-3 w-3" /> */}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity and Upcoming Tasks */}
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-center h-32">
                <p className="text-muted-foreground text-sm">No recent activity</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Upcoming Tasks</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-center h-32">
                <p className="text-muted-foreground text-sm">No upcoming tasks</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <AdminLayout>
      <DashboardContent />
    </AdminLayout>
  );
}
