
import React from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  LayoutDashboard,
  Shield,
  FileCheck,
  Activity,
  Settings,
  Plus,
  Eye,
  Archive } from
"lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger } from
"@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

const navigationItems = [
{
  title: "Dashboard",
  url: createPageUrl("Dashboard"),
  icon: LayoutDashboard
},
{
  title: "Issue Credential",
  url: createPageUrl("IssueCredential"),
  icon: Plus
},
{
  title: "Manage Credentials",
  url: createPageUrl("ManageCredentials"),
  icon: Archive
},
{
  title: "Verification Logs",
  url: createPageUrl("VerificationLogs"),
  icon: Eye
},
{
  title: "Audit & Health",
  url: createPageUrl("AuditHealth"),
  icon: Activity
}];


const quickActions = [
{
  title: "Issue New",
  url: createPageUrl("IssueCredential"),
  icon: Plus,
  color: "bg-blue-600 hover:bg-blue-700"
},
{
  title: "Verify",
  url: createPageUrl("VerificationLogs"),
  icon: Shield,
  color: "bg-emerald-600 hover:bg-emerald-700"
},
{
  title: "Manage",
  url: createPageUrl("ManageCredentials"),
  icon: FileCheck,
  color: "bg-purple-600 hover:bg-purple-700"
}];

const pageTitles = {
  "Dashboard": "Dashboard", // Added for completeness, though not explicitly in outline, good practice.
  "IssueCredential": "Issue Credential",
  "ManageCredentials": "Manage Credentials",
  "VerificationLogs": "Verification Logs",
  "AuditHealth": "Audit & Health"
};

export default function Layout({ children, currentPageName }) {
  const location = useLocation();

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-slate-50">
        <Sidebar className="border-r border-slate-200 bg-white">
          <SidebarHeader className="border-b border-slate-200 p-6">
            <div className="flex flex-col gap-2">
              <img 
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/ae00f80ae_Stream.png" 
                alt="Stream Logo" 
                className="h-12 w-auto object-contain self-start" 
                style={{ aspectRatio: '582/183' }}
              />
              <div>
                <p className="text-slate-700 text-sm font-medium">Digital Acceptance Platform</p>
                <p className="text-sm text-slate-500 font-medium">V1.113</p>
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-4">
            <SidebarGroup>
              <SidebarGroupLabel className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 py-2">
                Navigation
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-1">
                  {navigationItems.map((item) =>
                  <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                      asChild
                      className={`transition-all duration-200 rounded-lg ${
                      location.pathname === item.url ?
                      'bg-blue-50 text-blue-700 border border-blue-200' :
                      'hover:bg-slate-50 hover:text-slate-900'}`
                      }>

                        <Link to={item.url} className="flex items-center gap-3 px-3 py-2.5">
                          <item.icon className="w-5 h-5" />
                          <span className="font-medium">{item.title}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        <main className="flex-1 flex flex-col">
          <header className="bg-white border-b border-slate-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <SidebarTrigger className="md:hidden hover:bg-slate-100 p-2 rounded-lg transition-colors duration-200" />
                <div>
                  <h1 className="text-2xl font-bold text-slate-900">
                    {pageTitles[currentPageName] || currentPageName}
                  </h1>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                {quickActions.map((action) =>
                <Link key={action.title} to={action.url}>
                    <Button
                    size="sm"
                    className={`${action.color} text-white font-medium transition-all duration-200 shadow-sm hover:shadow-md`}>

                      <action.icon className="w-4 h-4 mr-2" />
                      {action.title}
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-auto bg-slate-50">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>);

}
