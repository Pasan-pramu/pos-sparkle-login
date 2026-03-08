import { Package, Pencil } from "lucide-react";
import { PMProduct, categoryColors } from "@/data/productManagementData";
import { motion } from "framer-motion";

interface Props {
  products: PMProduct[];
  onEdit: (product: PMProduct) => void;
}

const ProductGrid = ({ products, onEdit }: Props) => {
  const getTotalStock = (p: PMProduct) =>
    p.variants.reduce((sum, v) => sum + v.stock + v.branch1Qty + v.branch2Qty + v.branch3Qty, 0);

  const getStockColor = (total: number) => {
    if (total <= 3) return "text-red-400 bg-red-500/10";
    if (total <= 10) return "text-orange-400 bg-orange-500/10";
    return "text-green-400 bg-green-500/10";
  };

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
      {products.map((product, i) => {
        const totalStock = getTotalStock(product);
        return (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] hover:border-pos-accent/60 transition-all group cursor-pointer"
            onClick={() => onEdit(product)}
          >
            {/* Image placeholder */}
            <div className="h-36 rounded-t-xl bg-gradient-to-br from-[hsl(216_44%_24%)] to-pos-bg flex items-center justify-center">
              <Package size={36} className="text-pos-accent/40 group-hover:text-pos-accent/60 transition-colors" />
            </div>

            <div className="p-4 space-y-3">
              {/* Category pill */}
              <span className={`text-[10px] px-2 py-0.5 rounded-full border ${categoryColors[product.category] || "bg-gray-500/20 text-gray-400"}`}>
                {product.category}
              </span>

              {/* Name + Brand */}
              <div>
                <h3 className="text-white font-semibold text-sm leading-tight">{product.name}</h3>
                <p className="text-pos-muted text-xs mt-0.5">{product.brand}</p>
              </div>

              {/* Prices */}
              <div className="flex items-baseline gap-2">
                <span className="text-white font-bold text-sm tabular-nums">LKR {product.retailPrice.toLocaleString()}</span>
                <span className="text-pos-muted text-xs tabular-nums">/ {product.wholesalePrice.toLocaleString()}</span>
              </div>

              {/* Bottom row */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-pos-accent/10 text-pos-accent border border-pos-accent/20">
                    {product.variants.length} var
                  </span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${getStockColor(totalStock)}`}>
                    {totalStock} qty
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {product.active ? (
                    <span className="w-2 h-2 rounded-full bg-green-400" />
                  ) : (
                    <span className="w-2 h-2 rounded-full bg-red-400" />
                  )}
                  <button
                    onClick={(e) => { e.stopPropagation(); onEdit(product); }}
                    className="p-1 rounded text-gray-400 hover:text-pos-accent hover:bg-pos-accent/10 transition-colors"
                  >
                    <Pencil size={13} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
      {products.length === 0 && (
        <div className="col-span-full py-16 text-center text-pos-muted">
          <Package size={40} className="mx-auto mb-3 opacity-40" />
          <p>No products found</p>
        </div>
      )}
    </div>
  );
};

export default ProductGrid;
