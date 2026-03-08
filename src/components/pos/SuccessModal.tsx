import { motion } from "framer-motion";
import { CheckCircle2, Printer, MessageCircle, RotateCcw } from "lucide-react";

interface Props {
  invoiceNo: string;
  customerName: string;
  total: number;
  paymentSummary: string;
  onClose: () => void;
}

const SuccessModal = ({ invoiceNo, customerName, total, paymentSummary, onClose }: Props) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
  >
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0.8, opacity: 0 }}
      className="bg-pos-card border border-[hsl(216_44%_24%)] rounded-2xl p-8 w-full max-w-sm text-center"
    >
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
      >
        <CheckCircle2 size={56} className="text-green-400 mx-auto" />
      </motion.div>

      <h3 className="text-white text-xl font-bold mt-4">Invoice Generated!</h3>
      <p className="text-3xl text-white font-bold mt-2 tabular-nums">{invoiceNo}</p>

      <div className="mt-4 space-y-1 text-sm">
        <p className="text-pos-muted">Customer: <span className="text-white">{customerName}</span></p>
        <p className="text-pos-muted">Total: <span className="text-white font-semibold tabular-nums">LKR {total.toLocaleString()}</span></p>
        <p className="text-pos-muted">Payment: <span className="text-white">{paymentSummary}</span></p>
      </div>

      <div className="flex gap-2 mt-6">
        <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[hsl(216_44%_24%)] text-white text-sm hover:bg-pos-bg transition-colors">
          <Printer size={16} /> Print
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-green-600 text-white text-sm hover:bg-green-500 transition-colors">
          <MessageCircle size={16} /> WhatsApp
        </button>
      </div>

      <button
        onClick={onClose}
        className="w-full mt-3 py-2.5 rounded-xl bg-gradient-to-r from-pos-accent to-pos-accent-end text-white text-sm font-semibold glow-btn transition-all"
      >
        <RotateCcw size={14} className="inline mr-1.5" /> New Sale
      </button>
    </motion.div>
  </motion.div>
);

export default SuccessModal;
