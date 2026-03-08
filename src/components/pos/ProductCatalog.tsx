import { useState, useEffect } from "react";
import { Search, ScanBarcode, Dumbbell, Zap, Pill, Flame, FlaskConical, ShoppingBag, Package, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { Category, Product, ProductVariant } from "@/data/posData";
import { PRODUCTS } from "@/data/posData";

const categories: { label: Category; icon: React.ReactNode }[] = [
  { label: "All", icon: <Package size={14} /> },
  { label: "Protein", icon: <Dumbbell size={14} /> },
  { label: "Creatine", icon: <FlaskConical size={14} /> },
  { label: "Pre-Workout", icon: <Zap size={14} /> },
  { label: "Vitamins", icon: <Pill size={14} /> },
  { label: "Fat Burners", icon: <Flame size={14} /> },
  { label: "Accessories", icon: <ShoppingBag size={14} /> },
];

const categoryIcons: Record<string, React.ReactNode> = {
  Protein: <Dumbbell size={28} className="text-pos-accent" />,
  Creatine: <FlaskConical size={28} className="text-purple-400" />,
  "Pre-Workout": <Zap size={28} className="text-yellow-400" />,
  Vitamins: <Pill size={28} className="text-green-400" />,
  "Fat Burners": <Flame size={28} className="text-orange-400" />,
  Accessories: <ShoppingBag size={28} className="text-cyan-400" />,
};

interface Props {
  priceTier: "Retail" | "Wholesale";
  onAddToCart: (product: Product, variant: ProductVariant) => void;
}

const ProductCatalog = ({ priceTier, onAddToCart }: Props) => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const filtered = PRODUCTS.filter((p) => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleQuickAdd = (product: Product) => {
    if (product.variants.length === 1) {
      onAddToCart(product, product.variants[0]);
    } else {
      setSelectedProduct(product);
    }
  };

  const getStockBadge = (stock: number) => {
    if (stock <= 0) return <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-500/20 text-red-400 font-semibold">OUT</span>;
    if (stock <= 3) return <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-500/20 text-red-400 font-semibold">LOW ({stock})</span>;
    if (stock <= 10) return <span className="text-[10px] px-1.5 py-0.5 rounded bg-orange-500/20 text-orange-400">{stock} left</span>;
    return <span className="text-[10px] px-1.5 py-0.5 rounded bg-green-500/15 text-green-400">In Stock</span>;
  };

  return (
    <div className="flex flex-col h-full bg-pos-bg rounded-xl lg:rounded-none overflow-hidden">
      {/* Search */}
      <div className="p-4 pb-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search product or scan barcode..."
            className="w-full bg-pos-card border border-[hsl(216_44%_24%)] rounded-lg pl-9 pr-10 py-2.5 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pos-accent focus:shadow-[0_0_0_3px_hsl(210_55%_45%/0.15)] transition-all"
          />
          <ScanBarcode size={18} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer hover:text-pos-accent transition-colors" />
        </div>
      </div>

      {/* Category Pills */}
      <div className="px-4 pb-3">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => setActiveCategory(cat.label)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                activeCategory === cat.label
                  ? "bg-pos-accent text-white"
                  : "bg-transparent border border-[hsl(216_44%_24%)] text-gray-400 hover:border-pos-accent/50 hover:text-gray-300"
              }`}
            >
              {cat.icon}
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="flex-1 overflow-y-auto px-4 pb-4">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map((product) => {
            const minRetail = Math.min(...product.variants.map((v) => v.retailPrice));
            const minWholesale = Math.min(...product.variants.map((v) => v.wholesalePrice));
            const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0);
            const lowestStock = Math.min(...product.variants.map((v) => v.stock));

            return (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] hover:border-pos-accent/60 transition-all group cursor-pointer"
                onClick={() => handleQuickAdd(product)}
              >
                {/* Image placeholder */}
                <div className="aspect-[4/3] rounded-t-xl bg-gradient-to-br from-[hsl(220_40%_14%)] to-[hsl(220_40%_10%)] flex items-center justify-center">
                  {categoryIcons[product.category] || <Package size={28} className="text-gray-600" />}
                </div>

                <div className="p-3">
                  <h4 className="text-white text-sm font-semibold truncate">{product.name}</h4>

                  {/* Variant badges */}
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {[...new Set(product.variants.map((v) => v.size))].map((s) => (
                      <span key={s} className="text-[10px] px-1.5 py-0.5 rounded bg-pos-accent/10 text-pos-accent">{s}</span>
                    ))}
                    {[...new Set(product.variants.map((v) => v.flavor))].slice(0, 2).map((f) => (
                      <span key={f} className="text-[10px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-400">{f}</span>
                    ))}
                  </div>

                  {/* Prices */}
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="text-white font-bold text-sm tabular-nums">
                      LKR {(priceTier === "Retail" ? minRetail : minWholesale).toLocaleString()}
                    </span>
                    {priceTier === "Retail" && (
                      <span className="text-gray-500 text-xs tabular-nums">W: {minWholesale.toLocaleString()}</span>
                    )}
                  </div>

                  {/* Stock + Add */}
                  <div className="mt-2 flex items-center justify-between">
                    {getStockBadge(lowestStock)}
                    <button
                      onClick={(e) => { e.stopPropagation(); handleQuickAdd(product); }}
                      className="w-7 h-7 rounded-lg bg-pos-accent/15 text-pos-accent hover:bg-pos-accent hover:text-white flex items-center justify-center transition-all"
                    >
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Variant Selection Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-pos-card border border-[hsl(216_44%_24%)] rounded-2xl p-6 w-full max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-white font-semibold text-lg mb-1">{selectedProduct.name}</h3>
              <p className="text-pos-muted text-sm mb-4">Select a variant to add</p>

              <div className="space-y-2 max-h-64 overflow-y-auto">
                {selectedProduct.variants.map((v) => (
                  <button
                    key={v.id}
                    disabled={v.stock <= 0}
                    onClick={() => { onAddToCart(selectedProduct, v); setSelectedProduct(null); }}
                    className="w-full flex items-center justify-between p-3 rounded-xl border border-[hsl(216_44%_24%)] hover:border-pos-accent/60 hover:bg-pos-bg/50 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <div className="text-left">
                      <p className="text-white text-sm font-medium">{v.flavor} — {v.size}</p>
                      <p className="text-pos-muted text-xs mt-0.5">{v.stock > 0 ? `${v.stock} in stock` : "Out of stock"}</p>
                    </div>
                    <span className="text-white font-semibold text-sm tabular-nums">
                      LKR {(priceTier === "Retail" ? v.retailPrice : v.wholesalePrice).toLocaleString()}
                    </span>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setSelectedProduct(null)}
                className="w-full mt-4 py-2 rounded-lg border border-[hsl(216_44%_24%)] text-gray-400 text-sm hover:text-white hover:border-gray-500 transition-colors"
              >
                Cancel
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ProductCatalog;
