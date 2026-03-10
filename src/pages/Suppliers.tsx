import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import MobileBottomNav from "@/components/dashboard/MobileBottomNav";
import TopBar from "@/components/dashboard/TopBar";
import { Search, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { suppliers as supplierData } from "@/data/supplierData";
import SupplierCards from "@/components/suppliers/SupplierCards";
import SupplierFormModal from "@/components/suppliers/SupplierFormModal";
import PurchaseOrdersTab from "@/components/suppliers/PurchaseOrdersTab";
import ReceivingLogTab from "@/components/suppliers/ReceivingLogTab";
import type { Supplier } from "@/data/supplierData";

const tabs = ["Suppliers", "Purchase Orders", "Receiving Log"];

const Suppliers = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editSupplier, setEditSupplier] = useState<Supplier | null>(null);

  const filtered = supplierData.filter(s =>
    !search || s.companyName.toLowerCase().includes(search.toLowerCase()) || s.contactPerson.toLowerCase().includes(search.toLowerCase())
  );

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
        <main className="flex-1 p-4 lg:p-6 space-y-5 overflow-auto">
          <div className="flex items-center justify-between">
            <h1 className="text-white text-xl font-bold">Suppliers & Purchase Orders</h1>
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

          {/* Tab 1: Suppliers */}
          {activeTab === 0 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
                <div className="relative">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                    placeholder="Search suppliers..."
                    className="pl-9 pr-3 py-2 bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg text-white text-sm w-64 focus:border-pos-accent outline-none"
                  />
                </div>
                <button
                  onClick={() => { setEditSupplier(null); setShowModal(true); }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-pos-accent to-pos-accent-end text-white text-sm font-medium hover:opacity-90 transition-opacity"
                >
                  <Plus size={16} /> Add Supplier
                </button>
              </div>
              <SupplierCards suppliers={filtered} onEdit={(s) => { setEditSupplier(s); setShowModal(true); }} />
            </motion.div>
          )}

          {/* Tab 2: Purchase Orders */}
          {activeTab === 1 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <PurchaseOrdersTab />
            </motion.div>
          )}

          {/* Tab 3: Receiving Log */}
          {activeTab === 2 && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <ReceivingLogTab />
            </motion.div>
          )}
        </main>
      </div>
      <MobileBottomNav />

      <SupplierFormModal
        open={showModal}
        onClose={() => setShowModal(false)}
        supplier={editSupplier}
      />
    </div>
  );
};

export default Suppliers;
