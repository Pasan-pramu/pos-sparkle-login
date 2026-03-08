import { useState } from "react";
import { Supplier } from "@/data/supplierData";
import { Phone, Mail, Package, Calendar, MoreVertical, FileText, Pencil } from "lucide-react";
import { motion } from "framer-motion";

interface Props {
  suppliers: Supplier[];
  onEdit: (s: Supplier) => void;
}

const SupplierCards = ({ suppliers, onEdit }: Props) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
      {suppliers.map((s, i) => (
        <motion.div
          key={s.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-5 hover:border-pos-accent/40 transition-colors"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-[hsl(220_40%_14%)] flex items-center justify-center text-pos-accent font-bold text-lg">
                {s.companyName.split(" ").map(w => w[0]).slice(0, 2).join("")}
              </div>
              <div>
                <h3 className="text-white font-semibold text-sm">{s.companyName}</h3>
                <p className="text-gray-400 text-xs">{s.contactPerson}</p>
              </div>
            </div>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
              s.status === "Active" ? "bg-green-500/15 text-green-400" : "bg-red-500/15 text-red-400"
            }`}>{s.status}</span>
          </div>

          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <Phone size={12} /> <span>{s.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <Mail size={12} /> <span className="truncate">{s.email}</span>
            </div>
          </div>

          <div className="flex items-center justify-between mb-4 text-xs">
            <div className="flex items-center gap-1.5">
              <Package size={12} className="text-blue-400" />
              <span className="bg-blue-500/15 text-blue-400 px-2 py-0.5 rounded-full font-medium">
                {s.productsSupplied.length} products
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-400">
              <Calendar size={12} />
              <span>{getRelativeDate(s.lastOrderDate)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-[hsl(216_44%_24%)]">
            <div>
              <p className="text-[10px] text-gray-500 uppercase">Total Ordered</p>
              <p className="text-white font-semibold text-sm tabular-nums">LKR {s.totalOrdered.toLocaleString()}</p>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={() => {}}
                className="p-2 rounded-lg text-gray-400 hover:bg-[hsl(220_40%_14%)] hover:text-blue-400 transition-colors"
                title="View Orders"
              >
                <FileText size={14} />
              </button>
              <button
                onClick={() => onEdit(s)}
                className="p-2 rounded-lg text-gray-400 hover:bg-[hsl(220_40%_14%)] hover:text-white transition-colors"
                title="Edit"
              >
                <Pencil size={14} />
              </button>
              <button className="p-2 rounded-lg text-gray-400 hover:bg-[hsl(220_40%_14%)] hover:text-white transition-colors">
                <MoreVertical size={14} />
              </button>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

function getRelativeDate(dateStr: string): string {
  const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000);
  if (diff === 0) return "Today";
  if (diff === 1) return "Yesterday";
  if (diff < 30) return `${diff}d ago`;
  return `${Math.floor(diff / 30)}mo ago`;
}

export default SupplierCards;
