import { stockTransfers } from "@/data/inventoryData";
import { ArrowRight, Eye, CheckCircle2, XCircle } from "lucide-react";

const statusStyle: Record<string, string> = {
  Pending: "bg-orange-500/15 text-orange-400",
  "In Transit": "bg-blue-500/15 text-blue-400 animate-pulse",
  Received: "bg-green-500/15 text-green-400",
};

const branchBadge = (name: string) => {
  if (name.includes("01") || name === "Central") return "bg-gray-500/15 text-gray-300";
  if (name.includes("02")) return "bg-blue-500/15 text-blue-400";
  if (name.includes("03")) return "bg-green-500/15 text-green-400";
  return "bg-red-500/15 text-red-400";
};

const StockTransfersTab = () => (
  <div className="overflow-x-auto rounded-xl border border-[hsl(216_44%_24%)]">
    <table className="w-full text-sm">
      <thead>
        <tr className="bg-[hsl(216_44%_18%)] text-gray-400 text-xs">
          <th className="text-left px-4 py-3">Transfer #</th>
          <th className="text-left px-4 py-3 hidden sm:table-cell">Date</th>
          <th className="text-left px-4 py-3">Route</th>
          <th className="text-center px-3 py-3 hidden md:table-cell">Products</th>
          <th className="text-center px-3 py-3 hidden md:table-cell">Qty</th>
          <th className="text-center px-3 py-3">Status</th>
          <th className="text-center px-3 py-3">Actions</th>
        </tr>
      </thead>
      <tbody>
        {stockTransfers.map((t, idx) => (
          <tr key={t.id} className={`${idx % 2 === 0 ? "bg-pos-card" : "bg-pos-bg"} hover:bg-[hsl(219_38%_16%)] transition-colors`}>
            <td className="px-4 py-3 text-white font-medium">{t.transferNo}</td>
            <td className="px-4 py-3 text-gray-400 hidden sm:table-cell">{t.date}</td>
            <td className="px-4 py-3">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${branchBadge(t.from)}`}>{t.from}</span>
                <ArrowRight size={12} className="text-gray-500" />
                <span className={`px-2 py-0.5 rounded text-[11px] font-semibold ${branchBadge(t.to)}`}>{t.to}</span>
              </div>
            </td>
            <td className="px-3 py-3 text-center text-gray-400 tabular-nums hidden md:table-cell">{t.productCount}</td>
            <td className="px-3 py-3 text-center text-white font-semibold tabular-nums hidden md:table-cell">{t.totalQty}</td>
            <td className="px-3 py-3 text-center">
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusStyle[t.status]}`}>{t.status}</span>
            </td>
            <td className="px-3 py-3">
              <div className="flex items-center justify-center gap-1">
                <button className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-pos-bg transition-colors" title="View Details"><Eye size={14} /></button>
                {t.status === "In Transit" && <button className="p-1.5 rounded-lg text-green-500 hover:bg-green-500/10 transition-colors" title="Mark Received"><CheckCircle2 size={14} /></button>}
                {t.status === "Pending" && <button className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10 transition-colors" title="Cancel"><XCircle size={14} /></button>}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default StockTransfersTab;
