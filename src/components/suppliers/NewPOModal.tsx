import { useState } from "react";
import { X, Plus, Trash2 } from "lucide-react";
import { suppliers } from "@/data/supplierData";
import { motion, AnimatePresence } from "framer-motion";

interface ProductRow {
  product: string;
  variant: string;
  qty: number;
  unitCost: number;
}

interface Props {
  open: boolean;
  onClose: () => void;
}

const NewPOModal = ({ open, onClose }: Props) => {
  const [rows, setRows] = useState<ProductRow[]>([
    { product: "", variant: "", qty: 1, unitCost: 0 },
  ]);

  const addRow = () => setRows([...rows, { product: "", variant: "", qty: 1, unitCost: 0 }]);
  const removeRow = (i: number) => setRows(rows.filter((_, idx) => idx !== i));
  const updateRow = (i: number, field: keyof ProductRow, value: string | number) => {
    const updated = [...rows];
    (updated[i] as any)[field] = value;
    setRows(updated);
  };

  const grandTotal = rows.reduce((s, r) => s + r.qty * r.unitCost, 0);

  if (!open) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] w-full max-w-2xl max-h-[90vh] overflow-y-auto z-10"
        >
          <div className="flex items-center justify-between p-5 border-b border-[hsl(216_44%_24%)] sticky top-0 bg-pos-card z-10">
            <h2 className="text-white font-semibold text-lg">New Purchase Order</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="p-5 space-y-5">
            {/* Section 1: Supplier */}
            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">Supplier</label>
              <select className="w-full bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:border-pos-accent outline-none">
                <option value="">Select supplier...</option>
                {suppliers.filter(s => s.status === "Active").map(s => (
                  <option key={s.id} value={s.id}>{s.companyName} — {s.contactPerson}</option>
                ))}
              </select>
            </div>

            {/* Section 2: Products */}
            <div>
              <label className="text-gray-400 text-xs mb-2 block">Products</label>
              <div className="space-y-2">
                {rows.map((row, i) => (
                  <div key={i} className="grid grid-cols-12 gap-2 items-center">
                    <input
                      placeholder="Product"
                      value={row.product}
                      onChange={e => updateRow(i, "product", e.target.value)}
                      className="col-span-4 bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-2.5 py-2 text-white text-xs focus:border-pos-accent outline-none"
                    />
                    <input
                      placeholder="Variant"
                      value={row.variant}
                      onChange={e => updateRow(i, "variant", e.target.value)}
                      className="col-span-3 bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-2.5 py-2 text-white text-xs focus:border-pos-accent outline-none"
                    />
                    <input
                      type="number"
                      min={1}
                      value={row.qty}
                      onChange={e => updateRow(i, "qty", Number(e.target.value))}
                      className="col-span-1 bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-2 py-2 text-white text-xs text-center focus:border-pos-accent outline-none tabular-nums"
                    />
                    <input
                      type="number"
                      min={0}
                      placeholder="Cost"
                      value={row.unitCost || ""}
                      onChange={e => updateRow(i, "unitCost", Number(e.target.value))}
                      className="col-span-2 bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-2 py-2 text-white text-xs text-right focus:border-pos-accent outline-none tabular-nums"
                    />
                    <div className="col-span-1 flex items-center justify-center text-xs text-gray-400 tabular-nums">
                      {(row.qty * row.unitCost).toLocaleString()}
                    </div>
                    <button
                      onClick={() => removeRow(i)}
                      className="col-span-1 p-1.5 text-gray-500 hover:text-red-400 transition-colors"
                      disabled={rows.length === 1}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                ))}
              </div>
              <button onClick={addRow} className="mt-2 flex items-center gap-1.5 text-pos-accent text-xs hover:text-blue-300 transition-colors">
                <Plus size={14} /> Add Product Row
              </button>
            </div>

            {/* Section 3: Delivery */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-gray-400 text-xs mb-1.5 block">Expected Delivery</label>
                <input
                  type="date"
                  className="w-full bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:border-pos-accent outline-none"
                />
              </div>
              <div>
                <label className="text-gray-400 text-xs mb-1.5 block">Delivery Address</label>
                <input
                  defaultValue="Central Warehouse"
                  className="w-full bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:border-pos-accent outline-none"
                />
              </div>
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">Notes to Supplier</label>
              <textarea rows={2} className="w-full bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:border-pos-accent outline-none resize-none" />
            </div>

            {/* Section 4: Summary */}
            <div className="bg-[hsl(220_40%_10%)] rounded-xl p-4 flex items-center justify-between">
              <span className="text-gray-400 text-sm">Grand Total</span>
              <span className="text-white text-2xl font-bold tabular-nums">LKR {grandTotal.toLocaleString()}</span>
            </div>
          </div>

          <div className="p-5 border-t border-[hsl(216_44%_24%)] flex justify-end gap-3 sticky bottom-0 bg-pos-card">
            <button onClick={onClose} className="px-4 py-2.5 rounded-lg text-gray-400 hover:text-white text-sm transition-colors">
              Cancel
            </button>
            <button onClick={onClose} className="px-5 py-2.5 rounded-lg border border-[hsl(216_44%_24%)] text-gray-300 text-sm hover:bg-[hsl(220_40%_14%)] transition-colors">
              Save Draft
            </button>
            <button onClick={onClose} className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-pos-accent to-pos-accent-end text-white text-sm font-medium hover:opacity-90 transition-opacity">
              Send to Supplier →
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default NewPOModal;
