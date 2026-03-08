import { useState } from "react";
import { Search, X, Minus, Plus, Truck, ChevronDown, ChevronUp, Banknote, CreditCard, Smartphone, Building2, PlusCircle, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import type { CartItem, Customer, PaymentMethod, PaymentEntry } from "@/data/posData";
import { CUSTOMERS } from "@/data/posData";

interface Props {
  items: CartItem[];
  priceTier: "Retail" | "Wholesale";
  onPriceTierChange: (tier: "Retail" | "Wholesale") => void;
  onUpdateQty: (variantId: string, delta: number) => void;
  onRemoveItem: (variantId: string) => void;
  onCheckout: () => void;
  onHold: () => void;
  selectedCustomer: Customer | null;
  onSelectCustomer: (customer: Customer | null) => void;
}

const paymentMethods: { method: PaymentMethod; label: string; icon: React.ReactNode }[] = [
  { method: "cash", label: "Cash", icon: <Banknote size={16} /> },
  { method: "card", label: "Card", icon: <CreditCard size={16} /> },
  { method: "mobile", label: "Mobile", icon: <Smartphone size={16} /> },
  { method: "bank", label: "Bank", icon: <Building2 size={16} /> },
];

const OrderCart = ({
  items, priceTier, onPriceTierChange, onUpdateQty, onRemoveItem,
  onCheckout, onHold, selectedCustomer, onSelectCustomer,
}: Props) => {
  const [customerSearch, setCustomerSearch] = useState("");
  const [showCustomerDropdown, setShowCustomerDropdown] = useState(false);
  const [deliveryEnabled, setDeliveryEnabled] = useState(false);
  const [deliveryCharge, setDeliveryCharge] = useState(0);
  const [discount, setDiscount] = useState(0);
  const [showDelivery, setShowDelivery] = useState(false);
  const [payments, setPayments] = useState<PaymentEntry[]>([
    { id: "pay1", method: "cash", amount: 0 },
  ]);
  const [cashTendered, setCashTendered] = useState(0);

  const subtotal = items.reduce((s, i) => s + i.lineTotal, 0);
  const grandTotal = subtotal + (deliveryEnabled ? deliveryCharge : 0) - discount;
  const totalPaid = payments.reduce((s, p) => s + p.amount, 0);
  const remaining = grandTotal - totalPaid;
  const hasCash = payments.some((p) => p.method === "cash");
  const changeDue = hasCash ? Math.max(0, cashTendered - remaining - totalPaid + payments.find(p => p.method === "cash")!.amount) : 0;

  const filteredCustomers = CUSTOMERS.filter(
    (c) => c.name.toLowerCase().includes(customerSearch.toLowerCase()) || c.phone.includes(customerSearch)
  );

  const addPaymentRow = () => {
    setPayments([...payments, { id: `pay${Date.now()}`, method: "card", amount: 0 }]);
  };

  const updatePayment = (id: string, field: "method" | "amount", value: any) => {
    setPayments(payments.map((p) => (p.id === id ? { ...p, [field]: field === "amount" ? Number(value) || 0 : value } : p)));
  };

  const removePayment = (id: string) => {
    if (payments.length > 1) setPayments(payments.filter((p) => p.id !== id));
  };

  return (
    <div className="flex flex-col h-full bg-pos-card">
      {/* Customer Section */}
      <div className="p-4 border-b border-[hsl(216_44%_24%)]">
        {selectedCustomer ? (
          <div className="flex items-center justify-between bg-pos-bg rounded-lg px-3 py-2">
            <div>
              <p className="text-white text-sm font-medium">{selectedCustomer.name}</p>
              <p className="text-pos-muted text-xs">{selectedCustomer.phone}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${selectedCustomer.tier === "Wholesale" ? "bg-purple-500/15 text-purple-400" : "bg-pos-accent/15 text-pos-accent"}`}>
                {selectedCustomer.tier}
              </span>
              <button onClick={() => onSelectCustomer(null)} className="text-gray-500 hover:text-white">
                <X size={14} />
              </button>
            </div>
          </div>
        ) : (
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
            <input
              value={customerSearch}
              onChange={(e) => { setCustomerSearch(e.target.value); setShowCustomerDropdown(true); }}
              onFocus={() => setShowCustomerDropdown(true)}
              placeholder="Find customer by name/phone"
              className="w-full bg-pos-bg border border-[hsl(216_44%_24%)] rounded-lg pl-8 pr-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pos-accent/50 transition-colors"
            />
            <AnimatePresence>
              {showCustomerDropdown && customerSearch && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  className="absolute top-full left-0 right-0 mt-1 bg-pos-bg border border-[hsl(216_44%_24%)] rounded-lg overflow-hidden z-10 shadow-xl"
                >
                  {filteredCustomers.length ? filteredCustomers.map((c) => (
                    <button
                      key={c.id}
                      onClick={() => { onSelectCustomer(c); setCustomerSearch(""); setShowCustomerDropdown(false); onPriceTierChange(c.tier); }}
                      className="w-full flex items-center justify-between px-3 py-2.5 hover:bg-pos-card transition-colors text-left"
                    >
                      <div>
                        <p className="text-white text-sm">{c.name}</p>
                        <p className="text-gray-500 text-xs">{c.phone}</p>
                      </div>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded ${c.tier === "Wholesale" ? "bg-purple-500/15 text-purple-400" : "bg-pos-accent/15 text-pos-accent"}`}>
                        {c.tier}
                      </span>
                    </button>
                  )) : (
                    <p className="text-gray-500 text-xs p-3">No customers found</p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* Price Tier Toggle */}
        <div className="flex mt-3 bg-pos-bg rounded-lg p-1">
          {(["Retail", "Wholesale"] as const).map((tier) => (
            <button
              key={tier}
              onClick={() => onPriceTierChange(tier)}
              className={`flex-1 text-xs py-1.5 rounded-md font-medium transition-all ${
                priceTier === tier ? "bg-pos-accent text-white" : "text-gray-400 hover:text-white"
              }`}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <p className="text-sm">Cart is empty</p>
            <p className="text-xs mt-1">Add products to begin</p>
          </div>
        ) : (
          <div>
            {items.map((item, i) => (
              <div
                key={item.variantId}
                className={`flex items-center gap-3 px-4 py-3 hover:bg-[hsl(216_44%_24%/0.5)] transition-colors ${i % 2 === 0 ? "bg-transparent" : "bg-pos-bg/30"}`}
              >
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{item.name}</p>
                  <p className="text-gray-500 text-xs">{item.flavor} · {item.size}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => onUpdateQty(item.variantId, -1)} className="w-6 h-6 rounded bg-pos-bg text-gray-400 hover:text-white flex items-center justify-center">
                    <Minus size={12} />
                  </button>
                  <span className="text-white text-sm w-6 text-center tabular-nums">{item.qty}</span>
                  <button onClick={() => onUpdateQty(item.variantId, 1)} className="w-6 h-6 rounded bg-pos-bg text-gray-400 hover:text-white flex items-center justify-center">
                    <Plus size={12} />
                  </button>
                </div>
                <p className="text-white text-sm font-medium tabular-nums w-20 text-right">
                  {item.lineTotal.toLocaleString()}
                </p>
                <button onClick={() => onRemoveItem(item.variantId)} className="text-gray-500 hover:text-red-400 transition-colors">
                  <X size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Delivery Toggle */}
      <div className="border-t border-[hsl(216_44%_24%)]">
        <button
          onClick={() => setShowDelivery(!showDelivery)}
          className="w-full flex items-center justify-between px-4 py-2.5 text-sm text-pos-muted hover:text-white transition-colors"
        >
          <span className="flex items-center gap-2"><Truck size={14} /> Delivery</span>
          {showDelivery ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
        <AnimatePresence>
          {showDelivery && (
            <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
              <div className="px-4 pb-3 space-y-2">
                <label className="flex items-center gap-2 text-sm text-gray-400 cursor-pointer">
                  <input type="checkbox" checked={deliveryEnabled} onChange={(e) => setDeliveryEnabled(e.target.checked)} className="accent-[hsl(210_55%_45%)]" />
                  Enable delivery
                </label>
                {deliveryEnabled && (
                  <>
                    <input placeholder="Delivery address" className="w-full bg-pos-bg border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pos-accent/50" />
                    <input
                      type="number" placeholder="Delivery charge"
                      value={deliveryCharge || ""}
                      onChange={(e) => setDeliveryCharge(Number(e.target.value) || 0)}
                      className="w-full bg-pos-bg border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-pos-accent/50 tabular-nums"
                    />
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Totals */}
      <div className="bg-pos-bg rounded-t-xl mx-2 p-4 space-y-2 text-sm">
        <div className="flex justify-between text-pos-muted">
          <span>Subtotal</span>
          <span className="tabular-nums text-white">{subtotal.toLocaleString()}</span>
        </div>
        {deliveryEnabled && deliveryCharge > 0 && (
          <div className="flex justify-between text-pos-muted">
            <span>Delivery</span>
            <span className="tabular-nums text-white">{deliveryCharge.toLocaleString()}</span>
          </div>
        )}
        <div className="flex justify-between items-center text-pos-muted">
          <span>Discount</span>
          <input
            type="number" value={discount || ""}
            onChange={(e) => setDiscount(Number(e.target.value) || 0)}
            className="w-24 bg-pos-card border border-[hsl(216_44%_24%)] rounded px-2 py-1 text-right text-white text-sm tabular-nums focus:outline-none focus:border-pos-accent/50"
            placeholder="0"
          />
        </div>
        <div className="flex justify-between pt-2 border-t border-[hsl(216_44%_24%)]">
          <span className="text-white font-semibold">Grand Total</span>
          <span className="text-white font-bold text-lg tabular-nums">LKR {grandTotal.toLocaleString()}</span>
        </div>
      </div>

      {/* Payment */}
      <div className="px-4 py-3 space-y-2">
        {payments.map((pay, idx) => (
          <div key={pay.id} className="flex items-center gap-2">
            <div className="flex gap-1">
              {paymentMethods.map((pm) => (
                <button
                  key={pm.method}
                  onClick={() => updatePayment(pay.id, "method", pm.method)}
                  className={`p-1.5 rounded-lg transition-all ${
                    pay.method === pm.method
                      ? "bg-pos-accent text-white shadow-[0_0_8px_hsl(210_55%_45%/0.4)]"
                      : "bg-pos-bg text-gray-500 hover:text-white"
                  }`}
                  title={pm.label}
                >
                  {pm.icon}
                </button>
              ))}
            </div>
            <input
              type="number"
              value={pay.amount || ""}
              onChange={(e) => updatePayment(pay.id, "amount", e.target.value)}
              placeholder="Amount"
              className="flex-1 bg-pos-bg border border-[hsl(216_44%_24%)] rounded-lg px-3 py-1.5 text-sm text-white tabular-nums focus:outline-none focus:border-pos-accent/50"
            />
            {payments.length > 1 && (
              <button onClick={() => removePayment(pay.id)} className="text-gray-500 hover:text-red-400">
                <Trash2 size={14} />
              </button>
            )}
          </div>
        ))}

        <button onClick={addPaymentRow} className="flex items-center gap-1.5 text-pos-accent text-xs hover:underline">
          <PlusCircle size={14} /> Add Payment
        </button>

        {/* Remaining */}
        <div className={`text-center text-sm font-medium py-1 rounded ${remaining > 0 ? "text-orange-400" : "text-green-400"}`}>
          {remaining > 0 ? `Remaining: LKR ${remaining.toLocaleString()}` : remaining === 0 && grandTotal > 0 ? "✓ Fully Paid" : ""}
        </div>

        {/* Cash tender */}
        {hasCash && (
          <div className="flex items-center gap-2 text-sm">
            <span className="text-pos-muted whitespace-nowrap">Cash tendered:</span>
            <input
              type="number"
              value={cashTendered || ""}
              onChange={(e) => setCashTendered(Number(e.target.value) || 0)}
              className="flex-1 bg-pos-bg border border-[hsl(216_44%_24%)] rounded-lg px-3 py-1.5 text-white tabular-nums focus:outline-none focus:border-pos-accent/50"
            />
            {cashTendered > 0 && (
              <span className="text-green-400 font-medium tabular-nums whitespace-nowrap">Change: {changeDue.toLocaleString()}</span>
            )}
          </div>
        )}
      </div>

      {/* Bottom Actions */}
      <div className="p-4 pt-2 flex gap-2">
        <button
          onClick={onHold}
          className="flex-1 py-2.5 rounded-xl border border-[hsl(216_44%_24%)] text-gray-400 text-sm font-medium hover:border-gray-500 hover:text-white transition-all"
        >
          Hold Order
        </button>
        <button
          onClick={onCheckout}
          disabled={items.length === 0}
          className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-pos-accent to-pos-accent-end text-white text-sm font-semibold glow-btn transition-all disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Generate Invoice →
        </button>
      </div>
    </div>
  );
};

export default OrderCart;
