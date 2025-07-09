import { useState, useEffect } from 'react';

import Collapsible, {
  CollapsibleContent,
  CollapsibleTrigger,
} from '@qcVkyc/components/ui/collapsible';
import {
  LayoutDashboard,
  Cloud,
  Database,
  FileText,
  Bell,
  Users,
  ChevronDown,
  Server,
  HardDrive,
  Shield,
  Eye,
  Scan,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from '../ui/sidebar';

export default function AppSidebar() {
  const [openItems] = useState<string[]>(['aws', 'ocr']);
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

  return (
    <Sidebar>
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

      <SidebarContent>
        {/* Dashboard */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <Link
                  href="/dashboard"
                  className="group flex w-full items-center gap-2 rounded-md px-2 py-1 text-sm font-medium hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard</span>
                </Link>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Cloud Services */}
        <SidebarGroup>
          <SidebarGroupLabel>CLOUD SERVICES</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <Collapsible defaultOpen={openItems.includes('aws')}>
                {({
                  open,
                  setOpen,
                }: {
                  open: boolean;
                  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
                }) => (
                  <SidebarMenuItem>
                    <CollapsibleTrigger open={open} setOpen={setOpen}>
                      <span className="flex items-center w-full px-2 py-1 cursor-pointer select-none">
                        <Cloud className="w-4 h-4" />
                        <span className="ml-2">AWS</span>
                        <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                      </span>
                    </CollapsibleTrigger>
                    <CollapsibleContent open={open}>
                      <SidebarMenuSub>
                        <Collapsible defaultOpen={openItems.includes('s3')}>
                          {({
                            open,
                            setOpen,
                          }: {
                            open: boolean;
                            setOpen: React.Dispatch<React.SetStateAction<boolean>>;
                          }) => (
                            <SidebarMenuSubItem>
                              <CollapsibleTrigger open={open} setOpen={setOpen}>
                                <SidebarMenuSubButton>
                                  <HardDrive className="w-4 h-4" />
                                  <span>Amazon S3</span>
                                  <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                                </SidebarMenuSubButton>
                              </CollapsibleTrigger>
                              <CollapsibleContent open={open}>
                                <SidebarMenuSub className="ml-4">
                                  <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/dashboard/aws/s3/buckets">
                                      <span>S31</span>
                                    </SidebarMenuSubButton>
                                  </SidebarMenuSubItem>
                                  <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/dashboard/aws/s3/permissions">
                                      <span>S32</span>
                                    </SidebarMenuSubButton>
                                  </SidebarMenuSubItem>
                                  <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/dashboard/aws/s3/lifecycle">
                                      <span>S33</span>
                                    </SidebarMenuSubButton>
                                  </SidebarMenuSubItem>
                                </SidebarMenuSub>
                              </CollapsibleContent>
                            </SidebarMenuSubItem>
                          )}
                        </Collapsible>

                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton href="/dashboard/aws/face-match">
                            <Eye className="w-4 h-4" />
                            <span>Face Match</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>

                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton href="/dashboard/aws/face-detection">
                            <Scan className="w-4 h-4" />
                            <span>Face Detection</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>

                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton href="/dashboard/aws/face-liveness">
                            <Shield className="w-4 h-4" />
                            <span>Face Liveness</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>

                        <Collapsible defaultOpen={openItems.includes('sns')}>
                          {({
                            open,
                            setOpen,
                          }: {
                            open: boolean;
                            setOpen: React.Dispatch<React.SetStateAction<boolean>>;
                          }) => (
                            <SidebarMenuSubItem>
                              <CollapsibleTrigger open={open} setOpen={setOpen}>
                                <SidebarMenuSubButton>
                                  <Bell className="w-4 h-4" />
                                  <span>Amazon SNS</span>
                                  <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                                </SidebarMenuSubButton>
                              </CollapsibleTrigger>
                              <CollapsibleContent open={open}>
                                <SidebarMenuSub className="ml-4">
                                  <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/dashboard/aws/sns/topics">
                                      <span>Topics</span>
                                    </SidebarMenuSubButton>
                                  </SidebarMenuSubItem>
                                  <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/dashboard/aws/sns/subscriptions">
                                      <span>Subscriptions</span>
                                    </SidebarMenuSubButton>
                                  </SidebarMenuSubItem>
                                </SidebarMenuSub>
                              </CollapsibleContent>
                            </SidebarMenuSubItem>
                          )}
                        </Collapsible>

                        <Collapsible defaultOpen={openItems.includes('sqs')}>
                          {({
                            open,
                            setOpen,
                          }: {
                            open: boolean;
                            setOpen: React.Dispatch<React.SetStateAction<boolean>>;
                          }) => (
                            <SidebarMenuSubItem>
                              <CollapsibleTrigger open={open} setOpen={setOpen}>
                                <SidebarMenuSubButton>
                                  <Server className="w-4 h-4" />
                                  <span>Amazon SQS</span>
                                  <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                                </SidebarMenuSubButton>
                              </CollapsibleTrigger>
                              <CollapsibleContent open={open}>
                                <SidebarMenuSub className="ml-4">
                                  <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/dashboard/aws/sqs/queues">
                                      <span>Queues</span>
                                    </SidebarMenuSubButton>
                                  </SidebarMenuSubItem>
                                  <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/dashboard/aws/sqs/dead-letter">
                                      <span>Dead Letter Queues</span>
                                    </SidebarMenuSubButton>
                                  </SidebarMenuSubItem>
                                </SidebarMenuSub>
                              </CollapsibleContent>
                            </SidebarMenuSubItem>
                          )}
                        </Collapsible>
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                )}
              </Collapsible>

              <SidebarMenuItem>
                <Link
                  href="/dashboard/azure"
                  className="group flex w-full items-center gap-2 rounded-md px-2 py-1 text-sm font-medium hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Cloud className="w-4 h-4" />
                  <span>Azure</span>
                </Link>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <Link
                  href="/dashboard/google-cloud"
                  className="group flex w-full items-center gap-2 rounded-md px-2 py-1 text-sm font-medium hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Cloud className="w-4 h-4" />
                  <span>Google Cloud</span>
                </Link>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Document Processing */}
        <SidebarGroup>
          <SidebarGroupLabel>DOCUMENT PROCESSING</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <Collapsible defaultOpen={openItems.includes('ocr')}>
                {({
                  open,
                  setOpen,
                }: {
                  open: boolean;
                  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
                }) => (
                  <SidebarMenuItem>
                    <CollapsibleTrigger open={open} setOpen={setOpen}>
                      <span className="flex items-center w-full px-2 py-1 cursor-pointer select-none">
                        <FileText className="w-4 h-4" />
                        <span className="ml-2">OCR</span>
                        <span className="ml-auto bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded">
                          2
                        </span>
                        <ChevronDown className="ml-2 h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                      </span>
                    </CollapsibleTrigger>
                    <CollapsibleContent open={open}>
                      <SidebarMenuSub>
                        <Collapsible defaultOpen={openItems.includes('kyc')}>
                          {({
                            open,
                            setOpen,
                          }: {
                            open: boolean;
                            setOpen: React.Dispatch<React.SetStateAction<boolean>>;
                          }) => (
                            <SidebarMenuSubItem>
                              <CollapsibleTrigger open={open} setOpen={setOpen}>
                                <SidebarMenuSubButton>
                                  <Shield className="w-4 h-4" />
                                  <span>KYC Documents</span>
                                  <ChevronDown className="ml-auto h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                                </SidebarMenuSubButton>
                              </CollapsibleTrigger>
                              <CollapsibleContent open={open}>
                                <SidebarMenuSub className="ml-4">
                                  <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/dashboard/ocr/kyc/passport">
                                      <span>Passport</span>
                                    </SidebarMenuSubButton>
                                  </SidebarMenuSubItem>
                                  <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/dashboard/ocr/kyc/drivers-license">
                                      <span>Driver&apos;s License</span>
                                    </SidebarMenuSubButton>
                                  </SidebarMenuSubItem>
                                  <SidebarMenuSubItem>
                                    <SidebarMenuSubButton href="/dashboard/ocr/kyc/national-id">
                                      <span>National ID</span>
                                    </SidebarMenuSubButton>
                                  </SidebarMenuSubItem>
                                </SidebarMenuSub>
                              </CollapsibleContent>
                            </SidebarMenuSubItem>
                          )}
                        </Collapsible>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton href="/dashboard/ocr/general">
                            <FileText className="w-4 h-4" />
                            <span>General OCR</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                )}
              </Collapsible>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Communication */}
        <SidebarGroup>
          <SidebarGroupLabel>COMMUNICATION</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <Collapsible defaultOpen={openItems.includes('notifications')}>
                {({
                  open,
                  setOpen,
                }: {
                  open: boolean;
                  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
                }) => (
                  <SidebarMenuItem>
                    <CollapsibleTrigger open={open} setOpen={setOpen}>
                      <span className="flex items-center w-full px-2 py-1 cursor-pointer select-none">
                        <Bell className="w-4 h-4" />
                        <span className="ml-2">Notifications</span>
                        <span className="ml-auto bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded">
                          3
                        </span>
                        <ChevronDown className="ml-2 h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                      </span>
                    </CollapsibleTrigger>
                    <CollapsibleContent open={open}>
                      <SidebarMenuSub>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton href="/dashboard/notifications/email">
                            <span>Email</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton href="/dashboard/notifications/sms">
                            <span>SMS</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton href="/dashboard/notifications/push">
                            <span>Push Notifications</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                )}
              </Collapsible>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {/* Data & Storage */}
        <SidebarGroup>
          <SidebarGroupLabel>DATA & STORAGE</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <Collapsible defaultOpen={openItems.includes('database')}>
                {({
                  open,
                  setOpen,
                }: {
                  open: boolean;
                  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
                }) => (
                  <SidebarMenuItem>
                    <CollapsibleTrigger open={open} setOpen={setOpen}>
                      <span className="flex items-center w-full px-2 py-1 cursor-pointer select-none">
                        <Database className="w-4 h-4" />
                        <span className="ml-2">Database</span>
                        <span className="ml-auto bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded">
                          2
                        </span>
                        <ChevronDown className="ml-2 h-4 w-4 transition-transform group-data-[state=open]:rotate-180" />
                      </span>
                    </CollapsibleTrigger>
                    <CollapsibleContent open={open}>
                      <SidebarMenuSub>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton href="/dashboard/database/users">
                            <Users className="w-4 h-4" />
                            <span>User Management</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                        <SidebarMenuSubItem>
                          <SidebarMenuSubButton href="/dashboard/database/analytics">
                            <span>Analytics</span>
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </SidebarMenuItem>
                )}
              </Collapsible>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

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
