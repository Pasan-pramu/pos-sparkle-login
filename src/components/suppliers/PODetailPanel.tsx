import { PurchaseOrderFull } from "@/data/supplierData";
import { X, Check } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  po: PurchaseOrderFull;
  onClose: () => void;
}

const steps = ["Draft", "Sent to Supplier", "Confirmed", "In Transit", "Received"];

const statusColors: Record<string, string> = {
  Draft: "bg-gray-500",
  "Sent to Supplier": "bg-blue-500",
  Confirmed: "bg-purple-500",
  "In Transit": "bg-orange-500",
  Received: "bg-green-500",
  Cancelled: "bg-red-500",
};

const PODetailPanel = ({ po, onClose }: Props) => {
  const currentStep = po.status === "Cancelled" ? -1 : steps.indexOf(po.status);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="relative w-full max-w-xl bg-[hsl(220_40%_8%)] h-full overflow-y-auto z-10"
      >
        <div className="flex items-center justify-between p-5 border-b border-[hsl(216_44%_24%)] sticky top-0 bg-[hsl(220_40%_8%)]">
          <div>
            <h2 className="text-white font-semibold text-lg">{po.poNumber}</h2>
            <p className="text-gray-400 text-xs">{po.supplierName}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-5 space-y-6">
          {/* Status Timeline */}
          <div>
            <h3 className="text-gray-400 text-xs uppercase mb-4">Status Timeline</h3>
            {po.status === "Cancelled" ? (
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-red-400 text-sm">
                This order was cancelled.
              </div>
            ) : (
              <div className="flex items-center gap-1">
                {steps.map((step, i) => {
                  const done = i <= currentStep;
                  const active = i === currentStep;
                  return (
                    <div key={step} className="flex items-center flex-1">
                      <div className="flex flex-col items-center flex-1">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          done ? statusColors[step] + " text-white" : "bg-[hsl(216_44%_24%)] text-gray-500"
                        } ${active ? "ring-2 ring-offset-2 ring-offset-[hsl(220_40%_8%)] ring-pos-accent" : ""}`}>
                          {done ? <Check size={12} /> : i + 1}
                        </div>
                        <span className={`text-[9px] mt-1.5 text-center leading-tight ${done ? "text-gray-300" : "text-gray-600"}`}>
                          {step}
                        </span>
                      </div>
                      {i < steps.length - 1 && (
                        <div className={`h-0.5 flex-1 -mt-4 ${i < currentStep ? "bg-pos-accent" : "bg-[hsl(216_44%_24%)]"}`} />
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-pos-card rounded-lg p-3">
              <p className="text-gray-500 text-[10px] uppercase">Order Date</p>
              <p className="text-white text-sm font-medium">{po.date}</p>
            </div>
            <div className="bg-pos-card rounded-lg p-3">
              <p className="text-gray-500 text-[10px] uppercase">Expected Delivery</p>
              <p className="text-white text-sm font-medium">{po.expectedDelivery}</p>
            </div>
            <div className="bg-pos-card rounded-lg p-3">
              <p className="text-gray-500 text-[10px] uppercase">Delivery To</p>
              <p className="text-white text-sm font-medium">{po.deliveryAddress}</p>
            </div>
            <div className="bg-pos-card rounded-lg p-3">
              <p className="text-gray-500 text-[10px] uppercase">Total Amount</p>
              <p className="text-white text-sm font-bold">LKR {po.totalAmount.toLocaleString()}</p>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-gray-400 text-xs uppercase mb-3">Products</h3>
            <div className="rounded-xl border border-[hsl(216_44%_24%)] overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[hsl(216_44%_18%)] text-gray-400 text-xs">
                    <th className="text-left px-3 py-2">Product</th>
                    <th className="text-center px-2 py-2">Qty</th>
                    <th className="text-right px-2 py-2">Unit Cost</th>
                    <th className="text-right px-3 py-2">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {po.products.map((p, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-pos-card" : "bg-[hsl(220_40%_6%)]"}>
                      <td className="px-3 py-2">
                        <p className="text-white text-xs font-medium">{p.productName}</p>
                        <p className="text-gray-500 text-[10px]">{p.variant}</p>
                      </td>
                      <td className="px-2 py-2 text-center text-gray-300 text-xs tabular-nums">{p.qty}</td>
                      <td className="px-2 py-2 text-right text-gray-400 text-xs tabular-nums">LKR {p.unitCost.toLocaleString()}</td>
                      <td className="px-3 py-2 text-right text-white text-xs font-medium tabular-nums">LKR {p.lineTotal.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="bg-[hsl(216_44%_18%)] px-3 py-2 flex justify-between">
                <span className="text-gray-400 text-xs font-medium">Grand Total</span>
                <span className="text-white text-sm font-bold tabular-nums">LKR {po.totalAmount.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          {po.notes && (
            <div>
              <h3 className="text-gray-400 text-xs uppercase mb-2">Notes</h3>
              <p className="text-gray-300 text-sm bg-pos-card rounded-lg p-3">{po.notes}</p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            {po.status === "In Transit" && (
              <button className="flex-1 py-2.5 rounded-lg bg-green-600 text-white text-sm font-medium hover:bg-green-700 transition-colors">
                Mark as Received
              </button>
            )}
            {po.status === "Draft" && (
              <>
                <button className="flex-1 py-2.5 rounded-lg bg-gradient-to-r from-pos-accent to-pos-accent-end text-white text-sm font-medium hover:opacity-90 transition-opacity">
                  Send to Supplier →
                </button>
                <button className="px-4 py-2.5 rounded-lg border border-red-500/30 text-red-400 text-sm hover:bg-red-500/10 transition-colors">
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default PODetailPanel;
