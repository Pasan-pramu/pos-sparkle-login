import { useState, useMemo } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import MobileBottomNav from "@/components/dashboard/MobileBottomNav";
import TopBar from "@/components/dashboard/TopBar";
import CustomerDetailPanel from "@/components/customers/CustomerDetailPanel";
import CustomerFormModal from "@/components/customers/CustomerFormModal";
import { customersData as initialData, CustomerData } from "@/data/customerData";
import { Search, Plus, Users, ShoppingBag, CreditCard, Star, Eye, Pencil, MoreHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const tierColors: Record<string, string> = { Retail: "#2E75B6", Wholesale: "#9333EA" };

const getRelativeTime = (dateStr: string) => {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  return `${days}d ago`;
};

const Customers = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [customers, setCustomers] = useState<CustomerData[]>(initialData);
  const [search, setSearch] = useState("");
  const [tierFilter, setTierFilter] = useState("All");
  const [branchFilter, setBranchFilter] = useState("All");
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerData | null>(null);
  const [detailOpen, setDetailOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editCustomer, setEditCustomer] = useState<CustomerData | null>(null);

  const filtered = useMemo(() => {
    return customers.filter(c => {
      const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.phone.includes(search);
      const matchTier = tierFilter === "All" || c.tier === tierFilter;
      const matchBranch = branchFilter === "All" || c.preferredBranch === branchFilter;
      return matchSearch && matchTier && matchBranch;
    });
  }, [customers, search, tierFilter, branchFilter]);

  const stats = useMemo(() => ({
    total: customers.length,
    activeMonth: customers.filter(c => { const d = new Date(c.lastPurchase); const now = new Date(); return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear(); }).length,
    creditAccounts: customers.filter(c => c.creditEnabled).length,
    loyaltyMembers: customers.filter(c => c.loyaltyEnrolled).length,
  }), [customers]);

  const handleView = (c: CustomerData) => { setSelectedCustomer(c); setDetailOpen(true); };
  const handleEdit = (c: CustomerData) => { setEditCustomer(c); setModalOpen(true); };
  const handleAdd = () => { setEditCustomer(null); setModalOpen(true); };
  const handleSave = (c: CustomerData) => {
    setCustomers(prev => {
      const exists = prev.find(x => x.id === c.id);
      if (exists) return prev.map(x => x.id === c.id ? c : x);
      return [c, ...prev];
    });
    toast.success(editCustomer ? "Customer updated" : "Customer added");
  };

  const initials = (name: string) => name.split(" ").map(n => n[0]).join("").substring(0, 2);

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
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h1 className="text-white text-xl font-bold">Customers</h1>
              <div className="flex items-center gap-4 mt-1 flex-wrap">
                {[
                  { label: "Total", value: stats.total, icon: Users, color: "text-pos-accent" },
                  { label: "Active This Month", value: stats.activeMonth, icon: ShoppingBag, color: "text-green-400" },
                  { label: "Credit Accounts", value: stats.creditAccounts, icon: CreditCard, color: "text-orange-400" },
                  { label: "Loyalty Members", value: stats.loyaltyMembers, icon: Star, color: "text-yellow-400" },
                ].map(s => (
                  <span key={s.label} className="flex items-center gap-1.5 text-xs text-pos-muted">
                    <s.icon size={12} className={s.color} />
                    <span className="text-white font-medium tabular-nums">{s.value}</span> {s.label}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input value={search} onChange={e => setSearch(e.target.value)} className="bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg pl-9 pr-3 py-2 text-white text-sm w-48 focus:outline-none focus:border-pos-accent" placeholder="Search customers..." />
              </div>
              <select value={tierFilter} onChange={e => setTierFilter(e.target.value)} className="bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-pos-accent">
                <option>All</option>
                <option>Retail</option>
                <option>Wholesale</option>
              </select>
              <select value={branchFilter} onChange={e => setBranchFilter(e.target.value)} className="bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-pos-accent">
                <option>All</option>
                <option>Branch 01</option>
                <option>Branch 02</option>
                <option>Branch 03</option>
              </select>
              <button onClick={handleAdd} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-pos-accent to-pos-accent-end text-white text-sm font-medium hover:opacity-90 transition-opacity glow-btn">
                <Plus size={16} /> Add Customer
              </button>
            </div>
          </div>

          {/* Table */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <div className="overflow-x-auto rounded-xl border border-[hsl(216_44%_24%)]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[hsl(216_44%_24%)]">
                    <th className="text-left p-3 text-gray-300 font-medium">Customer</th>
                    <th className="text-left p-3 text-gray-300 font-medium hidden md:table-cell">Tier</th>
                    <th className="text-right p-3 text-gray-300 font-medium">Purchases</th>
                    <th className="text-center p-3 text-gray-300 font-medium hidden lg:table-cell">Visits</th>
                    <th className="text-right p-3 text-gray-300 font-medium hidden lg:table-cell">Loyalty</th>
                    <th className="text-right p-3 text-gray-300 font-medium hidden xl:table-cell">Credit</th>
                    <th className="text-left p-3 text-gray-300 font-medium hidden xl:table-cell">Last Purchase</th>
                    <th className="text-left p-3 text-gray-300 font-medium hidden lg:table-cell">Branch</th>
                    <th className="text-center p-3 text-gray-300 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((customer, i) => {
                    const tc = tierColors[customer.tier];
                    return (
                      <tr
                        key={customer.id}
                        className={`border-b border-[hsl(216_44%_24%/0.5)] hover:border-l-2 hover:border-l-pos-accent hover:bg-[hsl(219_38%_20%)] transition-all cursor-pointer ${
                          i % 2 === 0 ? "bg-pos-card" : "bg-[hsl(220_40%_8%)]"
                        }`}
                        onClick={() => handleView(customer)}
                      >
                        <td className="p-3">
                          <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0" style={{ backgroundColor: `${tc}30`, border: `2px solid ${tc}` }}>
                              {initials(customer.name)}
                            </div>
                            <div>
                              <p className="text-white font-medium text-sm">{customer.name}</p>
                              <p className="text-pos-muted text-xs">{customer.phone}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-3 hidden md:table-cell">
                          <span className="text-xs px-2 py-0.5 rounded-full font-medium" style={{ backgroundColor: `${tc}20`, color: tc, border: `1px solid ${tc}40` }}>
                            {customer.tier}
                          </span>
                        </td>
                        <td className="p-3 text-right text-white font-medium tabular-nums">
                          LKR {customer.totalPurchases.toLocaleString()}
                        </td>
                        <td className="p-3 text-center text-gray-300 tabular-nums hidden lg:table-cell">{customer.visitCount}</td>
                        <td className="p-3 text-right hidden lg:table-cell">
                          <span className="flex items-center justify-end gap-1 text-yellow-400 text-xs tabular-nums">
                            <Star size={12} /> {customer.loyaltyPoints.toLocaleString()}
                          </span>
                        </td>
                        <td className="p-3 text-right hidden xl:table-cell">
                          {customer.creditBalance > 0 ? (
                            <span className="text-orange-400 text-xs font-medium tabular-nums">LKR {customer.creditBalance.toLocaleString()}</span>
                          ) : (
                            <span className="text-gray-600 text-xs">—</span>
                          )}
                        </td>
                        <td className="p-3 hidden xl:table-cell">
                          <span className="text-pos-muted text-xs">{getRelativeTime(customer.lastPurchase)}</span>
                        </td>
                        <td className="p-3 hidden lg:table-cell">
                          <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ backgroundColor: `${customer.branchColor}20`, color: customer.branchColor, border: `1px solid ${customer.branchColor}30` }}>
                            {customer.preferredBranch}
                          </span>
                        </td>
                        <td className="p-3" onClick={e => e.stopPropagation()}>
                          <div className="flex items-center justify-center gap-1">
                            <button onClick={() => handleView(customer)} className="p-1.5 rounded-lg text-gray-400 hover:text-pos-accent hover:bg-pos-accent/10 transition-colors">
                              <Eye size={15} />
                            </button>
                            <button onClick={() => handleEdit(customer)} className="p-1.5 rounded-lg text-gray-400 hover:text-purple-400 hover:bg-purple-400/10 transition-colors">
                              <Pencil size={15} />
                            </button>
                            <button className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[hsl(216_44%_24%)] transition-colors">
                              <MoreHorizontal size={15} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {filtered.length === 0 && (
                <div className="py-16 text-center text-pos-muted">
                  <Users size={40} className="mx-auto mb-3 opacity-40" />
                  <p>No customers found</p>
                </div>
              )}
            </div>
          </motion.div>
        </main>
      </div>
      <MobileBottomNav />
      <CustomerDetailPanel customer={selectedCustomer} open={detailOpen} onClose={() => setDetailOpen(false)} />
      <CustomerFormModal open={modalOpen} onClose={() => { setModalOpen(false); setEditCustomer(null); }} customer={editCustomer} onSave={handleSave} />
    </div>
  );
};

export default Customers;
