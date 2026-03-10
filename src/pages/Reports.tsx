import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import MobileBottomNav from "@/components/dashboard/MobileBottomNav";
import TopBar from "@/components/dashboard/TopBar";
import ReportsFilterBar from "@/components/reports/ReportsFilterBar";
import ReportsKPIRow from "@/components/reports/ReportsKPIRow";
import ReportsCharts from "@/components/reports/ReportsCharts";
import ReportsTables from "@/components/reports/ReportsTables";

const Reports = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[hsl(220_40%_6%)]">
      <div className="hidden md:block">
        <DashboardSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      </div>
      {mobileSidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setMobileSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 z-50 md:hidden">
            <DashboardSidebar collapsed={false} onToggle={() => setMobileSidebarOpen(false)} />
          </div>
        </>
      )}
      <div className="flex-1 flex flex-col min-h-screen pb-16 md:pb-0">
        <TopBar onToggleSidebar={() => setMobileSidebarOpen(true)} />
        <main className="flex-1 p-4 lg:p-6 space-y-6 overflow-auto">
          <ReportsFilterBar />
          <ReportsKPIRow />
          <ReportsCharts />
          <ReportsTables />
        </main>
      </div>
      <MobileBottomNav />
    </div>
  );
};

export default Reports;
