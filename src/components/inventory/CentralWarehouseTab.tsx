import { useState } from "react";
import { Search, ChevronDown, ChevronRight, ArrowLeftRight } from "lucide-react";
import { inventoryProducts, categories, brands } from "@/data/inventoryData";
import TransferDrawer from "./TransferDrawer";

const statusPill = (centralQty: number, reorder: number) => {
  if (centralQty === 0) return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-red-500/20 text-red-400 shadow-[0_0_8px_hsl(0_70%_50%/0.3)]">Out</span>;
  if (centralQty <= reorder) return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-orange-500/20 text-orange-400">Low Stock</span>;
  return <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-green-500/20 text-green-400">In Stock</span>;
};

const BranchBadge = ({ qty, color }: { qty: number; color: string }) => (
  <span className={`inline-flex items-center justify-center min-w-[28px] px-1.5 py-0.5 rounded text-[11px] font-semibold tabular-nums ${color}`}>
    {qty}
  </span>
);

const CentralWarehouseTab = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All");
  const [stockFilter, setStockFilter] = useState("All");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [transferProduct, setTransferProduct] = useState<string | null>(null);

  const filtered = inventoryProducts.filter((p) => {
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.sku.toLowerCase().includes(search.toLowerCase())) return false;
    if (category !== "All" && p.category !== category) return false;
    if (brand !== "All" && p.brand !== brand) return false;
    if (stockFilter === "In Stock" && p.centralQty <= p.reorderLevel) return false;
    if (stockFilter === "Low" && (p.centralQty === 0 || p.centralQty > p.reorderLevel)) return false;
    if (stockFilter === "Out" && p.centralQty !== 0) return false;
    return true;
  });

  return (
    <>
      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-4">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product or SKU..."
            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-pos-bg border border-[hsl(216_44%_24%)] text-white text-sm focus:outline-none focus:border-pos-accent transition-colors"
          />
        </div>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="px-3 py-2.5 rounded-lg bg-pos-bg border border-[hsl(216_44%_24%)] text-white text-sm focus:outline-none focus:border-pos-accent">
          {categories.map((c) => <option key={c} value={c}>{c === "All" ? "All Categories" : c}</option>)}
        </select>
        <select value={brand} onChange={(e) => setBrand(e.target.value)} className="px-3 py-2.5 rounded-lg bg-pos-bg border border-[hsl(216_44%_24%)] text-white text-sm focus:outline-none focus:border-pos-accent">
          {brands.map((b) => <option key={b} value={b}>{b === "All" ? "All Brands" : b}</option>)}
        </select>
        <select value={stockFilter} onChange={(e) => setStockFilter(e.target.value)} className="px-3 py-2.5 rounded-lg bg-pos-bg border border-[hsl(216_44%_24%)] text-white text-sm focus:outline-none focus:border-pos-accent">
          <option value="All">All Status</option>
          <option value="In Stock">In Stock</option>
          <option value="Low">Low Stock</option>
          <option value="Out">Out of Stock</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-[hsl(216_44%_24%)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[hsl(216_44%_18%)] text-gray-400 text-xs">
              <th className="text-left px-4 py-3 w-8" />
              <th className="text-left px-4 py-3">Product</th>
              <th className="text-left px-4 py-3 hidden lg:table-cell">Category</th>
              <th className="text-center px-3 py-3">Central</th>
              <th className="text-center px-3 py-3 hidden md:table-cell">B1</th>
              <th className="text-center px-3 py-3 hidden md:table-cell">B2</th>
              <th className="text-center px-3 py-3 hidden md:table-cell">B3</th>
              <th className="text-center px-3 py-3 hidden lg:table-cell">Reorder</th>
              <th className="text-center px-3 py-3">Status</th>
              <th className="text-center px-3 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, idx) => (
              <>
                <tr
                  key={p.id}
                  onClick={() => setExpanded(expanded === p.id ? null : p.id)}
                  className={`cursor-pointer transition-colors border-l-2 ${
                    expanded === p.id ? "border-l-pos-accent bg-[hsl(219_38%_16%)]" : "border-l-transparent hover:border-l-pos-accent"
                  } ${idx % 2 === 0 ? "bg-pos-card" : "bg-pos-bg"} hover:bg-[hsl(219_38%_16%)]`}
                >
                  <td className="px-4 py-3">
                    {expanded === p.id ? <ChevronDown size={14} className="text-gray-400" /> : <ChevronRight size={14} className="text-gray-400" />}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-pos-accent/20 to-pos-accent-end/20 flex items-center justify-center text-pos-accent text-[10px] font-bold shrink-0">
                        {p.category.slice(0, 2).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-white font-medium">{p.name}</p>
                        <p className="text-gray-500 text-[11px]">{p.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-400 hidden lg:table-cell">{p.category}</td>
                  <td className="px-3 py-3 text-center text-white font-semibold tabular-nums">{p.centralQty}</td>
                  <td className="px-3 py-3 text-center hidden md:table-cell"><BranchBadge qty={p.branch1Qty} color="bg-red-500/15 text-red-400" /></td>
                  <td className="px-3 py-3 text-center hidden md:table-cell"><BranchBadge qty={p.branch2Qty} color="bg-blue-500/15 text-blue-400" /></td>
                  <td className="px-3 py-3 text-center hidden md:table-cell"><BranchBadge qty={p.branch3Qty} color="bg-green-500/15 text-green-400" /></td>
                  <td className="px-3 py-3 text-center text-gray-400 tabular-nums hidden lg:table-cell">{p.reorderLevel}</td>
                  <td className="px-3 py-3 text-center">{statusPill(p.centralQty, p.reorderLevel)}</td>
                  <td className="px-3 py-3 text-center">
                    <button
                      onClick={(e) => { e.stopPropagation(); setTransferProduct(p.id); setDrawerOpen(true); }}
                      className="p-1.5 rounded-lg border border-pos-accent/30 text-pos-accent hover:bg-pos-accent/10 transition-colors"
                      title="Transfer Stock"
                    >
                      <ArrowLeftRight size={14} />
                    </button>
                  </td>
                </tr>
                {/* Expanded row */}
                {expanded === p.id && (
                  <tr key={`${p.id}-exp`} className="bg-[hsl(220_40%_10%)]">
                    <td colSpan={10} className="px-8 py-4">
                      <p className="text-gray-400 text-xs mb-2 font-semibold uppercase tracking-wider">Variants</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                        {p.variants.map((v) => (
                          <div key={v.id} className="flex items-center justify-between gap-4 bg-pos-card rounded-lg px-3 py-2 border border-[hsl(216_44%_24%)]">
                            <div>
                              <p className="text-white text-xs font-medium">{v.flavor} · {v.size}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-gray-400 text-[10px]">C:</span><span className="text-white text-xs tabular-nums font-semibold">{v.centralQty}</span>
                              <BranchBadge qty={v.branch1Qty} color="bg-red-500/15 text-red-400" />
                              <BranchBadge qty={v.branch2Qty} color="bg-blue-500/15 text-blue-400" />
                              <BranchBadge qty={v.branch3Qty} color="bg-green-500/15 text-green-400" />
                            </div>
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>

      <TransferDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} productId={transferProduct} />
    </>
  );
};

export default CentralWarehouseTab;
