import { useState } from "react";
import { X, Plus } from "lucide-react";
import { Supplier } from "@/data/supplierData";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  open: boolean;
  onClose: () => void;
  supplier?: Supplier | null;
}

const paymentTermsOptions = ["COD", "Net 15", "Net 30", "Net 45", "Net 60"];

const SupplierFormModal = ({ open, onClose, supplier }: Props) => {
  const [productInput, setProductInput] = useState("");
  const [products, setProducts] = useState<string[]>(supplier?.productsSupplied || []);

  const addProduct = () => {
    const val = productInput.trim();
    if (val && !products.includes(val)) {
      setProducts([...products, val]);
      setProductInput("");
    }
  };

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
          className="relative bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] w-full max-w-lg max-h-[90vh] overflow-y-auto z-10"
        >
          <div className="flex items-center justify-between p-5 border-b border-[hsl(216_44%_24%)]">
            <h2 className="text-white font-semibold text-lg">
              {supplier ? "Edit Supplier" : "Add Supplier"}
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="p-5 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-gray-400 text-xs mb-1.5 block">Company Name</label>
                <input defaultValue={supplier?.companyName} className="w-full bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:border-pos-accent outline-none" />
              </div>
              <div>
                <label className="text-gray-400 text-xs mb-1.5 block">Contact Person</label>
                <input defaultValue={supplier?.contactPerson} className="w-full bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:border-pos-accent outline-none" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-gray-400 text-xs mb-1.5 block">Phone</label>
                <input defaultValue={supplier?.phone} className="w-full bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:border-pos-accent outline-none" />
              </div>
              <div>
                <label className="text-gray-400 text-xs mb-1.5 block">Email</label>
                <input defaultValue={supplier?.email} className="w-full bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:border-pos-accent outline-none" />
              </div>
            </div>

            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">WhatsApp Number</label>
              <input defaultValue={supplier?.whatsapp} placeholder="Optional" className="w-full bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:border-pos-accent outline-none" />
            </div>

            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">Address</label>
              <textarea defaultValue={supplier?.address} rows={2} className="w-full bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:border-pos-accent outline-none resize-none" />
            </div>

            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">Products Supplied</label>
              <div className="flex gap-2 mb-2">
                <input
                  value={productInput}
                  onChange={e => setProductInput(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && (e.preventDefault(), addProduct())}
                  placeholder="Type product name..."
                  className="flex-1 bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm focus:border-pos-accent outline-none"
                />
                <button onClick={addProduct} className="px-3 py-2 rounded-lg bg-pos-accent text-white text-sm hover:bg-pos-accent/80">
                  <Plus size={16} />
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {products.map(p => (
                  <span key={p} className="bg-blue-500/15 text-blue-400 px-2.5 py-1 rounded-full text-xs flex items-center gap-1.5">
                    {p}
                    <button onClick={() => setProducts(products.filter(x => x !== p))} className="hover:text-white">
                      <X size={10} />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">Payment Terms</label>
              <select defaultValue={supplier?.paymentTerms || "Net 30"} className="w-full bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:border-pos-accent outline-none">
                {paymentTermsOptions.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">Notes</label>
              <textarea defaultValue={supplier?.notes} rows={2} placeholder="Optional notes..." className="w-full bg-[hsl(220_40%_10%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:border-pos-accent outline-none resize-none" />
            </div>
          </div>

          <div className="p-5 border-t border-[hsl(216_44%_24%)] flex justify-end gap-3">
            <button onClick={onClose} className="px-4 py-2.5 rounded-lg text-gray-400 hover:text-white text-sm transition-colors">
              Cancel
            </button>
            <button onClick={onClose} className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-pos-accent to-pos-accent-end text-white text-sm font-medium hover:opacity-90 transition-opacity">
              {supplier ? "Update Supplier" : "Save Supplier"}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default SupplierFormModal;
