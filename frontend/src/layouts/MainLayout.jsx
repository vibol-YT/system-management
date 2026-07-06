import { Outlet } from "react-router-dom";
import { SidebarProvider } from "@/components/ui/sidebar";

import AppSidebar from "@/components/Sidebar";
import Header from "@/components/Header";

export default function MainLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />

      <div className="flex flex-1 flex-col min-h-screen">
        <Header />

        <main className="flex-1 bg-slate-50 p-6">
          <Outlet />
        </main>
      </div>
    </SidebarProvider>
  );
}