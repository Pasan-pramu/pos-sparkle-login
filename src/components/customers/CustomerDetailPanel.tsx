import { useState } from "react";
import { X, Star, CreditCard, ShoppingBag, Calendar, Receipt, TrendingUp, Banknote } from "lucide-react";
import { CustomerData, getCustomerInvoices, getLoyaltyHistory, getCreditTransactions } from "@/data/customerData";
import { Switch } from "@/components/ui/switch";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";

interface Props {
  customer: CustomerData | null;
  open: boolean;
  onClose: () => void;
}

const tierColors = { Retail: "#2E75B6", Wholesale: "#9333EA" };

const getRelativeTime = (dateStr: string) => {
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  return `${days} days ago`;
};

const CustomerDetailPanel = ({ customer, open, onClose }: Props) => {
  const [activeTab, setActiveTab] = useState(0);

  if (!customer) return null;

  const invoices = getCustomerInvoices(customer.id);
  const loyalty = getLoyaltyHistory(customer.id);
  const creditTxns = getCreditTransactions(customer.id);
  const avgOrder = customer.visitCount > 0 ? Math.round(customer.totalPurchases / customer.visitCount) : 0;
  const creditUsed = customer.creditEnabled ? customer.creditBalance : 0;
  const creditAvail = customer.creditEnabled ? customer.creditLimit - customer.creditBalance : 0;
  const creditPct = customer.creditLimit > 0 ? (creditUsed / customer.creditLimit) * 100 : 0;
  const initials = customer.name.split(" ").map(n => n[0]).join("").substring(0, 2);
  const tierColor = tierColors[customer.tier];

  const tabs = ["Overview", "Purchase History", "Loyalty Points", "Credit Account"];

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:block"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 h-full w-full md:w-[520px] z-50 bg-[hsl(220_40%_8%)] border-l border-[hsl(216_44%_24%)] flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-5 border-b border-[hsl(216_44%_24%)] shrink-0">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center text-white text-xl font-bold" style={{ backgroundColor: `${tierColor}30`, border: `2px solid ${tierColor}` }}>
                    {initials}
                  </div>
                  <div>
                    <h2 className="text-white text-lg font-bold">{customer.name}</h2>
                    <p className="text-pos-muted text-sm">{customer.phone}</p>
                    <p className="text-pos-muted text-xs">{customer.email}</p>
                  </div>
                </div>
                <button onClick={onClose} className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[hsl(216_44%_24%)] transition-colors">
                  <X size={20} />
                </button>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ backgroundColor: `${tierColor}20`, color: tierColor, border: `1px solid ${tierColor}40` }}>
                  {customer.tier}
                </span>
                {customer.active ? (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/15 text-green-400 border border-green-500/30">Active</span>
                ) : (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/15 text-red-400 border border-red-500/30">Inactive</span>
                )}
                <span className="text-pos-muted text-xs ml-auto">Member since {customer.memberSince}</span>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-0 overflow-x-auto border-b border-[hsl(216_44%_24%)] shrink-0">
              {tabs.map((tab, i) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(i)}
                  className={`px-4 py-2.5 text-xs font-medium whitespace-nowrap transition-colors border-b-2 -mb-[1px] ${
                    activeTab === i ? "border-pos-accent text-white" : "border-transparent text-gray-500 hover:text-gray-300"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {activeTab === 0 && (
                <>
                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: "Total Spent", value: `LKR ${customer.totalPurchases.toLocaleString()}`, icon: ShoppingBag, color: "text-green-400" },
                      { label: "Total Visits", value: customer.visitCount.toString(), icon: Calendar, color: "text-blue-400" },
                      { label: "Avg Order", value: `LKR ${avgOrder.toLocaleString()}`, icon: TrendingUp, color: "text-purple-400" },
                      { label: "Loyalty Points", value: customer.loyaltyPoints.toLocaleString(), icon: Star, color: "text-yellow-400" },
                    ].map(s => (
                      <div key={s.label} className="bg-pos-card rounded-lg border border-[hsl(216_44%_24%)] p-3">
                        <div className="flex items-center gap-2 mb-1">
                          <s.icon size={14} className={s.color} />
                          <span className="text-pos-muted text-[10px]">{s.label}</span>
                        </div>
                        <p className="text-white font-bold text-sm tabular-nums">{s.value}</p>
                      </div>
                    ))}
                  </div>

                  {/* Credit card */}
                  {customer.creditEnabled && (
                    <div className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-4">
                      <h4 className="text-white text-sm font-semibold mb-3 flex items-center gap-2">
                        <CreditCard size={14} className="text-orange-400" /> Credit Account
                      </h4>
                      <div className="grid grid-cols-3 gap-3 mb-3 text-center">
                        <div>
                          <p className="text-pos-muted text-[10px]">Limit</p>
                          <p className="text-white text-xs font-bold tabular-nums">LKR {customer.creditLimit.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-pos-muted text-[10px]">Used</p>
                          <p className="text-orange-400 text-xs font-bold tabular-nums">LKR {creditUsed.toLocaleString()}</p>
                        </div>
                        <div>
                          <p className="text-pos-muted text-[10px]">Available</p>
                          <p className="text-green-400 text-xs font-bold tabular-nums">LKR {creditAvail.toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="w-full h-2 bg-[hsl(220_40%_6%)] rounded-full overflow-hidden">
                        <div className={`h-full rounded-full transition-all ${creditPct > 80 ? "bg-red-500" : creditPct > 50 ? "bg-orange-500" : "bg-green-500"}`} style={{ width: `${creditPct}%` }} />
                      </div>
                      {creditUsed > 0 && (
                        <button onClick={() => toast.info("Settle payment feature")} className="mt-3 w-full py-2 rounded-lg bg-orange-500/10 text-orange-400 text-xs border border-orange-500/20 hover:bg-orange-500/20 transition-colors">
                          Settle Payment
                        </button>
                      )}
                    </div>
                  )}

                  {/* Preferred */}
                  <div className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-4">
                    <h4 className="text-white text-xs font-semibold mb-2">Preferred Branch</h4>
                    <span className="text-xs px-2 py-0.5 rounded-full" style={{ backgroundColor: `${customer.branchColor}20`, color: customer.branchColor, border: `1px solid ${customer.branchColor}30` }}>
                      {customer.preferredBranch}
                    </span>
                    {customer.preferredProducts.length > 0 && (
                      <>
                        <h4 className="text-white text-xs font-semibold mt-3 mb-2">Top Products</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {customer.preferredProducts.map(p => (
                            <span key={p} className="text-[10px] px-2 py-0.5 rounded-full bg-pos-accent/10 text-pos-accent border border-pos-accent/20">{p}</span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </>
              )}

              {activeTab === 1 && (
                <div className="space-y-2">
                  {invoices.map((inv, i) => (
                    <div key={inv.id} className={`rounded-lg p-3 border border-[hsl(216_44%_24%/0.5)] ${i % 2 === 0 ? "bg-pos-card" : "bg-[hsl(220_40%_6%)]"} hover:bg-[hsl(219_38%_20%)] cursor-pointer transition-colors`}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-pos-accent text-xs font-mono">{inv.invoiceNo}</span>
                        <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                          inv.status === "Paid" ? "bg-green-500/15 text-green-400 border-green-500/30" :
                          inv.status === "Credit" ? "bg-orange-500/15 text-orange-400 border-orange-500/30" :
                          "bg-yellow-500/15 text-yellow-400 border-yellow-500/30"
                        }`}>{inv.status}</span>
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-3 text-pos-muted">
                          <span>{inv.date}</span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded-full" style={{ backgroundColor: `${inv.branchColor}20`, color: inv.branchColor }}>{inv.branch}</span>
                          <span>{inv.items} items</span>
                        </div>
                        <span className="text-white font-semibold tabular-nums">LKR {inv.amount.toLocaleString()}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 2 && (
                <>
                  <div className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-5 text-center">
                    <Star size={32} className="text-yellow-400 mx-auto mb-2" />
                    <p className="text-yellow-400 text-3xl font-bold tabular-nums">{customer.loyaltyPoints.toLocaleString()}</p>
                    <p className="text-pos-muted text-xs mt-1">Available Points</p>
                    <button onClick={() => toast.info("Redeem points feature")} className="mt-3 px-4 py-2 rounded-lg bg-yellow-500/10 text-yellow-400 text-xs border border-yellow-500/20 hover:bg-yellow-500/20 transition-colors">
                      Redeem Points
                    </button>
                  </div>
                  <div className="space-y-1">
                    {loyalty.map((entry, i) => (
                      <div key={entry.id} className={`flex items-center justify-between rounded-lg p-3 ${i % 2 === 0 ? "bg-pos-card" : "bg-[hsl(220_40%_6%)]"}`}>
                        <div>
                          <p className="text-gray-300 text-xs">{entry.action}</p>
                          <p className="text-pos-muted text-[10px]">{entry.date}</p>
                        </div>
                        <div className="text-right">
                          <p className={`text-xs font-semibold tabular-nums ${entry.points > 0 ? "text-green-400" : "text-orange-400"}`}>
                            {entry.points > 0 ? "+" : ""}{entry.points}
                          </p>
                          <p className="text-pos-muted text-[10px] tabular-nums">Bal: {entry.balance}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {activeTab === 3 && (
                <>
                  <div className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-4">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-white text-sm font-semibold">Credit Account</h4>
                      <Switch checked={customer.creditEnabled} className="data-[state=checked]:bg-green-500" />
                    </div>
                    {customer.creditEnabled && (
                      <>
                        <div className="mb-3">
                          <label className="text-pos-muted text-xs mb-1 block">Credit Limit (LKR)</label>
                          <input type="number" defaultValue={customer.creditLimit} className="w-full bg-[hsl(220_40%_6%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-pos-accent tabular-nums" />
                        </div>
                        <button onClick={() => toast.info("Record payment feature")} className="w-full py-2 rounded-lg bg-pos-accent/10 text-pos-accent text-xs border border-pos-accent/20 hover:bg-pos-accent/20 transition-colors">
                          <Banknote size={14} className="inline mr-1" /> Record Payment
                        </button>
                      </>
                    )}
                  </div>
                  {customer.creditEnabled && (
                    <div className="space-y-1">
                      {creditTxns.map((txn, i) => (
                        <div key={txn.id} className={`flex items-center justify-between rounded-lg p-3 ${i % 2 === 0 ? "bg-pos-card" : "bg-[hsl(220_40%_6%)]"}`}>
                          <div>
                            <p className="text-gray-300 text-xs">{txn.type === "credit_used" ? "Credit Used" : "Payment Received"}</p>
                            <p className="text-pos-muted text-[10px]">{txn.date} · {txn.invoice}</p>
                          </div>
                          <p className={`text-xs font-semibold tabular-nums ${txn.type === "payment_made" ? "text-green-400" : "text-orange-400"}`}>
                            {txn.type === "payment_made" ? "+" : "-"}LKR {txn.amount.toLocaleString()}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CustomerDetailPanel;
