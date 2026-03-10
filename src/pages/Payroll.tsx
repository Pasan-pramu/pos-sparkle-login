import { useState } from "react";
import {
  ChevronLeft, ChevronRight, Download, Settings2, ChevronDown, ChevronUp,
  DollarSign, Users, TrendingUp, CheckCircle, Eye, Check, MoreHorizontal, Menu,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import MobileBottomNav from "@/components/dashboard/MobileBottomNav";
import SalarySlipModal from "@/components/payroll/SalarySlipModal";
import CommissionSettingsPanel from "@/components/payroll/CommissionSettingsPanel";
import { PAYROLL_EMPLOYEES, ADVANCES, type PayrollEmployee } from "@/data/payrollData";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const BRANCHES = [
  { name: "Colombo", color: "#EF4444" },
  { name: "Kandy", color: "#3B82F6" },
  { name: "Galle", color: "#22C55E" },
];

const ROLE_COLORS: Record<string, { bg: string; text: string }> = {
  Admin: { bg: "bg-purple-500/15", text: "text-purple-400" },
  Manager: { bg: "bg-[hsl(210_55%_45%)]/15", text: "text-[hsl(210_55%_55%)]" },
  Cashier: { bg: "bg-[hsl(142_71%_45%)]/15", text: "text-[hsl(142_71%_45%)]" },
  Accountant: { bg: "bg-[hsl(38_92%_50%)]/15", text: "text-[hsl(38_92%_50%)]" },
};

type Tab = "payroll" | "advances";

const Payroll = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [monthIdx, setMonthIdx] = useState(4); // May
  const [year] = useState(2025);
  const [selectedBranches, setSelectedBranches] = useState<string[]>(["Colombo", "Kandy", "Galle"]);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);
  const [slipEmployee, setSlipEmployee] = useState<PayrollEmployee | null>(null);
  const [commissionOpen, setCommissionOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("payroll");
  const [employees, setEmployees] = useState(PAYROLL_EMPLOYEES);

  const monthLabel = `${MONTHS[monthIdx]} ${year}`;
  const filtered = employees.filter((e) => selectedBranches.includes(e.branch));

  const totalPayroll = filtered.reduce((s, e) => s + e.netPay, 0);
  const totalBase = filtered.reduce((s, e) => s + e.baseSalary, 0);
  const totalCommission = filtered.reduce((s, e) => s + e.commission, 0);
  const paidCount = filtered.filter((e) => e.status === "Paid").length;

  const toggleBranch = (b: string) => {
    setSelectedBranches((prev) =>
      prev.includes(b) ? prev.filter((x) => x !== b) : [...prev, b]
    );
  };

  const markPaid = (id: string) => {
    setEmployees((prev) =>
      prev.map((e) => (e.id === id ? { ...e, status: "Paid" as const } : e))
    );
  };

  const statusPill = (status: string) => {
    const colors: Record<string, string> = {
      Paid: "bg-[hsl(142_71%_45%)]/15 text-[hsl(142_71%_45%)]",
      Pending: "bg-[hsl(38_92%_50%)]/15 text-[hsl(38_92%_50%)]",
      Processing: "bg-[hsl(210_55%_45%)]/15 text-[hsl(210_55%_55%)]",
    };
    return (
      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${colors[status] || ""}`}>
        {status}
      </span>
    );
  };

  const advStatusColor: Record<string, string> = {
    Active: "bg-[hsl(210_55%_45%)]/15 text-[hsl(210_55%_55%)]",
    Completed: "bg-[hsl(142_71%_45%)]/15 text-[hsl(142_71%_45%)]",
    Paused: "bg-[hsl(38_92%_50%)]/15 text-[hsl(38_92%_50%)]",
  };

  return (
    <div className="flex min-h-screen bg-[hsl(220_40%_4%)]">
      <div className="hidden md:block">
        <DashboardSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      </div>
      {mobileSidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setMobileSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 z-50 md:hidden">
            <DashboardSidebar collapsed={false} onToggle={() => setMobileSidebarOpen(false)} />
          </div>
        </>
      )}

      <div className="flex-1 flex flex-col min-w-0 pb-16 md:pb-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-[hsl(220_45%_8%)] border-b border-[hsl(216_44%_24%)] px-4 lg:px-6 h-14 flex items-center gap-3">
          <button onClick={() => setMobileSidebarOpen(true)} className="md:hidden text-gray-400 hover:text-white">
            <Menu size={22} />
          </button>
          <h1 className="text-white text-lg font-bold hidden sm:block">Payroll Management</h1>

          {/* Month nav */}
          <div className="flex items-center gap-1 ml-0 sm:ml-4">
            <button onClick={() => setMonthIdx((p) => Math.max(0, p - 1))} className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[hsl(219_38%_18%)] transition-colors">
              <ChevronLeft size={18} />
            </button>
            <span className="text-white text-sm font-medium w-32 text-center tabular-nums">{monthLabel}</span>
            <button onClick={() => setMonthIdx((p) => Math.min(11, p + 1))} className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[hsl(219_38%_18%)] transition-colors">
              <ChevronRight size={18} />
            </button>
          </div>

          {/* Branch pills */}
          <div className="hidden sm:flex gap-1.5 ml-0 sm:ml-4">
            {BRANCHES.map((b) => (
              <button
                key={b.name}
                onClick={() => toggleBranch(b.name)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${
                  selectedBranches.includes(b.name)
                    ? "border-transparent text-white"
                    : "border-[hsl(216_44%_24%)] text-gray-500 opacity-50"
                }`}
                style={{
                  backgroundColor: selectedBranches.includes(b.name) ? `${b.color}20` : "transparent",
                  color: selectedBranches.includes(b.name) ? b.color : undefined,
                }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: b.color }} />
                {b.name}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={() => setCommissionOpen(true)}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-[hsl(219_38%_18%)] transition-colors"
              title="Commission Settings"
            >
              <Settings2 size={18} />
            </button>
            <button className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[hsl(219_38%_18%)] text-[hsl(215_20%_65%)] text-xs font-medium hover:text-white border border-[hsl(216_44%_24%)] transition-colors">
              <Download size={14} /> Export
            </button>
            <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-[hsl(210_55%_45%)] to-[hsl(216_58%_35%)] text-white text-sm font-semibold hover:shadow-[0_0_16px_hsl(210_55%_45%/0.3)] transition-all">
              Run Payroll
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <SummaryCard icon={<DollarSign size={18} />} label="Total Payroll" value={`LKR ${totalPayroll.toLocaleString()}`} />
            <SummaryCard icon={<Users size={18} />} label="Base Salaries" value={`LKR ${totalBase.toLocaleString()}`} />
            <SummaryCard icon={<TrendingUp size={18} />} label="Commissions" value={`LKR ${totalCommission.toLocaleString()}`} tint="green" />
            <SummaryCard icon={<CheckCircle size={18} />} label="Paid" value={`${paidCount} / ${filtered.length} Paid`} />
          </div>

          {/* Tabs */}
          <div className="flex gap-1 bg-[hsl(219_38%_18%)] rounded-lg p-1 w-fit border border-[hsl(216_44%_24%)]">
            {(["payroll", "advances"] as Tab[]).map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all capitalize ${
                  tab === t ? "bg-[hsl(210_55%_45%)] text-white" : "text-[hsl(215_20%_65%)] hover:text-white"
                }`}
              >
                {t === "advances" ? "Advances / Loans" : "Payroll"}
              </button>
            ))}
          </div>

          {tab === "payroll" && (
            <div className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[hsl(216_50%_23%)] text-[hsl(215_20%_65%)] text-xs uppercase tracking-wider">
                      <th className="text-left px-4 py-2.5 w-8" />
                      <th className="text-left px-4 py-2.5">Employee</th>
                      <th className="text-left px-4 py-2.5 hidden sm:table-cell">Role</th>
                      <th className="text-left px-4 py-2.5 hidden sm:table-cell">Branch</th>
                      <th className="text-right px-4 py-2.5 hidden lg:table-cell">Base</th>
                      <th className="text-right px-4 py-2.5 hidden lg:table-cell">Attend.</th>
                      <th className="text-right px-4 py-2.5 hidden lg:table-cell">Att. Ded.</th>
                      <th className="text-right px-4 py-2.5 hidden xl:table-cell">Commission</th>
                      <th className="text-right px-4 py-2.5 hidden xl:table-cell">Bonus</th>
                      <th className="text-right px-4 py-2.5 hidden xl:table-cell">Deduct.</th>
                      <th className="text-right px-4 py-2.5 hidden lg:table-cell">Gross</th>
                      <th className="text-right px-4 py-2.5">Net Pay</th>
                      <th className="text-center px-4 py-2.5">Status</th>
                      <th className="text-center px-4 py-2.5">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((e, i) => {
                      const isExpanded = expandedRow === e.id;
                      const rc = ROLE_COLORS[e.role];
                      return (
                        <>
                          <tr key={e.id} className={`${i % 2 === 0 ? "bg-[hsl(219_38%_15%)]" : "bg-[hsl(220_40%_11%)]"} hover:bg-[hsl(216_44%_20%)] transition-colors`}>
                            <td className="px-4 py-2.5">
                              {e.commissionBreakdown.length > 0 && (
                                <button onClick={() => setExpandedRow(isExpanded ? null : e.id)} className="text-gray-500 hover:text-white">
                                  {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                </button>
                              )}
                            </td>
                            <td className="px-4 py-2.5">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: e.branchColor }}>
                                  {e.initials}
                                </div>
                                <span className="text-white font-medium whitespace-nowrap">{e.name}</span>
                              </div>
                            </td>
                            <td className="px-4 py-2.5 hidden sm:table-cell">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${rc?.bg} ${rc?.text}`}>{e.role}</span>
                            </td>
                            <td className="px-4 py-2.5 hidden sm:table-cell">
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs" style={{ backgroundColor: `${e.branchColor}20`, color: e.branchColor }}>
                                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: e.branchColor }} />
                                {e.branch}
                              </span>
                            </td>
                            <td className="px-4 py-2.5 text-white text-right tabular-nums hidden lg:table-cell">{e.baseSalary.toLocaleString()}</td>
                            <td className="px-4 py-2.5 text-[hsl(215_20%_65%)] text-right tabular-nums hidden lg:table-cell">{e.daysPresent}/{e.workingDays}</td>
                            <td className="px-4 py-2.5 text-right tabular-nums hidden lg:table-cell">
                              {e.attendanceDeduction > 0 ? (
                                <span className="text-red-400">-{e.attendanceDeduction.toLocaleString()}</span>
                              ) : (
                                <span className="text-gray-600">—</span>
                              )}
                            </td>
                            <td className="px-4 py-2.5 text-right tabular-nums hidden xl:table-cell">
                              {e.commission > 0 ? (
                                <span className="text-[hsl(142_71%_45%)]">+{e.commission.toLocaleString()}</span>
                              ) : (
                                <span className="text-gray-600">—</span>
                              )}
                            </td>
                            <td className="px-4 py-2.5 text-right tabular-nums hidden xl:table-cell">
                              {e.bonus > 0 ? <span className="text-[hsl(142_71%_45%)]">+{e.bonus.toLocaleString()}</span> : <span className="text-gray-600">—</span>}
                            </td>
                            <td className="px-4 py-2.5 text-right tabular-nums hidden xl:table-cell">
                              {e.deductions > 0 ? <span className="text-red-400">-{e.deductions.toLocaleString()}</span> : <span className="text-gray-600">—</span>}
                            </td>
                            <td className="px-4 py-2.5 text-white text-right tabular-nums font-medium hidden lg:table-cell">{e.grossPay.toLocaleString()}</td>
                            <td className="px-4 py-2.5 text-right tabular-nums">
                              <span className="text-[hsl(142_71%_45%)] font-bold">{e.netPay.toLocaleString()}</span>
                            </td>
                            <td className="px-4 py-2.5 text-center">{statusPill(e.status)}</td>
                            <td className="px-4 py-2.5">
                              <div className="flex items-center justify-center gap-1">
                                <button onClick={() => setSlipEmployee(e)} className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[hsl(220_40%_11%)] transition-colors" title="View Slip">
                                  <Eye size={14} />
                                </button>
                                {e.status !== "Paid" && (
                                  <button onClick={() => markPaid(e.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-[hsl(142_71%_45%)] hover:bg-[hsl(142_71%_45%)]/10 transition-colors" title="Mark Paid">
                                    <Check size={14} />
                                  </button>
                                )}
                                <button className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-[hsl(220_40%_11%)] transition-colors">
                                  <MoreHorizontal size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>

                          {/* Expanded commission breakdown */}
                          <AnimatePresence>
                            {isExpanded && e.commissionBreakdown.length > 0 && (
                              <tr key={`${e.id}-exp`}>
                                <td colSpan={14} className="p-0">
                                  <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                  >
                                    <div className="bg-[hsl(220_40%_8%)] px-8 py-3 border-y border-[hsl(216_44%_24%)]">
                                      <p className="text-[hsl(215_20%_65%)] text-xs font-semibold uppercase tracking-wider mb-2">Commission Breakdown</p>
                                      <div className="space-y-1.5">
                                        {e.commissionBreakdown.map((inv) => (
                                          <div key={inv.invoiceNo} className="flex items-center justify-between text-xs">
                                            <div className="flex items-center gap-4">
                                              <span className="text-[hsl(210_55%_55%)] font-mono">{inv.invoiceNo}</span>
                                              <span className="text-[hsl(215_20%_65%)] tabular-nums">{inv.date}</span>
                                              <span className="text-white">{inv.customer}</span>
                                            </div>
                                            <div className="flex items-center gap-4">
                                              <span className="text-[hsl(215_20%_65%)] tabular-nums">LKR {inv.amount.toLocaleString()}</span>
                                              <span className="text-[hsl(215_20%_65%)]">×{inv.commissionRate}%</span>
                                              <span className="text-[hsl(142_71%_45%)] font-medium tabular-nums">+LKR {inv.commissionEarned.toLocaleString()}</span>
                                            </div>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  </motion.div>
                                </td>
                              </tr>
                            )}
                          </AnimatePresence>
                        </>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {tab === "advances" && (
            <div className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-[hsl(216_50%_23%)] text-[hsl(215_20%_65%)] text-xs uppercase tracking-wider">
                      <th className="text-left px-4 py-2.5">Employee</th>
                      <th className="text-left px-4 py-2.5 hidden sm:table-cell">Date</th>
                      <th className="text-right px-4 py-2.5">Amount</th>
                      <th className="text-left px-4 py-2.5 hidden lg:table-cell">Reason</th>
                      <th className="text-left px-4 py-2.5 hidden lg:table-cell">Repayment</th>
                      <th className="text-right px-4 py-2.5 hidden sm:table-cell">Deducted</th>
                      <th className="text-right px-4 py-2.5">Remaining</th>
                      <th className="text-center px-4 py-2.5">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ADVANCES.map((adv, i) => (
                      <tr key={adv.id} className={i % 2 === 0 ? "bg-[hsl(219_38%_15%)]" : "bg-[hsl(220_40%_11%)]"}>
                        <td className="px-4 py-2.5 text-white font-medium">{adv.employeeName}</td>
                        <td className="px-4 py-2.5 text-[hsl(215_20%_65%)] tabular-nums hidden sm:table-cell">{adv.date}</td>
                        <td className="px-4 py-2.5 text-white text-right tabular-nums font-medium">{adv.amount.toLocaleString()}</td>
                        <td className="px-4 py-2.5 text-[hsl(215_20%_65%)] hidden lg:table-cell">{adv.reason}</td>
                        <td className="px-4 py-2.5 text-[hsl(215_20%_65%)] hidden lg:table-cell">{adv.repaymentPlan}</td>
                        <td className="px-4 py-2.5 text-[hsl(142_71%_45%)] text-right tabular-nums hidden sm:table-cell">{adv.deductedSoFar.toLocaleString()}</td>
                        <td className="px-4 py-2.5 text-right tabular-nums">
                          <span className={adv.remaining > 0 ? "text-[hsl(38_92%_50%)]" : "text-[hsl(142_71%_45%)]"}>
                            {adv.remaining.toLocaleString()}
                          </span>
                        </td>
                        <td className="px-4 py-2.5 text-center">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${advStatusColor[adv.status]}`}>
                            {adv.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          <div className="h-8" />
        </main>
      </div>

      {/* Salary Slip Modal */}
      {slipEmployee && (
        <SalarySlipModal employee={slipEmployee} month={monthLabel} onClose={() => setSlipEmployee(null)} />
      )}

      {/* Commission Settings */}
      <CommissionSettingsPanel open={commissionOpen} onClose={() => setCommissionOpen(false)} />

      <MobileBottomNav />
    </div>
  );
};

const SummaryCard = ({
  icon, label, value, tint,
}: { icon: React.ReactNode; label: string; value: string; tint?: "green" }) => (
  <div className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] p-4">
    <div className="flex items-center justify-between mb-2">
      <span className="text-[hsl(215_20%_65%)] text-xs font-medium">{label}</span>
      <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
        tint === "green" ? "bg-[hsl(142_71%_45%)]/10 text-[hsl(142_71%_45%)]" : "bg-[hsl(220_40%_11%)] text-[hsl(215_20%_65%)]"
      }`}>
        {icon}
      </div>
    </div>
    <p className={`font-bold text-lg tabular-nums ${tint === "green" ? "text-[hsl(142_71%_45%)]" : "text-white"}`}>
      {value}
    </p>
  </div>
);

export default Payroll;
