import { useState } from "react";
import { purchaseOrdersFull, suppliers } from "@/data/supplierData";
import { motion } from "framer-motion";
import { Search, Plus, Clock, Truck, CheckCircle2, DollarSign, Eye, PackageCheck, XCircle } from "lucide-react";
import PODetailPanel from "./PODetailPanel";
import NewPOModal from "./NewPOModal";

const statusStyle: Record<string, string> = {
  Draft: "bg-gray-500/15 text-gray-400",
  "Sent to Supplier": "bg-blue-500/15 text-blue-400 animate-pulse",
  Confirmed: "bg-purple-500/15 text-purple-400",
  "In Transit": "bg-orange-500/15 text-orange-400",
  Received: "bg-green-500/15 text-green-400",
  Cancelled: "bg-red-500/15 text-red-400",
};

const statusFilters = ["All", "Draft", "Sent to Supplier", "Confirmed", "In Transit", "Received", "Cancelled"];

const PurchaseOrdersTab = () => {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [supplierFilter, setSupplierFilter] = useState("All");
  const [selectedPO, setSelectedPO] = useState<string | null>(null);
  const [showNewPO, setShowNewPO] = useState(false);

  const filtered = purchaseOrdersFull.filter(po => {
    if (statusFilter !== "All" && po.status !== statusFilter) return false;
    if (supplierFilter !== "All" && po.supplierName !== supplierFilter) return false;
    if (search && !po.poNumber.toLowerCase().includes(search.toLowerCase()) && !po.supplierName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const pendingCount = purchaseOrdersFull.filter(p => p.status === "Draft" || p.status === "Sent to Supplier").length;
  const inTransitCount = purchaseOrdersFull.filter(p => p.status === "In Transit").length;
  const receivedCount = purchaseOrdersFull.filter(p => p.status === "Received").length;
  const totalSpend = purchaseOrdersFull.filter(p => p.status !== "Cancelled").reduce((s, p) => s + p.totalAmount, 0);

  const summaryCards = [
    { label: "Pending Orders", value: pendingCount, icon: Clock, color: "text-orange-400", bg: "bg-orange-500/10" },
    { label: "In Transit", value: inTransitCount, icon: Truck, color: "text-blue-400", bg: "bg-blue-500/10" },
    { label: "Received (Month)", value: receivedCount, icon: CheckCircle2, color: "text-green-400", bg: "bg-green-500/10" },
    { label: "Total Spend", value: `LKR ${(totalSpend / 1000).toFixed(0)}K`, icon: DollarSign, color: "text-white", bg: "bg-[hsl(220_40%_14%)]" },
  ];

  const selectedPOData = purchaseOrdersFull.find(p => p.id === selectedPO);

  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-4"
          >
            <div className={`w-9 h-9 rounded-lg ${c.bg} flex items-center justify-center mb-3`}>
              <c.icon size={18} className={c.color} />
            </div>
            <p className="text-gray-400 text-xs">{c.label}</p>
            <p className="text-white text-xl font-bold tabular-nums mt-0.5">{c.value}</p>
          </motion.div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
        <div className="flex flex-wrap gap-2 items-center">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search POs..."
              className="pl-9 pr-3 py-2 bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg text-white text-sm w-48 focus:border-pos-accent outline-none"
            />
          </div>
          <select
            value={supplierFilter}
            onChange={e => setSupplierFilter(e.target.value)}
            className="bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-gray-300 text-sm outline-none"
          >
            <option value="All">All Suppliers</option>
            {suppliers.map(s => <option key={s.id} value={s.companyName}>{s.companyName}</option>)}
          </select>
          <select
            value={statusFilter}
            onChange={e => setStatusFilter(e.target.value)}
            className="bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-gray-300 text-sm outline-none"
          >
            {statusFilters.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <button
          onClick={() => setShowNewPO(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-pos-accent to-pos-accent-end text-white text-sm font-medium hover:opacity-90 transition-opacity"
        >
          <Plus size={16} /> New Purchase Order
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-[hsl(216_44%_24%)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[hsl(216_44%_18%)] text-gray-400 text-xs">
              <th className="text-left px-4 py-3">PO #</th>
              <th className="text-left px-4 py-3">Date</th>
              <th className="text-left px-4 py-3 hidden md:table-cell">Supplier</th>
              <th className="text-center px-3 py-3 hidden md:table-cell">Products</th>
              <th className="text-right px-4 py-3">Total</th>
              <th className="text-center px-3 py-3">Status</th>
              <th className="text-left px-4 py-3 hidden lg:table-cell">Expected</th>
              <th className="text-center px-3 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((po, idx) => (
              <tr
                key={po.id}
                className={`${idx % 2 === 0 ? "bg-pos-card" : "bg-[hsl(220_40%_6%)]"} hover:bg-[hsl(219_38%_16%)] transition-colors cursor-pointer`}
                onClick={() => setSelectedPO(po.id)}
              >
                <td className="px-4 py-3 text-white font-medium">{po.poNumber}</td>
                <td className="px-4 py-3 text-gray-400">{po.date}</td>
                <td className="px-4 py-3 text-gray-300 hidden md:table-cell">{po.supplierName}</td>
                <td className="px-3 py-3 text-center hidden md:table-cell">
                  <span className="bg-blue-500/15 text-blue-400 px-2 py-0.5 rounded-full text-[10px] font-semibold">
                    {po.products.length} items
                  </span>
                </td>
                <td className="px-4 py-3 text-right text-white font-semibold tabular-nums">LKR {po.totalAmount.toLocaleString()}</td>
                <td className="px-3 py-3 text-center">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusStyle[po.status]}`}>
                    {po.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-gray-400 hidden lg:table-cell">{po.expectedDelivery}</td>
                <td className="px-3 py-3 text-center" onClick={e => e.stopPropagation()}>
                  <div className="flex items-center justify-center gap-1">
                    <button
                      onClick={() => setSelectedPO(po.id)}
                      className="p-1.5 rounded text-gray-400 hover:text-blue-400 hover:bg-blue-500/10 transition-colors"
                      title="View Details"
                    >
                      <Eye size={14} />
                    </button>
                    {po.status === "In Transit" && (
                      <button className="p-1.5 rounded text-gray-400 hover:text-green-400 hover:bg-green-500/10 transition-colors" title="Mark Received">
                        <PackageCheck size={14} />
                      </button>
                    )}
                    {po.status === "Draft" && (
                      <button className="p-1.5 rounded text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors" title="Cancel">
                        <XCircle size={14} />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detail Panel */}
      {selectedPOData && (
        <PODetailPanel po={selectedPOData} onClose={() => setSelectedPO(null)} />
      )}

      {/* New PO Modal */}
      <NewPOModal open={showNewPO} onClose={() => setShowNewPO(false)} />
    </div>
  );
};

export default PurchaseOrdersTab;
