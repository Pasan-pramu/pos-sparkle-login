import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import TopBar from "@/components/dashboard/TopBar";
import KPICards from "@/components/dashboard/KPICards";
import BranchOverview from "@/components/dashboard/BranchOverview";
import ChartsSection from "@/components/dashboard/ChartsSection";
import RecentInvoices from "@/components/dashboard/RecentInvoices";
import MobileBottomNav from "@/components/dashboard/MobileBottomNav";

const Dashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[hsl(220_40%_6%)]">
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <DashboardSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileSidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setMobileSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 z-50 md:hidden">
            <DashboardSidebar collapsed={false} onToggle={() => setMobileSidebarOpen(false)} />
          </div>
        </>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen pb-16 md:pb-0">
        <TopBar onToggleSidebar={() => setMobileSidebarOpen(true)} />

        <main className="flex-1 p-4 lg:p-6 space-y-6 overflow-auto">
          <KPICards />
          <BranchOverview />
          <ChartsSection />
          <RecentInvoices />
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <MobileBottomNav />
    </div>
  );
};

export default Dashboard;
