import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { CustomerData } from "@/data/customerData";
import { Switch } from "@/components/ui/switch";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface Props {
  open: boolean;
  onClose: () => void;
  customer?: CustomerData | null;
  onSave: (customer: CustomerData) => void;
}

const CustomerFormModal = ({ open, onClose, customer, onSave }: Props) => {
  const isEdit = !!customer;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [tier, setTier] = useState<"Retail" | "Wholesale">("Retail");
  const [branch, setBranch] = useState("Branch 01");
  const [creditEnabled, setCreditEnabled] = useState(false);
  const [creditLimit, setCreditLimit] = useState(0);
  const [loyaltyEnrolled, setLoyaltyEnrolled] = useState(true);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (customer) {
      setName(customer.name);
      setPhone(customer.phone);
      setEmail(customer.email);
      setTier(customer.tier);
      setBranch(customer.preferredBranch);
      setCreditEnabled(customer.creditEnabled);
      setCreditLimit(customer.creditLimit);
      setLoyaltyEnrolled(customer.loyaltyEnrolled);
      setNotes(customer.notes);
    } else {
      setName(""); setPhone("+94 "); setEmail(""); setTier("Retail");
      setBranch("Branch 01"); setCreditEnabled(false); setCreditLimit(0);
      setLoyaltyEnrolled(true); setNotes("");
    }
  }, [customer, open]);

  const branchColors: Record<string, string> = { "Branch 01": "#E53935", "Branch 02": "#1E88E5", "Branch 03": "#43A047" };

  const handleSave = () => {
    if (!name.trim() || !phone.trim()) {
      toast.error("Name and phone are required");
      return;
    }
    onSave({
      id: customer?.id || `c-${Date.now()}`,
      name, phone, email, tier,
      totalPurchases: customer?.totalPurchases || 0,
      visitCount: customer?.visitCount || 0,
      loyaltyPoints: customer?.loyaltyPoints || 0,
      creditBalance: customer?.creditBalance || 0,
      creditLimit: creditEnabled ? creditLimit : 0,
      creditEnabled,
      lastPurchase: customer?.lastPurchase || new Date().toISOString().split("T")[0],
      preferredBranch: branch,
      branchColor: branchColors[branch] || "#6B7280",
      memberSince: customer?.memberSince || new Date().toISOString().split("T")[0],
      active: customer?.active ?? true,
      notes,
      loyaltyEnrolled,
      preferredProducts: customer?.preferredProducts || [],
    });
    onClose();
  };

  if (!open) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
          onClick={e => e.stopPropagation()}
          className="w-full h-full md:h-auto md:max-w-lg md:max-h-[90vh] overflow-y-auto bg-pos-card rounded-none md:rounded-2xl border border-[hsl(216_44%_24%)] shadow-2xl"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between p-5 border-b border-[hsl(216_44%_24%)] bg-pos-card md:rounded-t-2xl">
            <h2 className="text-white text-lg font-bold">{isEdit ? "Edit Customer" : "Add New Customer"}</h2>
            <button onClick={onClose} className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[hsl(216_44%_24%)]"><X size={20} /></button>
          </div>

          <div className="p-5 space-y-5">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="text-pos-muted text-xs mb-1 block">Full Name *</label>
                <input value={name} onChange={e => setName(e.target.value)} className="w-full bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-pos-accent" placeholder="Customer name" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-pos-muted text-xs mb-1 block">Phone *</label>
                  <input value={phone} onChange={e => setPhone(e.target.value)} className="w-full bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-pos-accent" placeholder="+94 7X-XXX-XXXX" />
                </div>
                <div>
                  <label className="text-pos-muted text-xs mb-1 block">Email</label>
                  <input value={email} onChange={e => setEmail(e.target.value)} className="w-full bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-pos-accent" placeholder="email@example.com" />
                </div>
              </div>
            </div>

            {/* Price Tier */}
            <div>
              <label className="text-pos-muted text-xs mb-2 block">Price Tier</label>
              <div className="grid grid-cols-2 gap-3">
                {(["Retail", "Wholesale"] as const).map(t => (
                  <button
                    key={t}
                    onClick={() => setTier(t)}
                    className={`p-4 rounded-xl border-2 text-center transition-all ${
                      tier === t
                        ? t === "Retail" ? "border-[#2E75B6] bg-[#2E75B6]/10" : "border-[#9333EA] bg-[#9333EA]/10"
                        : "border-[hsl(216_44%_24%)] bg-[hsl(220_40%_8%)]"
                    }`}
                  >
                    <p className={`text-sm font-semibold ${tier === t ? "text-white" : "text-gray-500"}`}>{t}</p>
                    <p className="text-[10px] text-pos-muted mt-0.5">{t === "Retail" ? "Standard pricing" : "Bulk discount pricing"}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Branch */}
            <div>
              <label className="text-pos-muted text-xs mb-1 block">Preferred Branch</label>
              <select value={branch} onChange={e => setBranch(e.target.value)} className="w-full bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-pos-accent">
                <option>Branch 01</option>
                <option>Branch 02</option>
                <option>Branch 03</option>
              </select>
            </div>

            {/* Credit */}
            <div className="bg-[hsl(220_40%_8%)] rounded-lg p-3 border border-[hsl(216_44%_24%)]">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white text-sm font-medium">Credit Account</span>
                <Switch checked={creditEnabled} onCheckedChange={setCreditEnabled} className="data-[state=checked]:bg-pos-accent" />
              </div>
              {creditEnabled && (
                <div>
                  <label className="text-pos-muted text-xs mb-1 block">Credit Limit (LKR)</label>
                  <input type="number" value={creditLimit || ""} onChange={e => setCreditLimit(Number(e.target.value))} className="w-full bg-pos-card border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-pos-accent tabular-nums" placeholder="200000" />
                </div>
              )}
            </div>

            {/* Loyalty */}
            <div className="flex items-center justify-between bg-[hsl(220_40%_8%)] rounded-lg p-3 border border-[hsl(216_44%_24%)]">
              <span className="text-white text-sm font-medium">Auto-enroll in Loyalty Program</span>
              <Switch checked={loyaltyEnrolled} onCheckedChange={setLoyaltyEnrolled} className="data-[state=checked]:bg-yellow-500" />
            </div>

            {/* Notes */}
            <div>
              <label className="text-pos-muted text-xs mb-1 block">Notes</label>
              <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} className="w-full bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-pos-accent resize-none" placeholder="Any notes about this customer..." />
            </div>
          </div>

          <div className="sticky bottom-0 flex items-center justify-end gap-3 p-5 border-t border-[hsl(216_44%_24%)] bg-pos-card md:rounded-b-2xl">
            <button onClick={onClose} className="px-4 py-2.5 rounded-lg border border-[hsl(216_44%_24%)] text-gray-400 text-sm hover:bg-[hsl(216_44%_24%)] hover:text-white transition-colors">Cancel</button>
            <button onClick={handleSave} className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-pos-accent to-pos-accent-end text-white text-sm font-medium hover:opacity-90 transition-opacity glow-btn">
              {isEdit ? "Update Customer" : "Save Customer"}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CustomerFormModal;
