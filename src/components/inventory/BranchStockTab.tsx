import { useState } from "react";
import { inventoryProducts } from "@/data/inventoryData";
import { Search } from "lucide-react";

const branchOptions = [
  { key: "branch1Qty" as const, label: "Branch 01 · Colombo", color: "border-red-500 bg-red-500/10 text-red-400", ring: "ring-red-500/30" },
  { key: "branch2Qty" as const, label: "Branch 02 · Kandy", color: "border-blue-500 bg-blue-500/10 text-blue-400", ring: "ring-blue-500/30" },
  { key: "branch3Qty" as const, label: "Branch 03 · Galle", color: "border-green-500 bg-green-500/10 text-green-400", ring: "ring-green-500/30" },
];

const barColor = (qty: number, reorder: number) => {
  const pct = Math.min((qty / Math.max(reorder * 2, 1)) * 100, 100);
  if (pct > 60) return "bg-green-500";
  if (pct > 30) return "bg-orange-500";
  return "bg-red-500";
};

const BranchStockTab = () => {
  const [selectedBranch, setSelectedBranch] = useState(0);
  const [search, setSearch] = useState("");
  const branch = branchOptions[selectedBranch];
  const qtyKey = branch.key;

  const filtered = inventoryProducts.filter((p) =>
    !search || p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-4">
      {/* Branch Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {branchOptions.map((b, i) => (
          <button
            key={b.key}
            onClick={() => setSelectedBranch(i)}
            className={`p-4 rounded-xl border-2 text-left transition-all ${
              selectedBranch === i ? `${b.color} ring-2 ${b.ring}` : "border-[hsl(216_44%_24%)] text-gray-500 hover:text-gray-300 bg-pos-card"
            }`}
          >
            <p className="font-semibold text-sm">{b.label}</p>
            <p className="text-xs mt-1 opacity-70">{inventoryProducts.reduce((s, p) => s + p[b.key], 0)} total units</p>
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search products..."
          className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-pos-bg border border-[hsl(216_44%_24%)] text-white text-sm focus:outline-none focus:border-pos-accent"
        />
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-[hsl(216_44%_24%)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[hsl(216_44%_18%)] text-gray-400 text-xs">
              <th className="text-left px-4 py-3">Product</th>
              <th className="text-left px-4 py-3 hidden md:table-cell">Category</th>
              <th className="text-center px-3 py-3">Stock</th>
              <th className="text-center px-3 py-3">Health</th>
              <th className="text-center px-3 py-3 hidden md:table-cell">Reorder</th>
              <th className="text-center px-3 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, idx) => {
              const qty = p[qtyKey];
              const pct = Math.min((qty / Math.max(p.reorderLevel * 2, 1)) * 100, 100);
              return (
                <tr key={p.id} className={`${idx % 2 === 0 ? "bg-pos-card" : "bg-pos-bg"} hover:bg-[hsl(219_38%_16%)] transition-colors`}>
                  <td className="px-4 py-3">
                    <p className="text-white font-medium">{p.name}</p>
                    <p className="text-gray-500 text-[11px]">{p.sku}</p>
                  </td>
                  <td className="px-4 py-3 text-gray-400 hidden md:table-cell">{p.category}</td>
                  <td className="px-3 py-3 text-center text-white font-semibold tabular-nums">{qty}</td>
                  <td className="px-3 py-3">
                    <div className="w-full max-w-[80px] mx-auto h-2 rounded-full bg-pos-bg overflow-hidden">
                      <div className={`h-full rounded-full ${barColor(qty, p.reorderLevel)} transition-all`} style={{ width: `${pct}%` }} />
                    </div>
                  </td>
                  <td className="px-3 py-3 text-center text-gray-400 tabular-nums hidden md:table-cell">{p.reorderLevel}</td>
                  <td className="px-3 py-3 text-center">
                    {qty <= p.reorderLevel && (
                      <button className="px-3 py-1 rounded-lg border border-orange-500/30 text-orange-400 text-xs hover:bg-orange-500/10 transition-colors">
                        Request Restock
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BranchStockTab;
