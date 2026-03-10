import { useState, useEffect } from "react";
import { X, Plus, AlertTriangle } from "lucide-react";
import { inventoryProducts } from "@/data/inventoryData";
import { motion, AnimatePresence } from "framer-motion";

interface TransferRow {
  productId: string;
  qty: number;
  error: string;
}

const branches = [
  { id: "branch1", label: "Branch 01 · Colombo", color: "border-red-500 bg-red-500/10 text-red-400" },
  { id: "branch2", label: "Branch 02 · Kandy", color: "border-blue-500 bg-blue-500/10 text-blue-400" },
  { id: "branch3", label: "Branch 03 · Galle", color: "border-green-500 bg-green-500/10 text-green-400" },
];

interface Props {
  open: boolean;
  onClose: () => void;
  productId: string | null;
}

const TransferDrawer = ({ open, onClose, productId }: Props) => {
  const [destination, setDestination] = useState("branch1");
  const [rows, setRows] = useState<TransferRow[]>([]);
  const [notes, setNotes] = useState("");
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    if (open && productId) {
      setRows([{ productId, qty: 1, error: "" }]);
    } else if (open) {
      setRows([{ productId: inventoryProducts[0]?.id || "", qty: 1, error: "" }]);
    }
    setShowBanner(false);
  }, [open, productId]);

  const updateRow = (idx: number, field: keyof TransferRow, value: string | number) => {
    setRows((prev) => prev.map((r, i) => {
      if (i !== idx) return r;
      const updated = { ...r, [field]: value };
      if (field === "qty" || field === "productId") {
        const prod = inventoryProducts.find((p) => p.id === (field === "productId" ? value : r.productId));
        const qty = field === "qty" ? Number(value) : r.qty;
        updated.error = prod && qty > prod.centralQty ? "Insufficient stock" : "";
      }
      return updated;
    }));
  };

  const hasErrors = rows.some((r) => r.error);

  const handleConfirm = () => {
    if (hasErrors) {
      setShowBanner(true);
      return;
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <div className="fixed inset-0 bg-black/60 z-40" onClick={onClose} />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 250 }}
            className="fixed right-0 top-0 h-full w-full max-w-full md:max-w-[400px] bg-pos-card border-l border-[hsl(216_44%_24%)] z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-4 border-b border-[hsl(216_44%_24%)]">
              <h2 className="text-white font-semibold text-lg">New Stock Transfer</h2>
              <button onClick={onClose} className="text-gray-500 hover:text-white"><X size={20} /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-5">
              {/* Banner */}
              <AnimatePresence>
                {showBanner && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="bg-red-500/15 border border-red-500/30 rounded-lg px-3 py-2 flex items-center gap-2 text-red-400 text-sm"
                  >
                    <AlertTriangle size={16} /> Cannot proceed — insufficient stock
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Destination */}
              <div>
                <label className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Destination Branch</label>
                <div className="grid grid-cols-1 gap-2">
                  {branches.map((b) => (
                    <button
                      key={b.id}
                      onClick={() => setDestination(b.id)}
                      className={`p-3 rounded-lg border-2 text-sm font-medium transition-all ${
                        destination === b.id ? b.color : "border-[hsl(216_44%_24%)] text-gray-500 hover:text-gray-300"
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Product Rows */}
              <div>
                <label className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Products</label>
                <div className="space-y-2">
                  {rows.map((row, idx) => (
                    <div key={idx} className={`rounded-lg border p-3 space-y-2 ${row.error ? "border-red-500/50 bg-red-500/5" : "border-[hsl(216_44%_24%)]"}`}>
                      <select
                        value={row.productId}
                        onChange={(e) => updateRow(idx, "productId", e.target.value)}
                        className="w-full bg-pos-bg border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-pos-accent"
                      >
                        {inventoryProducts.map((p) => (
                          <option key={p.id} value={p.id}>{p.name} (Avail: {p.centralQty})</option>
                        ))}
                      </select>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min={1}
                          value={row.qty}
                          onChange={(e) => updateRow(idx, "qty", parseInt(e.target.value) || 0)}
                          className={`flex-1 bg-pos-bg border rounded-lg px-3 py-2 text-white text-sm focus:outline-none tabular-nums ${
                            row.error ? "border-red-500 animate-[shake_0.3s]" : "border-[hsl(216_44%_24%)] focus:border-pos-accent"
                          }`}
                          placeholder="Qty"
                        />
                        <button onClick={() => setRows((r) => r.filter((_, i) => i !== idx))} className="text-gray-500 hover:text-red-400 p-1"><X size={16} /></button>
                      </div>
                      {row.error && <p className="text-red-400 text-xs">{row.error}</p>}
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setRows((r) => [...r, { productId: inventoryProducts[0]?.id || "", qty: 1, error: "" }])}
                  className="mt-2 text-pos-accent text-sm hover:underline flex items-center gap-1"
                >
                  <Plus size={14} /> Add Another Product
                </button>
              </div>

              {/* Notes */}
              <div>
                <label className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-2 block">Notes</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="w-full bg-pos-bg border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-pos-accent resize-none"
                  placeholder="Transfer notes..."
                />
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="p-4 border-t border-[hsl(216_44%_24%)] flex gap-3">
              <button onClick={onClose} className="flex-1 py-2.5 rounded-lg border border-[hsl(216_44%_24%)] text-gray-400 text-sm font-medium hover:bg-pos-bg transition-colors">Cancel</button>
              <button onClick={handleConfirm} className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-pos-accent to-pos-accent-end text-white text-sm font-semibold glow-btn transition-all">Confirm Transfer →</button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default TransferDrawer;
