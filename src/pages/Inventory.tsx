import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import MobileBottomNav from "@/components/dashboard/MobileBottomNav";
import TopBar from "@/components/dashboard/TopBar";
import { Warehouse, Tag, AlertTriangle, ArrowLeftRight } from "lucide-react";
import { motion } from "framer-motion";
import CentralWarehouseTab from "@/components/inventory/CentralWarehouseTab";
import BranchStockTab from "@/components/inventory/BranchStockTab";
import StockTransfersTab from "@/components/inventory/StockTransfersTab";
import PurchaseOrdersTab from "@/components/inventory/PurchaseOrdersTab";

const tabs = ["Central Warehouse", "Branch Stock", "Stock Transfers", "Purchase Orders"];

const summaryCards = [
  { label: "Central Warehouse Value", value: "LKR 12.4M", icon: Warehouse, color: "text-blue-400", bgColor: "bg-blue-500/10" },
  { label: "Total SKUs", value: "248", icon: Tag, color: "text-purple-400", bgColor: "bg-purple-500/10" },
  { label: "Low Stock Alerts", value: "12", icon: AlertTriangle, color: "text-red-400", bgColor: "bg-red-500/10", pulse: true },
  { label: "Pending Transfers", value: "3", icon: ArrowLeftRight, color: "text-orange-400", bgColor: "bg-orange-500/10" },
];

const Inventory = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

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
          {/* Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {summaryCards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="dash-card p-4"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg ${card.bgColor} flex items-center justify-center`}>
                    <card.icon size={20} className={card.color} />
                  </div>
                  {card.pulse && (
                    <span className="relative flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
                    </span>
                  )}
                </div>
                <p className="text-pos-muted text-xs">{card.label}</p>
                <p className="text-white text-xl font-bold tabular-nums mt-1">{card.value}</p>
              </motion.div>
            ))}
          </div>

          {/* Tab Bar */}
          <div className="flex gap-1 overflow-x-auto border-b border-[hsl(216_44%_24%)] pb-0">
            {tabs.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-colors border-b-2 -mb-[1px] ${
                  activeTab === i
                    ? "border-pos-accent text-white"
                    : "border-transparent text-gray-500 hover:text-gray-300"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 0 && <CentralWarehouseTab />}
          {activeTab === 1 && <BranchStockTab />}
          {activeTab === 2 && <StockTransfersTab />}
          {activeTab === 3 && <PurchaseOrdersTab />}
        </main>
      </div>
      <MobileBottomNav />
    </div>
  );
};

export default Inventory;
