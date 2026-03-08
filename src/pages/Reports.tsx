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

  return (
    <div className="flex min-h-screen bg-[hsl(220_40%_6%)]">
      <div className="hidden md:block">
        <DashboardSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      </div>
      <div className="flex-1 flex flex-col min-h-screen pb-16 md:pb-0">
        <TopBar onToggleSidebar={() => setSidebarCollapsed(!sidebarCollapsed)} />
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
