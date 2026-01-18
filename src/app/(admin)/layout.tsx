"use client";

import { AdminGuard } from "@/components/providers/admin-guard";
import { AdminSidebar } from "@/modules/admin/components/AdminSidebar";
import { AdminHeader } from "@/modules/admin/components/AdminHeader";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import SettingsDialog from "@/modules/dashboard/components/SettingsDialog";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminGuard>
      <SidebarProvider>
        <AdminSidebar />
        <SidebarInset>
          <AdminHeader />
          <main className="flex-1 space-y-4 p-4 pt-6">
            {children}
          </main>
        </SidebarInset>
        <SettingsDialog />
      </SidebarProvider>
    </AdminGuard>
  );
}