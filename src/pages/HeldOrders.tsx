import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Clock, ShoppingBag, Trash2, Play } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { MOCK_HELD_ORDERS, type HeldOrder } from "@/data/shiftData";

const formatTimeAgo = (date: Date) => {
  const mins = Math.round((Date.now() - date.getTime()) / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  return `${hrs}h ${mins % 60}m ago`;
};

const HeldOrders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState<HeldOrder[]>(MOCK_HELD_ORDERS);

  const cancelOrder = (id: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== id));
  };

  const resumeOrder = (id: string) => {
    // In real app, load items into cart and navigate to POS
    navigate("/pos");
  };

  return (
    <div className="min-h-screen bg-[hsl(220_40%_4%)]">
      {/* Header */}
      <div className="bg-[hsl(219_38%_18%)] border-b border-[hsl(216_44%_24%)] px-4 sm:px-6 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate("/pos")} className="text-[hsl(215_20%_65%)] hover:text-white transition-colors">
              <ArrowLeft size={20} />
            </button>
            <h1 className="text-white text-lg font-bold">Held Orders</h1>
            {orders.length > 0 && (
              <span className="bg-[hsl(38_92%_50%)]/15 text-[hsl(38_92%_50%)] text-xs font-semibold px-2 py-0.5 rounded-full">
                {orders.length}
              </span>
            )}
          </div>
          <button
            onClick={() => navigate("/pos")}
            className="px-4 py-2 rounded-lg bg-[hsl(210_55%_45%)] text-white text-sm font-medium hover:bg-[hsl(210_55%_50%)] transition-colors"
          >
            Back to POS
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto p-4 sm:p-6">
        {orders.length === 0 ? (
          /* Empty state */
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] p-12 text-center mt-8"
          >
            <div className="w-16 h-16 rounded-full bg-[hsl(220_40%_11%)] flex items-center justify-center mx-auto mb-4">
              <Clock size={28} className="text-[hsl(215_20%_50%)]" />
            </div>
            <h3 className="text-white text-lg font-semibold mb-2">No held orders</h3>
            <p className="text-[hsl(215_20%_65%)] text-sm">Orders you park will appear here.</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <AnimatePresence>
              {orders.map((order, i) => (
                <motion.div
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] border-l-4 border-l-[hsl(38_92%_50%)] overflow-hidden"
                >
                  <div className="p-4">
                    {/* Top row */}
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-white font-semibold text-sm">Hold #{order.holdNumber}</span>
                          <span className="text-[hsl(215_20%_65%)] text-xs flex items-center gap-1">
                            <Clock size={11} />
                            {formatTimeAgo(order.heldAt)}
                          </span>
                        </div>
                        <p className="text-[hsl(215_20%_65%)] text-xs mt-0.5">{order.customerName}</p>
                      </div>
                      <span className="bg-[hsl(38_92%_50%)]/15 text-[hsl(38_92%_50%)] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                        Held
                      </span>
                    </div>

                    {/* Items */}
                    <div className="bg-[hsl(220_40%_11%)] rounded-lg p-3 mb-3">
                      <p className="text-[hsl(215_20%_65%)] text-xs mb-1.5 flex items-center gap-1">
                        <ShoppingBag size={12} />
                        {order.items.length} items
                      </p>
                      <p className="text-white text-xs leading-relaxed">
                        {order.items.map((it) => it.name).join(", ")}
                      </p>
                    </div>

                    {/* Total */}
                    <p className="text-white text-lg font-bold tabular-nums mb-3">
                      LKR {order.total.toLocaleString()}
                    </p>

                    {/* Actions */}
                    <button
                      onClick={() => resumeOrder(order.id)}
                      className="w-full py-2.5 rounded-lg bg-[hsl(210_55%_45%)] text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-[hsl(210_55%_50%)] transition-colors mb-2"
                    >
                      <Play size={14} /> Resume Order →
                    </button>
                    <button
                      onClick={() => cancelOrder(order.id)}
                      className="w-full text-center text-red-400 text-xs font-medium hover:text-red-300 transition-colors flex items-center justify-center gap-1 py-1"
                    >
                      <Trash2 size={12} /> Cancel Hold
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
};

export default HeldOrders;
