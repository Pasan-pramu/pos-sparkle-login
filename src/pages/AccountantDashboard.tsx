import { useState, useRef } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import {
  TrendingUp, TrendingDown, DollarSign, CreditCard, Banknote, AlertTriangle,
  FileSpreadsheet, Download, FileText, ExternalLink, Calendar
} from "lucide-react";
import AccountantSidebar from "@/components/accountant/AccountantSidebar";
import AccountantTopBar from "@/components/accountant/AccountantTopBar";
import MobileBottomNav from "@/components/dashboard/MobileBottomNav";
import {
  BRANCH_REVENUE_CHART, PAYMENT_METHOD_CHART, DAILY_REVENUE,
  PAYROLL_DATA, EXPENSES, AUDIT_LOG,
} from "@/data/accountantData";

type DateRange = "Today" | "This Week" | "This Month" | "Custom";

const AccountantDashboard = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [dateRange, setDateRange] = useState<DateRange>("This Month");
  const [selectedBranches, setSelectedBranches] = useState<string[]>(["Colombo", "Kandy", "Galle"]);

  const sectionRefs = {
    revenue: useRef<HTMLDivElement>(null),
    expenses: useRef<HTMLDivElement>(null),
    payroll: useRef<HTMLDivElement>(null),
    vat: useRef<HTMLDivElement>(null),
    audit: useRef<HTMLDivElement>(null),
  };

  const handleNavigateSection = (section: string) => {
    const ref = sectionRefs[section as keyof typeof sectionRefs];
    ref?.current?.scrollIntoView({ behavior: "smooth" });
  };

  const toggleBranch = (b: string) => {
    setSelectedBranches((prev) =>
      prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]
    );
  };

  // Computed KPIs
  const grossRevenue = 2771000;
  const totalExpenses = 726300;
  const netProfit = grossRevenue - totalExpenses;
  const profitMargin = ((netProfit / grossRevenue) * 100).toFixed(1);
  const cashCollected = 1120000;
  const cardTransactions = 845000;
  const cardCount = 142;
  const pendingCredit = 87500;
  const vatCollected = 498780;

  const branchColors: Record<string, string> = { Colombo: "#EF4444", Kandy: "#3B82F6", Galle: "#22C55E" };

  const payrollTotal = PAYROLL_DATA.reduce((s, e) => s + e.total, 0);
  const payrollPaid = PAYROLL_DATA.filter((e) => e.status === "Paid").reduce((s, e) => s + e.total, 0);
  const payrollPending = payrollTotal - payrollPaid;

  const filteredRevenue = DAILY_REVENUE.filter((r) => selectedBranches.includes(r.branch));
  const revTotals = filteredRevenue.reduce(
    (acc, r) => ({
      gross: acc.gross + r.grossSales,
      disc: acc.disc + r.discounts,
      net: acc.net + r.netSales,
      cash: acc.cash + r.cash,
      card: acc.card + r.card,
      mobile: acc.mobile + r.mobile,
      bank: acc.bank + r.bank,
      inv: acc.inv + r.invoiceCount,
    }),
    { gross: 0, disc: 0, net: 0, cash: 0, card: 0, mobile: 0, bank: 0, inv: 0 }
  );

  const totalBranchRevenue = BRANCH_REVENUE_CHART.reduce((s, b) => s + b.value, 0);

  return (
    <div className="flex min-h-screen bg-[hsl(220_40%_4%)]">
      {/* Sidebar */}
      <div className="hidden md:block">
        <AccountantSidebar
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
          onNavigateSection={handleNavigateSection}
        />
      </div>
      {mobileSidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setMobileSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 z-50 md:hidden">
            <AccountantSidebar
              collapsed={false}
              onToggle={() => setMobileSidebarOpen(false)}
              onNavigateSection={handleNavigateSection}
            />
          </div>
        </>
      )}

      <div className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0">
        <AccountantTopBar onToggleSidebar={() => setMobileSidebarOpen(true)} />

        <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6">
          {/* Header */}
          <div>
            <h1 className="text-white text-2xl font-bold">Financial Overview</h1>
            <p className="text-[hsl(215_20%_65%)] text-sm mt-1">Read-only access — All branches combined</p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex bg-[hsl(219_38%_18%)] rounded-lg p-1 border border-[hsl(216_44%_24%)]">
              {(["Today", "This Week", "This Month", "Custom"] as DateRange[]).map((r) => (
                <button
                  key={r}
                  onClick={() => setDateRange(r)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                    dateRange === r
                      ? "bg-[hsl(280_67%_55%)] text-white"
                      : "text-[hsl(215_20%_65%)] hover:text-white"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <div className="flex gap-1.5">
              {Object.entries(branchColors).map(([name, color]) => (
                <button
                  key={name}
                  onClick={() => toggleBranch(name)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                    selectedBranches.includes(name)
                      ? "border-transparent text-white"
                      : "border-[hsl(216_44%_24%)] text-gray-500 opacity-50"
                  }`}
                  style={{
                    backgroundColor: selectedBranches.includes(name) ? `${color}20` : "transparent",
                    color: selectedBranches.includes(name) ? color : undefined,
                  }}
                >
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                  {name}
                </button>
              ))}
            </div>
          </div>

          {/* KPI Cards Row 1 */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <KPICard label="Gross Revenue" value={`LKR ${grossRevenue.toLocaleString()}`} icon={<DollarSign size={18} />} trend="+8.2%" trendUp />
            <KPICard label="Total Expenses" value={`LKR ${totalExpenses.toLocaleString()}`} icon={<TrendingDown size={18} />} tint="red" trend="+3.1%" />
            <KPICard label="Net Profit" value={`LKR ${netProfit.toLocaleString()}`} icon={<TrendingUp size={18} />} tint="green" trend="+12.4%" trendUp glow />
            <KPICard label="Profit Margin" value={`${profitMargin}%`} icon={<FileSpreadsheet size={18} />} />
          </div>

          {/* KPI Cards Row 2 */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <KPICard label="Cash Collected" value={`LKR ${cashCollected.toLocaleString()}`} icon={<Banknote size={18} />} />
            <KPICard label="Card Transactions" value={`LKR ${cardTransactions.toLocaleString()}`} icon={<CreditCard size={18} />} sub={`${cardCount} transactions`} />
            <KPICard label="Pending Credit" value={`LKR ${pendingCredit.toLocaleString()}`} icon={<AlertTriangle size={18} />} tint="orange" />
            <KPICard label="VAT Collected" value={`LKR ${vatCollected.toLocaleString()}`} icon={<FileSpreadsheet size={18} />} tint="purple" />
          </div>

          {/* Revenue Breakdown Charts */}
          <div ref={sectionRefs.revenue} className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* By Branch */}
            <div className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] p-5">
              <h3 className="text-white font-semibold text-sm mb-4">Revenue by Branch</h3>
              <div className="flex items-center gap-6">
                <div className="w-40 h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={BRANCH_REVENUE_CHART} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" stroke="none">
                        {BRANCH_REVENUE_CHART.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ background: "hsl(219,38%,14%)", border: "1px solid hsl(216,44%,24%)", borderRadius: 8, color: "#fff", fontSize: 12 }}
                        formatter={(value: number) => `LKR ${value.toLocaleString()}`}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex-1 space-y-3">
                  {BRANCH_REVENUE_CHART.map((b) => (
                    <div key={b.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: b.color }} />
                        <span className="text-white text-sm">{b.name}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-white text-sm tabular-nums">{((b.value / totalBranchRevenue) * 100).toFixed(0)}%</span>
                        <p className="text-[hsl(215_20%_65%)] text-xs tabular-nums">LKR {b.value.toLocaleString()}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* By Payment Method */}
            <div className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] p-5">
              <h3 className="text-white font-semibold text-sm mb-4">Revenue by Payment Method</h3>
              <div className="flex items-center gap-6">
                <div className="w-40 h-40">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={PAYMENT_METHOD_CHART} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" stroke="none">
                        {PAYMENT_METHOD_CHART.map((entry, i) => (
                          <Cell key={i} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{ background: "hsl(219,38%,14%)", border: "1px solid hsl(216,44%,24%)", borderRadius: 8, color: "#fff", fontSize: 12 }}
                        formatter={(value: number) => `LKR ${value.toLocaleString()}`}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex-1 space-y-2.5">
                  {PAYMENT_METHOD_CHART.map((p) => (
                    <div key={p.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: p.color }} />
                        <span className="text-white text-sm">{p.name}</span>
                      </div>
                      <span className="text-[hsl(215_20%_65%)] text-xs tabular-nums">LKR {p.value.toLocaleString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Daily Revenue Table */}
          <div className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-[hsl(216_44%_24%)]">
              <h3 className="text-white font-semibold text-sm">Daily Revenue Details</h3>
              <div className="flex gap-2">
                {["CSV", "Excel", "PDF"].map((fmt) => (
                  <button key={fmt} className="px-2.5 py-1 rounded-md bg-[hsl(220_40%_11%)] text-[hsl(215_20%_65%)] text-xs font-medium hover:text-white border border-[hsl(216_44%_24%)] transition-colors">
                    {fmt}
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[hsl(216_50%_23%)] text-[hsl(215_20%_65%)] text-xs uppercase tracking-wider">
                    <th className="text-left px-4 py-2.5">Date</th>
                    <th className="text-left px-4 py-2.5">Branch</th>
                    <th className="text-right px-4 py-2.5">Gross</th>
                    <th className="text-right px-4 py-2.5 hidden lg:table-cell">Disc.</th>
                    <th className="text-right px-4 py-2.5">Net Sales</th>
                    <th className="text-right px-4 py-2.5 hidden xl:table-cell">Cash</th>
                    <th className="text-right px-4 py-2.5 hidden xl:table-cell">Card</th>
                    <th className="text-right px-4 py-2.5 hidden xl:table-cell">Mobile</th>
                    <th className="text-right px-4 py-2.5 hidden xl:table-cell">Bank</th>
                    <th className="text-right px-4 py-2.5 hidden sm:table-cell">Invoices</th>
                    <th className="text-right px-4 py-2.5 hidden sm:table-cell">Avg</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRevenue.map((r, i) => (
                    <tr key={r.date + r.branch} className={i % 2 === 0 ? "bg-[hsl(219_38%_15%)]" : "bg-[hsl(220_40%_11%)]"}>
                      <td className="px-4 py-2.5 text-white tabular-nums">{r.date}</td>
                      <td className="px-4 py-2.5">
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium" style={{ backgroundColor: `${r.branchColor}20`, color: r.branchColor }}>
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: r.branchColor }} />
                          {r.branch}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-white text-right tabular-nums">{r.grossSales.toLocaleString()}</td>
                      <td className="px-4 py-2.5 text-red-400 text-right tabular-nums hidden lg:table-cell">-{r.discounts.toLocaleString()}</td>
                      <td className="px-4 py-2.5 text-white text-right tabular-nums font-medium">{r.netSales.toLocaleString()}</td>
                      <td className="px-4 py-2.5 text-[hsl(215_20%_65%)] text-right tabular-nums hidden xl:table-cell">{r.cash.toLocaleString()}</td>
                      <td className="px-4 py-2.5 text-[hsl(215_20%_65%)] text-right tabular-nums hidden xl:table-cell">{r.card.toLocaleString()}</td>
                      <td className="px-4 py-2.5 text-[hsl(215_20%_65%)] text-right tabular-nums hidden xl:table-cell">{r.mobile.toLocaleString()}</td>
                      <td className="px-4 py-2.5 text-[hsl(215_20%_65%)] text-right tabular-nums hidden xl:table-cell">{r.bank.toLocaleString()}</td>
                      <td className="px-4 py-2.5 text-white text-right tabular-nums hidden sm:table-cell">{r.invoiceCount}</td>
                      <td className="px-4 py-2.5 text-[hsl(215_20%_65%)] text-right tabular-nums hidden sm:table-cell">{r.avgOrder.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="bg-[hsl(216_50%_18%)] border-t border-[hsl(216_44%_24%)]">
                    <td className="px-4 py-3 text-white font-bold" colSpan={2}>TOTALS</td>
                    <td className="px-4 py-3 text-white text-right font-bold tabular-nums">{revTotals.gross.toLocaleString()}</td>
                    <td className="px-4 py-3 text-red-400 text-right font-bold tabular-nums hidden lg:table-cell">-{revTotals.disc.toLocaleString()}</td>
                    <td className="px-4 py-3 text-white text-right font-bold tabular-nums">{revTotals.net.toLocaleString()}</td>
                    <td className="px-4 py-3 text-[hsl(215_20%_65%)] text-right tabular-nums hidden xl:table-cell">{revTotals.cash.toLocaleString()}</td>
                    <td className="px-4 py-3 text-[hsl(215_20%_65%)] text-right tabular-nums hidden xl:table-cell">{revTotals.card.toLocaleString()}</td>
                    <td className="px-4 py-3 text-[hsl(215_20%_65%)] text-right tabular-nums hidden xl:table-cell">{revTotals.mobile.toLocaleString()}</td>
                    <td className="px-4 py-3 text-[hsl(215_20%_65%)] text-right tabular-nums hidden xl:table-cell">{revTotals.bank.toLocaleString()}</td>
                    <td className="px-4 py-3 text-white text-right font-bold tabular-nums hidden sm:table-cell">{revTotals.inv}</td>
                    <td className="px-4 py-3 hidden sm:table-cell" />
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Payroll Section */}
          <div ref={sectionRefs.payroll} className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-[hsl(216_44%_24%)]">
              <h3 className="text-white font-semibold text-sm">Monthly Payroll — March 2024</h3>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[hsl(220_40%_11%)] text-[hsl(215_20%_65%)] text-xs font-medium hover:text-white border border-[hsl(216_44%_24%)] transition-colors">
                <Download size={14} /> Payroll Report
              </button>
            </div>

            {/* Payroll summary */}
            <div className="grid grid-cols-3 gap-px bg-[hsl(216_44%_24%)]">
              {[
                { label: "Total Payroll", value: payrollTotal, color: "text-white" },
                { label: "Paid", value: payrollPaid, color: "text-[hsl(142_71%_45%)]" },
                { label: "Pending", value: payrollPending, color: "text-[hsl(38_92%_50%)]" },
              ].map((s) => (
                <div key={s.label} className="bg-[hsl(219_38%_18%)] p-4 text-center">
                  <p className="text-[hsl(215_20%_65%)] text-xs mb-1">{s.label}</p>
                  <p className={`font-bold tabular-nums ${s.color}`}>LKR {s.value.toLocaleString()}</p>
                </div>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[hsl(216_50%_23%)] text-[hsl(215_20%_65%)] text-xs uppercase tracking-wider">
                    <th className="text-left px-4 py-2.5">Name</th>
                    <th className="text-left px-4 py-2.5 hidden sm:table-cell">Role</th>
                    <th className="text-left px-4 py-2.5 hidden sm:table-cell">Branch</th>
                    <th className="text-right px-4 py-2.5 hidden lg:table-cell">Base</th>
                    <th className="text-right px-4 py-2.5 hidden lg:table-cell">Commission</th>
                    <th className="text-right px-4 py-2.5">Total</th>
                    <th className="text-center px-4 py-2.5">Status</th>
                    <th className="text-center px-4 py-2.5 hidden sm:table-cell">Slip</th>
                  </tr>
                </thead>
                <tbody>
                  {PAYROLL_DATA.map((e, i) => (
                    <tr key={e.id} className={i % 2 === 0 ? "bg-[hsl(219_38%_15%)]" : "bg-[hsl(220_40%_11%)]"}>
                      <td className="px-4 py-2.5 text-white font-medium">{e.name}</td>
                      <td className="px-4 py-2.5 text-[hsl(215_20%_65%)] hidden sm:table-cell">{e.role}</td>
                      <td className="px-4 py-2.5 hidden sm:table-cell">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs" style={{ backgroundColor: `${e.branchColor}20`, color: e.branchColor }}>
                          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: e.branchColor }} />
                          {e.branch}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-[hsl(215_20%_65%)] text-right tabular-nums hidden lg:table-cell">{e.baseSalary.toLocaleString()}</td>
                      <td className="px-4 py-2.5 text-[hsl(142_71%_45%)] text-right tabular-nums hidden lg:table-cell">+{e.commission.toLocaleString()}</td>
                      <td className="px-4 py-2.5 text-white text-right tabular-nums font-medium">{e.total.toLocaleString()}</td>
                      <td className="px-4 py-2.5 text-center">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          e.status === "Paid" ? "bg-[hsl(142_71%_45%)]/15 text-[hsl(142_71%_45%)]" : "bg-[hsl(38_92%_50%)]/15 text-[hsl(38_92%_50%)]"
                        }`}>
                          {e.status}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-center hidden sm:table-cell">
                        <button className="text-[hsl(215_20%_65%)] hover:text-white transition-colors">
                          <Download size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* VAT Report */}
          <div ref={sectionRefs.vat} className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] border-l-4 border-l-[hsl(280_67%_55%)] p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold text-sm">VAT / Tax Report — March 2024</h3>
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[hsl(280_67%_55%)] text-white text-xs font-medium hover:bg-[hsl(280_67%_60%)] transition-colors">
                <FileSpreadsheet size={14} /> Export VAT Report
              </button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {[
                { label: "Period", value: "Mar 2024" },
                { label: "Total Sales", value: `LKR ${grossRevenue.toLocaleString()}` },
                { label: "VAT-Applicable", value: "LKR 2,493,300" },
                { label: "VAT Rate", value: "18%" },
                { label: "VAT Collected", value: `LKR ${vatCollected.toLocaleString()}` },
                { label: "VAT Payable", value: "LKR 448,794" },
              ].map((item) => (
                <div key={item.label}>
                  <p className="text-[hsl(215_20%_65%)] text-xs mb-1">{item.label}</p>
                  <p className="text-white font-semibold text-sm tabular-nums">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Expense Tracking */}
          <div ref={sectionRefs.expenses} className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-[hsl(216_44%_24%)]">
              <h3 className="text-white font-semibold text-sm">Expense Tracking</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[hsl(216_50%_23%)] text-[hsl(215_20%_65%)] text-xs uppercase tracking-wider">
                    <th className="text-left px-4 py-2.5">Date</th>
                    <th className="text-left px-4 py-2.5">Category</th>
                    <th className="text-left px-4 py-2.5 hidden sm:table-cell">Description</th>
                    <th className="text-right px-4 py-2.5">Amount</th>
                    <th className="text-left px-4 py-2.5 hidden lg:table-cell">Branch</th>
                    <th className="text-left px-4 py-2.5 hidden lg:table-cell">Added By</th>
                    <th className="text-center px-4 py-2.5 hidden sm:table-cell">Receipt</th>
                  </tr>
                </thead>
                <tbody>
                  {EXPENSES.map((ex, i) => (
                    <tr key={ex.id} className={i % 2 === 0 ? "bg-[hsl(219_38%_15%)]" : "bg-[hsl(220_40%_11%)]"}>
                      <td className="px-4 py-2.5 text-white tabular-nums">{ex.date}</td>
                      <td className="px-4 py-2.5">
                        <span className="px-2 py-0.5 rounded-full bg-[hsl(220_40%_11%)] text-[hsl(215_20%_65%)] text-xs font-medium border border-[hsl(216_44%_24%)]">
                          {ex.category}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-[hsl(215_20%_65%)] hidden sm:table-cell">{ex.description}</td>
                      <td className="px-4 py-2.5 text-red-400 text-right tabular-nums font-medium">{ex.amount.toLocaleString()}</td>
                      <td className="px-4 py-2.5 hidden lg:table-cell">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs" style={{ backgroundColor: `${ex.branchColor}20`, color: ex.branchColor }}>
                          {ex.branch}
                        </span>
                      </td>
                      <td className="px-4 py-2.5 text-[hsl(215_20%_65%)] hidden lg:table-cell">{ex.addedBy}</td>
                      <td className="px-4 py-2.5 text-center hidden sm:table-cell">
                        {ex.hasReceipt ? (
                          <ExternalLink size={14} className="inline text-[hsl(210_55%_45%)]" />
                        ) : (
                          <span className="text-gray-600">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Audit Trail */}
          <div ref={sectionRefs.audit} className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] overflow-hidden">
            <div className="p-4 border-b border-[hsl(216_44%_24%)]">
              <h3 className="text-white font-semibold text-sm">Audit Trail</h3>
              <p className="text-[hsl(215_20%_65%)] text-xs mt-0.5">Read-only transaction log</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[hsl(216_50%_23%)] text-[hsl(215_20%_65%)] text-xs uppercase tracking-wider">
                    <th className="text-left px-4 py-2.5">Timestamp</th>
                    <th className="text-left px-4 py-2.5">Action</th>
                    <th className="text-left px-4 py-2.5 hidden sm:table-cell">User</th>
                    <th className="text-left px-4 py-2.5 hidden sm:table-cell">Branch</th>
                    <th className="text-left px-4 py-2.5">Details</th>
                  </tr>
                </thead>
                <tbody>
                  {AUDIT_LOG.map((entry, i) => {
                    const typeColors: Record<string, string> = {
                      transaction: "text-[hsl(210_55%_55%)]",
                      edit: "text-[hsl(38_92%_50%)]",
                      override: "text-red-400",
                      system: "text-[hsl(215_20%_65%)]",
                    };
                    return (
                      <tr key={entry.id} className={i % 2 === 0 ? "bg-[hsl(219_38%_15%)]" : "bg-[hsl(220_40%_11%)]"}>
                        <td className="px-4 py-2.5 text-[hsl(215_20%_65%)] tabular-nums whitespace-nowrap">{entry.timestamp}</td>
                        <td className={`px-4 py-2.5 font-medium whitespace-nowrap ${typeColors[entry.type]}`}>{entry.action}</td>
                        <td className="px-4 py-2.5 text-white hidden sm:table-cell">{entry.user}</td>
                        <td className="px-4 py-2.5 hidden sm:table-cell">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs" style={{ backgroundColor: `${entry.branchColor}20`, color: entry.branchColor }}>
                            {entry.branch}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-[hsl(215_20%_65%)] text-xs">{entry.details}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="h-8" />
        </main>
      </div>

      <MobileBottomNav />
    </div>
  );
};

// Reusable KPI Card
const KPICard = ({
  label, value, icon, tint, trend, trendUp, sub, glow,
}: {
  label: string; value: string; icon: React.ReactNode;
  tint?: "red" | "green" | "orange" | "purple"; trend?: string; trendUp?: boolean;
  sub?: string; glow?: boolean;
}) => {
  const tintStyles: Record<string, { bg: string; text: string; glow: string }> = {
    red: { bg: "bg-red-500/10", text: "text-red-400", glow: "" },
    green: { bg: "bg-[hsl(142_71%_45%)]/10", text: "text-[hsl(142_71%_45%)]", glow: glow ? "shadow-[0_0_20px_hsl(142_71%_45%/0.15)]" : "" },
    orange: { bg: "bg-[hsl(38_92%_50%)]/10", text: "text-[hsl(38_92%_50%)]", glow: "" },
    purple: { bg: "bg-[hsl(280_67%_55%)]/10", text: "text-[hsl(280_67%_55%)]", glow: "" },
  };
  const t = tint ? tintStyles[tint] : null;

  return (
    <div className={`bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] p-4 ${t?.glow || ""}`}>
      <div className="flex items-center justify-between mb-2">
        <span className={`${t?.text || "text-[hsl(215_20%_65%)]"} text-xs font-medium`}>{label}</span>
        <div className={`w-8 h-8 rounded-lg ${t?.bg || "bg-[hsl(220_40%_11%)]"} flex items-center justify-center ${t?.text || "text-[hsl(215_20%_65%)]"}`}>
          {icon}
        </div>
      </div>
      <p className={`font-bold text-lg tabular-nums ${t?.text || "text-white"}`}>{value}</p>
      {trend && (
        <div className="flex items-center gap-1 mt-1">
          {trendUp ? <TrendingUp size={12} className="text-[hsl(142_71%_45%)]" /> : <TrendingDown size={12} className="text-red-400" />}
          <span className={`text-xs tabular-nums ${trendUp ? "text-[hsl(142_71%_45%)]" : "text-red-400"}`}>{trend}</span>
        </div>
      )}
      {sub && <p className="text-[hsl(215_20%_65%)] text-xs mt-1">{sub}</p>}
    </div>
  );
};

export default AccountantDashboard;
