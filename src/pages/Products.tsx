import { useState, useMemo } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import MobileBottomNav from "@/components/dashboard/MobileBottomNav";
import TopBar from "@/components/dashboard/TopBar";
import ProductTable from "@/components/products/ProductTable";
import ProductGrid from "@/components/products/ProductGrid";
import ProductFormModal from "@/components/products/ProductFormModal";
import { pmProducts as initialProducts, PM_CATEGORIES, PM_BRANDS, PMProduct } from "@/data/productManagementData";
import { Search, Plus, LayoutList, LayoutGrid, Filter } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const stockStatuses = ["All", "In Stock", "Low Stock", "Out of Stock"];

const Products = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [products, setProducts] = useState<PMProduct[]>(initialProducts);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [brandFilter, setBrandFilter] = useState("All");
  const [stockFilter, setStockFilter] = useState("All");
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<PMProduct | null>(null);

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase());
      const matchCat = categoryFilter === "All" || p.category === categoryFilter;
      const matchBrand = brandFilter === "All" || p.brand === brandFilter;
      const totalStock = p.variants.reduce((sum, v) => sum + v.stock + v.branch1Qty + v.branch2Qty + v.branch3Qty, 0);
      const matchStock =
        stockFilter === "All" ||
        (stockFilter === "In Stock" && totalStock > 10) ||
        (stockFilter === "Low Stock" && totalStock > 0 && totalStock <= 10) ||
        (stockFilter === "Out of Stock" && totalStock === 0);
      return matchSearch && matchCat && matchBrand && matchStock;
    });
  }, [products, search, categoryFilter, brandFilter, stockFilter]);

  const handleEdit = (p: PMProduct) => {
    setEditProduct(p);
    setModalOpen(true);
  };

  const handleAdd = () => {
    setEditProduct(null);
    setModalOpen(true);
  };

  const handleSave = (p: PMProduct) => {
    setProducts(prev => {
      const exists = prev.find(x => x.id === p.id);
      if (exists) return prev.map(x => x.id === p.id ? p : x);
      return [p, ...prev];
    });
    toast.success(editProduct ? "Product updated" : "Product created");
  };

  const handleDuplicate = (p: PMProduct) => {
    const dup = { ...p, id: `pm-${Date.now()}`, name: `${p.name} (Copy)`, sku: `${p.sku}-COPY` };
    setProducts(prev => [dup, ...prev]);
    toast.success("Product duplicated");
  };

  const handleDelete = (p: PMProduct) => {
    setProducts(prev => prev.filter(x => x.id !== p.id));
    toast.success("Product deleted");
  };

  const handleToggleActive = (p: PMProduct) => {
    setProducts(prev => prev.map(x => x.id === p.id ? { ...x, active: !x.active } : x));
  };

  const lowStockCount = products.filter(p => {
    const total = p.variants.reduce((s, v) => s + v.stock + v.branch1Qty + v.branch2Qty + v.branch3Qty, 0);
    return total > 0 && total <= 10;
  }).length;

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
              <h1 className="text-white text-xl font-bold">Product Management</h1>
              <p className="text-pos-muted text-sm">{products.length} products · {lowStockCount} low stock</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {/* Search */}
              <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  className="bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg pl-9 pr-3 py-2 text-white text-sm w-52 focus:outline-none focus:border-pos-accent transition-colors"
                  placeholder="Search products..."
                />
              </div>
              {/* Filters */}
              <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)} className="bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-pos-accent">
                {PM_CATEGORIES.map(c => <option key={c} value={c}>{c === "All" ? "All Categories" : c}</option>)}
              </select>
              <select value={brandFilter} onChange={e => setBrandFilter(e.target.value)} className="bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-pos-accent">
                {PM_BRANDS.map(b => <option key={b} value={b}>{b === "All" ? "All Brands" : b}</option>)}
              </select>
              <select value={stockFilter} onChange={e => setStockFilter(e.target.value)} className="bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-pos-accent">
                {stockStatuses.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              {/* View toggle */}
              <div className="flex items-center border border-[hsl(216_44%_24%)] rounded-lg overflow-hidden">
                <button onClick={() => setViewMode("table")} className={`p-2 transition-colors ${viewMode === "table" ? "bg-pos-accent text-white" : "text-gray-500 hover:text-white bg-[hsl(220_40%_8%)]"}`}>
                  <LayoutList size={16} />
                </button>
                <button onClick={() => setViewMode("grid")} className={`p-2 transition-colors ${viewMode === "grid" ? "bg-pos-accent text-white" : "text-gray-500 hover:text-white bg-[hsl(220_40%_8%)]"}`}>
                  <LayoutGrid size={16} />
                </button>
              </div>
              {/* Add button */}
              <button onClick={handleAdd} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-pos-accent to-pos-accent-end text-white text-sm font-medium hover:opacity-90 transition-opacity glow-btn">
                <Plus size={16} />
                Add Product
              </button>
            </div>
          </div>

          {/* Content */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            {viewMode === "table" ? (
              <ProductTable
                products={filtered}
                onEdit={handleEdit}
                onDuplicate={handleDuplicate}
                onDelete={handleDelete}
                onToggleActive={handleToggleActive}
              />
            ) : (
              <ProductGrid products={filtered} onEdit={handleEdit} />
            )}
          </motion.div>
        </main>
      </div>
      <MobileBottomNav />
      <ProductFormModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setEditProduct(null); }}
        product={editProduct}
        onSave={handleSave}
      />
    </div>
  );
};

export default Products;
