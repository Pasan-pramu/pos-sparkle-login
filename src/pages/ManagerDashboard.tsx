import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  DollarSign, FileText, Users, AlertTriangle, Check, X as XIcon,
  Clock, CreditCard, Smartphone, Banknote, ArrowUpRight, ArrowDownRight,
  PackageOpen, TrendingUp
} from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import ManagerSidebar from "@/components/manager/ManagerSidebar";
import ManagerTopBar from "@/components/manager/ManagerTopBar";
import MobileBottomNav from "@/components/dashboard/MobileBottomNav";
import {
  branchInfo, managerCashiers, discountApprovals, branchStockAlerts,
  managerInvoices, hourlySalesData
} from "@/data/managerDashboardData";

const paymentIcons: Record<string, React.ReactNode> = {
  cash: <Banknote size={13} className="text-green-400" />,
  card: <CreditCard size={13} className="text-blue-400" />,
  mobile: <Smartphone size={13} className="text-purple-400" />,
  split: <TrendingUp size={13} className="text-orange-400" />,
};

const invoiceStatus: Record<string, string> = {
  Completed: "bg-green-500/15 text-green-400",
  Refunded: "bg-red-500/15 text-red-400",
  Pending: "bg-orange-500/15 text-orange-400",
};

const ManagerDashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());
  const [approvals, setApprovals] = useState(discountApprovals);

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const totalRevenue = managerInvoices.filter(i => i.status === "Completed").reduce((s, i) => s + i.amount, 0);
  const isAfter6PM = currentTime.getHours() >= 18;
  const cashTotal = managerInvoices.filter(i => i.paymentMethod === "cash" && i.status === "Completed").reduce((s, i) => s + i.amount, 0);
  const cardTotal = managerInvoices.filter(i => i.paymentMethod === "card" && i.status === "Completed").reduce((s, i) => s + i.amount, 0);

  const greeting = currentTime.getHours() < 12 ? "Good morning" : currentTime.getHours() < 17 ? "Good afternoon" : "Good evening";

  const kpiCards = [
    { label: "Branch Revenue Today", value: `LKR ${totalRevenue.toLocaleString()}`, icon: DollarSign, color: "text-blue-400", bg: "bg-blue-500/10", trend: "+12%", up: true },
    { label: "Invoices Today", value: managerInvoices.length.toString(), icon: FileText, color: "text-blue-400", bg: "bg-blue-500/10" },
    { label: "Cashiers On Duty", value: managerCashiers.filter(c => c.active).length.toString(), icon: Users, color: "text-green-400", bg: "bg-green-500/10", pulse: true },
    { label: "Stock Alerts", value: branchStockAlerts.length.toString(), icon: AlertTriangle, color: "text-red-400", bg: "bg-red-500/10", pulse: true },
  ];

  return (
    <div className="flex min-h-screen bg-[hsl(220_40%_6%)]">
      <div className="hidden md:block">
        <ManagerSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      </div>
      {mobileSidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setMobileSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 z-50 md:hidden">
            <ManagerSidebar collapsed={false} onToggle={() => setMobileSidebarOpen(false)} />
          </div>
        </>
      )}

      <div className="flex-1 flex flex-col min-h-screen pb-16 md:pb-0">
        <ManagerTopBar onToggleSidebar={() => setMobileSidebarOpen(true)} />

        <main className="flex-1 p-4 lg:p-6 space-y-6 overflow-auto">
          {/* Header Greeting */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 className="text-white text-xl lg:text-2xl font-bold">
                {greeting}, {branchInfo.managerName} 👋
              </h1>
              <div className="flex items-center gap-3 mt-1">
                <span className="bg-blue-500/15 text-blue-400 px-2.5 py-0.5 rounded-full text-xs font-medium flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-blue-500" />
                  {branchInfo.name} — {branchInfo.location}
                </span>
                <span className="text-gray-500 text-xs">
                  {currentTime.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
                </span>
                <span className="text-gray-400 text-xs tabular-nums font-mono">
                  {currentTime.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-green-500/10 border border-green-500/30 rounded-lg px-3 py-1.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
              </span>
              <span className="text-green-400 text-xs font-medium">Shift Active</span>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {kpiCards.map((card, i) => (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-4"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg ${card.bg} flex items-center justify-center`}>
                    <card.icon size={20} className={card.color} />
                  </div>
                  {card.pulse && (
                    <span className="relative flex h-3 w-3">
                      <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${card.color === "text-green-400" ? "bg-green-400" : "bg-red-400"}`} />
                      <span className={`relative inline-flex rounded-full h-3 w-3 ${card.color === "text-green-400" ? "bg-green-500" : "bg-red-500"}`} />
                    </span>
                  )}
                  {card.trend && (
                    <span className="flex items-center gap-0.5 text-xs font-medium text-green-400">
                      <ArrowUpRight size={12} /> {card.trend}
                    </span>
                  )}
                </div>
                <p className="text-pos-muted text-xs">{card.label}</p>
                <p className="text-white text-xl font-bold tabular-nums mt-1">{card.value}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Live Cashier Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-5"
            >
              <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                <Users size={16} className="text-blue-400" />
                Active Cashiers — Right Now
              </h3>
              <div className="space-y-3">
                {managerCashiers.map(c => (
                  <div key={c.id} className="flex items-center gap-3 bg-[hsl(220_40%_10%)] rounded-lg p-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-xs font-semibold shrink-0">
                      {c.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-white text-sm font-medium">{c.name}</span>
                        {c.active && (
                          <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-3 mt-0.5 text-[11px]">
                        <span className="text-gray-400">
                          {c.currentInvoice ? `📋 ${c.currentInvoice}` : "No active invoice"}
                        </span>
                        <span className="text-gray-500">{c.lastActivity}</span>
                      </div>
                    </div>
                    <div className="text-right hidden sm:block">
                      <p className="text-white text-sm font-semibold tabular-nums">LKR {c.salesToday.toLocaleString()}</p>
                      <p className="text-gray-500 text-[10px]">{c.invoicesToday} invoices</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Discount Approval Queue */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] border-l-4 border-l-orange-500 p-5"
            >
              <h3 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
                <Clock size={16} className="text-orange-400" />
                Pending Discount Approvals
                {approvals.length > 0 && (
                  <span className="bg-orange-500/20 text-orange-400 text-[10px] font-bold px-2 py-0.5 rounded-full">{approvals.length}</span>
                )}
              </h3>
              {approvals.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-gray-500">
                  <Check size={32} className="text-green-500 mb-2" />
                  <p className="text-sm">No pending approvals</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {approvals.map(d => (
                    <div key={d.id} className="bg-[hsl(220_40%_10%)] rounded-lg p-3">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="text-white text-sm font-medium">{d.cashierName}</p>
                          <p className="text-gray-500 text-[11px]">Customer: {d.customerName}</p>
                        </div>
                        <span className="text-orange-400 text-[10px] flex items-center gap-1">
                          <Clock size={10} /> {d.waitingMinutes}m ago
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-xs mb-3">
                        <span className="text-gray-400">Order: <span className="text-white font-medium">LKR {d.orderTotal.toLocaleString()}</span></span>
                        <span className="text-orange-400 font-semibold">-{d.discountPercent}% (LKR {d.discountAmount.toLocaleString()})</span>
                      </div>
                      <p className="text-gray-500 text-[11px] mb-3 italic">"{d.reason}"</p>
                      <div className="flex gap-2">
                        <button
                          onClick={() => setApprovals(approvals.filter(a => a.id !== d.id))}
                          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-green-600/20 text-green-400 text-xs font-medium hover:bg-green-600/30 transition-colors"
                        >
                          <Check size={14} /> Approve
                        </button>
                        <button
                          onClick={() => setApprovals(approvals.filter(a => a.id !== d.id))}
                          className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-red-600/20 text-red-400 text-xs font-medium hover:bg-red-600/30 transition-colors"
                        >
                          <XIcon size={14} /> Reject
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>

          {/* Stock Alerts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold text-sm flex items-center gap-2">
                <AlertTriangle size={16} className="text-red-400" />
                My Branch Stock Alerts
                <span className="bg-red-500/15 text-red-400 text-[10px] font-bold px-2 py-0.5 rounded-full">{branchStockAlerts.length}</span>
              </h3>
              <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors font-medium">
                Request All ↗
              </button>
            </div>
            <div className="overflow-x-auto rounded-xl border border-[hsl(216_44%_24%)]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[hsl(216_44%_18%)] text-gray-400 text-xs">
                    <th className="text-left px-4 py-2.5">Product</th>
                    <th className="text-center px-3 py-2.5">Current</th>
                    <th className="text-center px-3 py-2.5 hidden sm:table-cell">Reorder Level</th>
                    <th className="text-center px-3 py-2.5 hidden sm:table-cell">Shortage</th>
                    <th className="text-right px-4 py-2.5">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {branchStockAlerts.map((alert, idx) => (
                    <tr key={alert.id} className={`${idx % 2 === 0 ? "bg-pos-card" : "bg-[hsl(220_40%_6%)]"} hover:bg-[hsl(219_38%_16%)] transition-colors`}>
                      <td className="px-4 py-2.5 text-white text-xs font-medium">{alert.productName}</td>
                      <td className="px-3 py-2.5 text-center">
                        <span className={`font-bold text-xs tabular-nums ${alert.currentQty === 0 ? "text-red-400" : alert.currentQty <= 3 ? "text-orange-400" : "text-yellow-400"}`}>
                          {alert.currentQty}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-center text-gray-400 text-xs tabular-nums hidden sm:table-cell">{alert.reorderLevel}</td>
                      <td className="px-3 py-2.5 text-center hidden sm:table-cell">
                        <span className="bg-red-500/15 text-red-400 px-2 py-0.5 rounded-full text-[10px] font-semibold">-{alert.shortage}</span>
                      </td>
                      <td className="px-4 py-2.5 text-right">
                        <button className="text-[10px] text-blue-400 hover:text-blue-300 font-medium transition-colors">
                          Request Restock →
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Sales Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-5"
          >
            <h3 className="text-white font-semibold text-sm mb-4">Today's Sales — Hourly</h3>
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={hourlySalesData}>
                  <defs>
                    <linearGradient id="mgrBlue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(216, 44%, 20%)" />
                  <XAxis dataKey="hour" stroke="#64748b" tick={{ fontSize: 10 }} />
                  <YAxis stroke="#64748b" tick={{ fontSize: 10 }} tickFormatter={v => `${(v / 1000).toFixed(0)}K`} />
                  <Tooltip
                    contentStyle={{ background: "hsl(219, 38%, 18%)", border: "1px solid hsl(216, 44%, 24%)", borderRadius: "8px", color: "#fff", fontSize: "12px" }}
                    formatter={(value: number) => [`LKR ${value.toLocaleString()}`, "Sales"]}
                  />
                  <Area type="monotone" dataKey="sales" stroke="hsl(217, 91%, 60%)" fill="url(#mgrBlue)" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Recent Invoices */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-5"
          >
            <h3 className="text-white font-semibold text-sm mb-4">Recent Invoices</h3>
            <div className="overflow-x-auto rounded-xl border border-[hsl(216_44%_24%)]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[hsl(216_44%_18%)] text-gray-400 text-xs">
                    <th className="text-left px-4 py-2.5">Invoice #</th>
                    <th className="text-left px-3 py-2.5 hidden sm:table-cell">Cashier</th>
                    <th className="text-left px-3 py-2.5 hidden md:table-cell">Customer</th>
                    <th className="text-right px-3 py-2.5">Amount</th>
                    <th className="text-center px-3 py-2.5 hidden sm:table-cell">Pay</th>
                    <th className="text-center px-3 py-2.5">Status</th>
                    <th className="text-right px-4 py-2.5 hidden md:table-cell">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {managerInvoices.map((inv, idx) => (
                    <tr key={inv.id} className={`${idx % 2 === 0 ? "bg-pos-card" : "bg-[hsl(220_40%_6%)]"} hover:bg-[hsl(219_38%_16%)] transition-colors`}>
                      <td className="px-4 py-2.5 text-white text-xs font-medium">{inv.invoiceNo}</td>
                      <td className="px-3 py-2.5 text-gray-400 text-xs hidden sm:table-cell">{inv.cashier}</td>
                      <td className="px-3 py-2.5 text-gray-400 text-xs hidden md:table-cell">{inv.customer}</td>
                      <td className="px-3 py-2.5 text-right text-white text-xs font-semibold tabular-nums">LKR {inv.amount.toLocaleString()}</td>
                      <td className="px-3 py-2.5 text-center hidden sm:table-cell">{paymentIcons[inv.paymentMethod]}</td>
                      <td className="px-3 py-2.5 text-center">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${invoiceStatus[inv.status]}`}>
                          {inv.status}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-right text-gray-500 text-xs hidden md:table-cell">{inv.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* End of Day Section */}
          {isAfter6PM && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] border-l-4 border-l-blue-500 p-5"
            >
              <h3 className="text-white font-semibold text-sm mb-4">🌙 Ready to close the day?</h3>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
                <div className="bg-[hsl(220_40%_10%)] rounded-lg p-3 text-center">
                  <p className="text-gray-500 text-[10px] uppercase">Total Sales</p>
                  <p className="text-white font-bold tabular-nums">LKR {totalRevenue.toLocaleString()}</p>
                </div>
                <div className="bg-[hsl(220_40%_10%)] rounded-lg p-3 text-center">
                  <p className="text-gray-500 text-[10px] uppercase">Invoices</p>
                  <p className="text-white font-bold tabular-nums">{managerInvoices.length}</p>
                </div>
                <div className="bg-[hsl(220_40%_10%)] rounded-lg p-3 text-center">
                  <p className="text-gray-500 text-[10px] uppercase">Cash</p>
                  <p className="text-green-400 font-bold tabular-nums">LKR {cashTotal.toLocaleString()}</p>
                </div>
                <div className="bg-[hsl(220_40%_10%)] rounded-lg p-3 text-center">
                  <p className="text-gray-500 text-[10px] uppercase">Card</p>
                  <p className="text-blue-400 font-bold tabular-nums">LKR {cardTotal.toLocaleString()}</p>
                </div>
              </div>
              <button className="w-full py-2.5 rounded-lg bg-gradient-to-r from-blue-500 to-blue-700 text-white text-sm font-medium hover:opacity-90 transition-opacity">
                Generate EOD Report
              </button>
            </motion.div>
          )}
        </main>
      </div>

      <MobileBottomNav />
    </div>
  );
};

export default ManagerDashboard;
