import { useState } from "react";
import { ChevronDown, ChevronRight, Pencil, Copy, Trash2, Package } from "lucide-react";
import { PMProduct, categoryColors } from "@/data/productManagementData";
import { Switch } from "@/components/ui/switch";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  products: PMProduct[];
  onEdit: (product: PMProduct) => void;
  onDuplicate: (product: PMProduct) => void;
  onDelete: (product: PMProduct) => void;
  onToggleActive: (product: PMProduct) => void;
}

const ProductTable = ({ products, onEdit, onDuplicate, onDelete, onToggleActive }: Props) => {
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());

  const toggleExpand = (id: string) => {
    setExpandedRows(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleSelect = (id: string) => {
    setSelectedRows(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    if (selectedRows.size === products.length) {
      setSelectedRows(new Set());
    } else {
      setSelectedRows(new Set(products.map(p => p.id)));
    }
  };

  const getTotalStock = (p: PMProduct) =>
    p.variants.reduce((sum, v) => sum + v.stock + v.branch1Qty + v.branch2Qty + v.branch3Qty, 0);

  const getStockColor = (total: number) => {
    if (total <= 3) return "text-red-400";
    if (total <= 10) return "text-orange-400";
    return "text-green-400";
  };

  const getVariantCellColor = (qty: number) => {
    if (qty === 0) return "bg-gray-700/30 text-gray-500";
    if (qty <= 3) return "bg-red-500/15 text-red-400";
    if (qty <= 10) return "bg-orange-500/15 text-orange-400";
    return "bg-green-500/15 text-green-400";
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-[hsl(216_44%_24%)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[hsl(216_44%_24%)]">
            <th className="p-3 w-10">
              <input
                type="checkbox"
                checked={selectedRows.size === products.length && products.length > 0}
                onChange={toggleAll}
                className="rounded border-gray-500 bg-transparent"
              />
            </th>
            <th className="text-left p-3 text-gray-300 font-medium">Product</th>
            <th className="text-left p-3 text-gray-300 font-medium hidden md:table-cell">Category</th>
            <th className="text-left p-3 text-gray-300 font-medium hidden lg:table-cell">Brand</th>
            <th className="text-center p-3 text-gray-300 font-medium hidden sm:table-cell">Variants</th>
            <th className="text-right p-3 text-gray-300 font-medium">Retail</th>
            <th className="text-right p-3 text-gray-300 font-medium hidden lg:table-cell">Wholesale</th>
            <th className="text-right p-3 text-gray-300 font-medium hidden sm:table-cell">Stock</th>
            <th className="text-center p-3 text-gray-300 font-medium">Status</th>
            <th className="text-center p-3 text-gray-300 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product, i) => {
            const isExpanded = expandedRows.has(product.id);
            const totalStock = getTotalStock(product);
            const uniqueSizes = [...new Set(product.variants.map(v => v.size))];
            const uniqueFlavors = [...new Set(product.variants.map(v => v.flavor))];

            return (
              <> 
                <tr
                  key={product.id}
                  onClick={() => toggleExpand(product.id)}
                  className={`cursor-pointer border-b border-[hsl(216_44%_24%/0.5)] transition-all hover:border-l-2 hover:border-l-pos-accent hover:bg-[hsl(219_38%_20%)] ${
                    i % 2 === 0 ? "bg-pos-card" : "bg-[hsl(220_40%_8%)]"
                  }`}
                >
                  <td className="p-3" onClick={e => e.stopPropagation()}>
                    <input
                      type="checkbox"
                      checked={selectedRows.has(product.id)}
                      onChange={() => toggleSelect(product.id)}
                      className="rounded border-gray-500 bg-transparent"
                    />
                  </td>
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      {isExpanded ? <ChevronDown size={16} className="text-pos-accent shrink-0" /> : <ChevronRight size={16} className="text-gray-500 shrink-0" />}
                      <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pos-accent/20 to-pos-accent-end/20 flex items-center justify-center shrink-0">
                        <Package size={18} className="text-pos-accent" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{product.name}</p>
                        <p className="text-pos-muted text-xs">{product.sku}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-3 hidden md:table-cell">
                    <span className={`text-xs px-2 py-1 rounded-full border ${categoryColors[product.category] || "bg-gray-500/20 text-gray-400"}`}>
                      {product.category}
                    </span>
                  </td>
                  <td className="p-3 text-gray-300 hidden lg:table-cell">{product.brand}</td>
                  <td className="p-3 text-center hidden sm:table-cell">
                    <span className="text-xs px-2 py-1 rounded-full bg-pos-accent/10 text-pos-accent border border-pos-accent/20">
                      {product.variants.length} variants
                    </span>
                  </td>
                  <td className="p-3 text-right text-white font-medium tabular-nums">
                    LKR {product.retailPrice.toLocaleString()}
                  </td>
                  <td className="p-3 text-right text-pos-muted tabular-nums hidden lg:table-cell">
                    LKR {product.wholesalePrice.toLocaleString()}
                  </td>
                  <td className={`p-3 text-right font-medium tabular-nums hidden sm:table-cell ${getStockColor(totalStock)}`}>
                    {totalStock}
                  </td>
                  <td className="p-3 text-center" onClick={e => e.stopPropagation()}>
                    <Switch
                      checked={product.active}
                      onCheckedChange={() => onToggleActive(product)}
                      className="data-[state=checked]:bg-green-500"
                    />
                  </td>
                  <td className="p-3" onClick={e => e.stopPropagation()}>
                    <div className="flex items-center justify-center gap-1">
                      <button onClick={() => onEdit(product)} className="p-1.5 rounded-lg text-gray-400 hover:text-pos-accent hover:bg-pos-accent/10 transition-colors">
                        <Pencil size={15} />
                      </button>
                      <button onClick={() => onDuplicate(product)} className="p-1.5 rounded-lg text-gray-400 hover:text-purple-400 hover:bg-purple-400/10 transition-colors">
                        <Copy size={15} />
                      </button>
                      <button onClick={() => onDelete(product)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
                <AnimatePresence>
                  {isExpanded && (
                    <tr key={`${product.id}-expanded`}>
                      <td colSpan={10} className="p-0">
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <div className="bg-[hsl(220_40%_8%)] p-4 border-b border-[hsl(216_44%_24%)]">
                            <p className="text-xs text-pos-muted mb-3 font-medium uppercase tracking-wider">Variant Matrix — Stock by Location</p>
                            <div className="overflow-x-auto">
                              <table className="w-full text-xs">
                                <thead>
                                  <tr className="border-b border-[hsl(216_44%_24%/0.5)]">
                                    <th className="text-left p-2 text-gray-400 font-medium">Variant</th>
                                    <th className="text-left p-2 text-gray-400 font-medium">SKU</th>
                                    <th className="text-center p-2 text-gray-400 font-medium">Central</th>
                                    <th className="text-center p-2 font-medium"><span className="text-red-400">Branch 1</span></th>
                                    <th className="text-center p-2 font-medium"><span className="text-blue-400">Branch 2</span></th>
                                    <th className="text-center p-2 font-medium"><span className="text-green-400">Branch 3</span></th>
                                    <th className="text-right p-2 text-gray-400 font-medium">Retail</th>
                                    <th className="text-right p-2 text-gray-400 font-medium">Wholesale</th>
                                    <th className="text-center p-2 text-gray-400 font-medium">Enabled</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  {product.variants.map(v => (
                                    <tr key={v.id} className="border-b border-[hsl(216_44%_24%/0.3)] hover:bg-[hsl(219_38%_15%)]">
                                      <td className="p-2 text-white">
                                        {v.flavor} — {v.size}
                                      </td>
                                      <td className="p-2 text-pos-muted font-mono">{v.sku}</td>
                                      <td className="p-2 text-center">
                                        <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${getVariantCellColor(v.stock)}`}>
                                          {v.stock}
                                        </span>
                                      </td>
                                      <td className="p-2 text-center">
                                        <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${getVariantCellColor(v.branch1Qty)}`}>
                                          {v.branch1Qty}
                                        </span>
                                      </td>
                                      <td className="p-2 text-center">
                                        <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${getVariantCellColor(v.branch2Qty)}`}>
                                          {v.branch2Qty}
                                        </span>
                                      </td>
                                      <td className="p-2 text-center">
                                        <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${getVariantCellColor(v.branch3Qty)}`}>
                                          {v.branch3Qty}
                                        </span>
                                      </td>
                                      <td className="p-2 text-right text-white tabular-nums">LKR {v.retailPrice.toLocaleString()}</td>
                                      <td className="p-2 text-right text-pos-muted tabular-nums">LKR {v.wholesalePrice.toLocaleString()}</td>
                                      <td className="p-2 text-center">
                                        {v.enabled ? (
                                          <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
                                        ) : (
                                          <span className="w-2 h-2 rounded-full bg-gray-600 inline-block" />
                                        )}
                                      </td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </motion.div>
                      </td>
                    </tr>
                  )}
                </AnimatePresence>
              </>
            );
          })}
        </tbody>
      </table>
      {products.length === 0 && (
        <div className="py-16 text-center text-pos-muted">
          <Package size={40} className="mx-auto mb-3 opacity-40" />
          <p>No products found</p>
        </div>
      )}
    </div>
  );
};

export default ProductTable;
