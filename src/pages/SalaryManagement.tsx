import { useState, useMemo } from "react";
import {
  ChevronLeft, ChevronRight, Download, DollarSign, Users, Gift, AlertCircle,
  UserCheck, Pencil, Plus, Minus, Check, X, Eye, CreditCard, MoreHorizontal,
  History, FileText, ChevronDown, ChevronUp, Search, Banknote, Menu
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import MobileBottomNav from "@/components/dashboard/MobileBottomNav";
import { toast } from "@/hooks/use-toast";
import {
  SALARY_EMPLOYEES, BONUS_HISTORY, SALARY_CHANGES, DEDUCTION_RECORDS, MONTHLY_NET_PAY,
  type SalaryEmployee, type BonusRecord, type SalaryChange, type DeductionRecord
} from "@/data/salaryData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const BRANCHES = [
  { name: "All", color: "#8B5CF6" },
  { name: "Colombo", color: "#EF4444" },
  { name: "Kandy", color: "#3B82F6" },
  { name: "Galle", color: "#22C55E" },
];

const ROLE_COLORS: Record<string, { bg: string; text: string }> = {
  Admin: { bg: "bg-purple-500/15", text: "text-purple-400" },
  Manager: { bg: "bg-blue-500/15", text: "text-blue-400" },
  Cashier: { bg: "bg-orange-500/15", text: "text-orange-400" },
  Accountant: { bg: "bg-teal-500/15", text: "text-teal-400" },
};

const SalaryManagement = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [monthIdx, setMonthIdx] = useState(5);
  const [year] = useState(2025);
  const [activeBranch, setActiveBranch] = useState("All");
  const [employees, setEmployees] = useState(SALARY_EMPLOYEES);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Modals
  const [editingSalary, setEditingSalary] = useState<{ id: string; value: string } | null>(null);
  const [editingCommission, setEditingCommission] = useState<{ id: string; value: string } | null>(null);
  const [bonusModal, setBonusModal] = useState<SalaryEmployee | null>(null);
  const [deductionModal, setDeductionModal] = useState<SalaryEmployee | null>(null);
  const [payModal, setPayModal] = useState<SalaryEmployee | null>(null);
  const [historyDrawer, setHistoryDrawer] = useState<SalaryEmployee | null>(null);
  const [bulkPayModal, setBulkPayModal] = useState(false);

  // Bonus form
  const [bonusType, setBonusType] = useState<string>("Performance");
  const [bonusAmount, setBonusAmount] = useState("");
  const [bonusReason, setBonusReason] = useState("");
  const [bonusRecurring, setBonusRecurring] = useState(false);

  // Deduction form
  const [deductionType, setDeductionType] = useState("Advance Recovery");
  const [deductionAmount, setDeductionAmount] = useState("");
  const [deductionReason, setDeductionReason] = useState("");
  const [deductionRecurring, setDeductionRecurring] = useState(false);

  // Pay form
  const [payMethod, setPayMethod] = useState("Bank Transfer");
  const [payReference, setPayReference] = useState("");

  const monthLabel = `${MONTHS[monthIdx]} ${year}`;

  const filtered = useMemo(() =>
    employees.filter(e => activeBranch === "All" || e.branch === activeBranch),
    [employees, activeBranch]
  );

  const totalPayroll = filtered.reduce((s, e) => s + e.totalPayable, 0);
  const totalBase = filtered.reduce((s, e) => s + e.baseSalary, 0);
  const totalBonuses = filtered.reduce((s, e) => s + e.bonusThisMonth, 0);
  const totalOutstanding = filtered.filter(e => e.paymentStatus !== "Paid").reduce((s, e) => s + e.totalPayable, 0);
  const employeeCount = filtered.length;

  const recalcTotal = (emp: SalaryEmployee) =>
    emp.baseSalary + emp.commissionEarned + emp.bonusThisMonth - emp.deductions;

  const confirmSalaryEdit = (id: string, newVal: number) => {
    const emp = employees.find(e => e.id === id);
    if (!emp) return;
    setEmployees(prev => prev.map(e => {
      if (e.id !== id) return e;
      const updated = { ...e, baseSalary: newVal };
      updated.totalPayable = recalcTotal(updated);
      return updated;
    }));
    toast({ title: "Salary Updated", description: `${emp.name}: LKR ${emp.baseSalary.toLocaleString()} → LKR ${newVal.toLocaleString()}` });
    setEditingSalary(null);
  };

  const confirmCommissionEdit = (id: string, newVal: number) => {
    setEmployees(prev => prev.map(e => e.id === id ? { ...e, commissionPercent: newVal } : e));
    toast({ title: "Commission Updated" });
    setEditingCommission(null);
  };

  const handleAddBonus = () => {
    if (!bonusModal || !bonusAmount) return;
    const amt = parseFloat(bonusAmount);
    setEmployees(prev => prev.map(e => {
      if (e.id !== bonusModal.id) return e;
      const updated = { ...e, bonusThisMonth: e.bonusThisMonth + amt };
      updated.totalPayable = recalcTotal(updated);
      return updated;
    }));
    toast({ title: "Bonus Added", description: `LKR ${amt.toLocaleString()} ${bonusType} bonus for ${bonusModal.name}` });
    setBonusModal(null);
    setBonusAmount(""); setBonusReason(""); setBonusType("Performance"); setBonusRecurring(false);
  };

  const handleAddDeduction = () => {
    if (!deductionModal || !deductionAmount) return;
    const amt = parseFloat(deductionAmount);
    setEmployees(prev => prev.map(e => {
      if (e.id !== deductionModal.id) return e;
      const updated = { ...e, deductions: e.deductions + amt };
      updated.totalPayable = recalcTotal(updated);
      return updated;
    }));
    toast({ title: "Deduction Added", description: `LKR ${amt.toLocaleString()} deducted from ${deductionModal.name}` });
    setDeductionModal(null);
    setDeductionAmount(""); setDeductionReason(""); setDeductionType("Advance Recovery"); setDeductionRecurring(false);
  };

  const markPaid = (id: string) => {
    setEmployees(prev => prev.map(e => e.id === id ? { ...e, paymentStatus: "Paid" as const } : e));
  };

  const handlePayConfirm = () => {
    if (!payModal) return;
    markPaid(payModal.id);
    toast({ title: "Payment Recorded", description: `${payModal.name} — LKR ${payModal.totalPayable.toLocaleString()} via ${payMethod}` });
    setPayModal(null); setPayMethod("Bank Transfer"); setPayReference("");
  };

  const handleBulkPay = () => {
    setEmployees(prev => prev.map(e => selectedIds.includes(e.id) ? { ...e, paymentStatus: "Paid" as const } : e));
    toast({ title: "Bulk Payment", description: `${selectedIds.length} employees marked as paid` });
    setSelectedIds([]); setBulkPayModal(false);
  };

  const toggleSelect = (id: string) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const toggleSelectAll = () => {
    const unpaid = filtered.filter(e => e.paymentStatus !== "Paid").map(e => e.id);
    setSelectedIds(prev => prev.length === unpaid.length ? [] : unpaid);
  };

  const statusPill = (status: string) => {
    const styles: Record<string, string> = {
      Paid: "bg-emerald-500/15 text-emerald-400",
      Pending: "bg-orange-500/15 text-orange-400",
      Processing: "bg-blue-500/15 text-blue-400",
    };
    const icons: Record<string, string> = { Paid: "✅", Pending: "🟠", Processing: "🔵" };
    return (
      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${styles[status]}`}>
        {icons[status]} {status}
      </span>
    );
  };

  // History data
  const empBonuses = (id: string) => BONUS_HISTORY.filter(b => b.employeeId === id);
  const empSalaryChanges = (id: string) => SALARY_CHANGES.filter(s => s.employeeId === id);
  const empDeductions = (id: string) => DEDUCTION_RECORDS.filter(d => d.employeeId === id);
  const empMonthlyPay = (id: string) => (MONTHLY_NET_PAY[id] || []).map((v, i) => ({ month: MONTHS[i], amount: v }));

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
        <header className="sticky top-0 z-30 bg-[hsl(220_45%_8%)] border-b border-[hsl(216_44%_24%)] px-4 lg:px-6 py-3">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-3">
                <button onClick={() => setMobileSidebarOpen(true)} className="md:hidden text-gray-400 hover:text-white">
                  <Menu size={22} />
                </button>
                <div>
                  <h1 className="text-white text-lg font-bold">Salary & Compensation</h1>
                  <p className="text-[hsl(215_20%_65%)] text-xs">Manage employee salaries, bonuses, and deductions</p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {/* Month nav */}
              <div className="flex items-center gap-1 bg-[hsl(219_38%_18%)] rounded-lg border border-[hsl(216_44%_24%)] px-1">
                <button onClick={() => setMonthIdx(p => Math.max(0, p - 1))} className="p-1.5 text-gray-400 hover:text-white"><ChevronLeft size={16} /></button>
                <span className="text-white text-xs font-medium w-28 text-center">{monthLabel}</span>
                <button onClick={() => setMonthIdx(p => Math.min(11, p + 1))} className="p-1.5 text-gray-400 hover:text-white"><ChevronRight size={16} /></button>
              </div>

              {/* Branch pills */}
              <div className="flex gap-1">
                {BRANCHES.map(b => (
                  <button
                    key={b.name}
                    onClick={() => setActiveBranch(b.name)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${
                      activeBranch === b.name
                        ? "border-transparent text-white"
                        : "border-[hsl(216_44%_24%)] text-gray-500"
                    }`}
                    style={{
                      backgroundColor: activeBranch === b.name ? `${b.color}20` : "transparent",
                      color: activeBranch === b.name ? b.color : undefined,
                    }}
                  >
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: b.color }} />
                    {b.name}
                  </button>
                ))}
              </div>

              <button className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[hsl(219_38%_18%)] text-[hsl(215_20%_65%)] text-xs font-medium hover:text-white border border-[hsl(216_44%_24%)] transition-colors">
                <Download size={14} /> Export Payroll Sheet
              </button>
              <button className="px-4 py-2 rounded-lg bg-gradient-to-r from-[hsl(210_55%_45%)] to-[hsl(216_58%_35%)] text-white text-sm font-semibold hover:shadow-[0_0_16px_hsl(210_55%_45%/0.3)] transition-all">
                Process This Month's Payroll
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-6 space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            <SummaryCard icon={<DollarSign size={18} />} label="Total Monthly Payroll" value={`LKR ${totalPayroll.toLocaleString()}`} />
            <SummaryCard icon={<Banknote size={18} />} label="Base Salaries Total" value={`LKR ${totalBase.toLocaleString()}`} color="blue" />
            <SummaryCard icon={<Gift size={18} />} label="Total Bonuses" value={`LKR ${totalBonuses.toLocaleString()}`} color="green" />
            <SummaryCard icon={<AlertCircle size={18} />} label="Outstanding / Unpaid" value={`LKR ${totalOutstanding.toLocaleString()}`} color="orange" />
            <SummaryCard icon={<UserCheck size={18} />} label="Employees This Month" value={String(employeeCount)} />
          </div>

          {/* Compensation Table */}
          <div className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[hsl(216_50%_23%)] text-[hsl(215_20%_65%)] text-xs uppercase tracking-wider">
                    <th className="text-left px-3 py-2.5 w-10">
                      <input
                        type="checkbox"
                        checked={selectedIds.length > 0 && selectedIds.length === filtered.filter(e => e.paymentStatus !== "Paid").length}
                        onChange={toggleSelectAll}
                        className="rounded border-gray-600 bg-transparent"
                      />
                    </th>
                    <th className="text-left px-3 py-2.5">Employee</th>
                    <th className="text-left px-3 py-2.5 hidden sm:table-cell">Role</th>
                    <th className="text-left px-3 py-2.5 hidden sm:table-cell">Branch</th>
                    <th className="text-right px-3 py-2.5 hidden lg:table-cell">Base Salary</th>
                    <th className="text-right px-3 py-2.5 hidden lg:table-cell">Comm %</th>
                    <th className="text-right px-3 py-2.5 hidden xl:table-cell">Commission</th>
                    <th className="text-right px-3 py-2.5 hidden xl:table-cell">Bonus</th>
                    <th className="text-right px-3 py-2.5 hidden xl:table-cell">Deductions</th>
                    <th className="text-right px-3 py-2.5">Total Payable</th>
                    <th className="text-center px-3 py-2.5">Status</th>
                    <th className="text-center px-3 py-2.5">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((e, i) => {
                    const rc = ROLE_COLORS[e.role];
                    const isEditingSalary = editingSalary?.id === e.id;
                    const isEditingComm = editingCommission?.id === e.id;
                    return (
                      <tr key={e.id} className={`${i % 2 === 0 ? "bg-[hsl(219_38%_15%)]" : "bg-[hsl(220_40%_11%)]"} hover:bg-[hsl(216_44%_20%)] transition-colors`}>
                        <td className="px-3 py-2.5">
                          {e.paymentStatus !== "Paid" && (
                            <input type="checkbox" checked={selectedIds.includes(e.id)} onChange={() => toggleSelect(e.id)} className="rounded border-gray-600 bg-transparent" />
                          )}
                        </td>
                        <td className="px-3 py-2.5">
                          <button onClick={() => setHistoryDrawer(e)} className="flex items-center gap-2.5 hover:opacity-80">
                            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-semibold shrink-0" style={{ backgroundColor: e.branchColor }}>
                              {e.initials}
                            </div>
                            <span className="text-white font-medium whitespace-nowrap">{e.name}</span>
                          </button>
                        </td>
                        <td className="px-3 py-2.5 hidden sm:table-cell">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${rc.bg} ${rc.text}`}>{e.role}</span>
                        </td>
                        <td className="px-3 py-2.5 hidden sm:table-cell">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs" style={{ backgroundColor: `${e.branchColor}20`, color: e.branchColor }}>
                            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: e.branchColor }} />
                            {e.branch}
                          </span>
                        </td>
                        {/* Base Salary — inline editable */}
                        <td className="px-3 py-2.5 text-right hidden lg:table-cell">
                          {isEditingSalary ? (
                            <div className="flex items-center justify-end gap-1">
                              <input
                                type="number"
                                value={editingSalary.value}
                                onChange={ev => setEditingSalary({ id: e.id, value: ev.target.value })}
                                className="w-24 px-2 py-1 rounded bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] text-white text-xs text-right"
                                autoFocus
                              />
                              <button onClick={() => confirmSalaryEdit(e.id, parseInt(editingSalary.value))} className="p-1 text-emerald-400 hover:bg-emerald-500/10 rounded"><Check size={14} /></button>
                              <button onClick={() => setEditingSalary(null)} className="p-1 text-red-400 hover:bg-red-500/10 rounded"><X size={14} /></button>
                            </div>
                          ) : (
                            <span className="group flex items-center justify-end gap-1 text-white tabular-nums cursor-pointer" onClick={() => setEditingSalary({ id: e.id, value: String(e.baseSalary) })}>
                              {e.baseSalary.toLocaleString()}
                              <Pencil size={12} className="opacity-0 group-hover:opacity-100 text-gray-500 transition-opacity" />
                            </span>
                          )}
                        </td>
                        {/* Commission % — inline editable */}
                        <td className="px-3 py-2.5 text-right hidden lg:table-cell">
                          {isEditingComm ? (
                            <div className="flex items-center justify-end gap-1">
                              <input
                                type="number" step="0.1"
                                value={editingCommission.value}
                                onChange={ev => setEditingCommission({ id: e.id, value: ev.target.value })}
                                className="w-16 px-2 py-1 rounded bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] text-white text-xs text-right"
                                autoFocus
                              />
                              <button onClick={() => confirmCommissionEdit(e.id, parseFloat(editingCommission.value))} className="p-1 text-emerald-400 hover:bg-emerald-500/10 rounded"><Check size={14} /></button>
                              <button onClick={() => setEditingCommission(null)} className="p-1 text-red-400 hover:bg-red-500/10 rounded"><X size={14} /></button>
                            </div>
                          ) : (
                            <span className="group flex items-center justify-end gap-1 text-[hsl(215_20%_65%)] tabular-nums cursor-pointer" onClick={() => setEditingCommission({ id: e.id, value: String(e.commissionPercent) })}>
                              {e.commissionPercent}%
                              <Pencil size={12} className="opacity-0 group-hover:opacity-100 text-gray-500 transition-opacity" />
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-2.5 text-right hidden xl:table-cell">
                          {e.commissionEarned > 0 ? <span className="text-emerald-400 tabular-nums">+{e.commissionEarned.toLocaleString()}</span> : <span className="text-gray-600">—</span>}
                        </td>
                        <td className="px-3 py-2.5 text-right hidden xl:table-cell">
                          <div className="flex items-center justify-end gap-1">
                            {e.bonusThisMonth > 0 ? <span className="text-emerald-400 tabular-nums">+{e.bonusThisMonth.toLocaleString()}</span> : <span className="text-gray-600">—</span>}
                            <button onClick={() => setBonusModal(e)} className="p-0.5 text-gray-500 hover:text-emerald-400 hover:bg-emerald-500/10 rounded transition-colors"><Plus size={12} /></button>
                          </div>
                        </td>
                        <td className="px-3 py-2.5 text-right hidden xl:table-cell">
                          <div className="flex items-center justify-end gap-1">
                            {e.deductions > 0 ? <span className="text-red-400 tabular-nums">-{e.deductions.toLocaleString()}</span> : <span className="text-gray-600">—</span>}
                            <button onClick={() => setDeductionModal(e)} className="p-0.5 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded transition-colors"><Minus size={12} /></button>
                          </div>
                        </td>
                        <td className="px-3 py-2.5 text-right"><span className="text-white font-bold tabular-nums">{e.totalPayable.toLocaleString()}</span></td>
                        <td className="px-3 py-2.5 text-center">{statusPill(e.paymentStatus)}</td>
                        <td className="px-3 py-2.5">
                          <div className="flex items-center justify-center gap-1">
                            {e.paymentStatus !== "Paid" && (
                              <button onClick={() => setPayModal(e)} className="px-2 py-1 rounded text-[10px] font-medium bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25 transition-colors">
                                Mark Paid
                              </button>
                            )}
                            <button onClick={() => setHistoryDrawer(e)} className="p-1.5 rounded text-gray-400 hover:text-white hover:bg-[hsl(220_40%_11%)] transition-colors" title="View History">
                              <History size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bulk Action Bar */}
          <AnimatePresence>
            {selectedIds.length > 0 && (
              <motion.div
                initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
                className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[hsl(219_38%_18%)] border border-[hsl(216_44%_24%)] rounded-xl px-6 py-3 flex items-center gap-4 shadow-2xl z-50"
              >
                <span className="text-white text-sm font-medium">{selectedIds.length} employees selected</span>
                <button onClick={() => setBulkPayModal(true)} className="px-4 py-2 rounded-lg bg-emerald-600 text-white text-sm font-medium hover:bg-emerald-500 transition-colors">
                  Mark All Paid
                </button>
                <button className="px-4 py-2 rounded-lg bg-[hsl(220_40%_11%)] text-[hsl(215_20%_65%)] text-sm font-medium hover:text-white border border-[hsl(216_44%_24%)] transition-colors">
                  Export Selected
                </button>
                <button onClick={() => setSelectedIds([])} className="text-gray-400 hover:text-white text-sm">Cancel</button>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      {/* ===== MODALS ===== */}

      {/* Add Bonus Modal */}
      <AnimatePresence>
        {bonusModal && (
          <ModalOverlay onClose={() => setBonusModal(null)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] w-full max-w-md p-6 space-y-5"
              onClick={e => e.stopPropagation()}
            >
              <div>
                <h2 className="text-white font-bold text-lg">Add Bonus</h2>
                <p className="text-[hsl(215_20%_65%)] text-sm">{bonusModal.name} — {bonusModal.role}, {bonusModal.branch}</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-[hsl(215_20%_65%)] text-xs font-medium mb-1.5 block">Bonus Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {["Performance", "Festival", "Target Achieved", "Custom"].map(t => (
                      <button key={t} onClick={() => setBonusType(t)}
                        className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all ${bonusType === t ? "border-emerald-500 bg-emerald-500/15 text-emerald-400" : "border-[hsl(216_44%_24%)] text-gray-400 hover:text-white"}`}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-[hsl(215_20%_65%)] text-xs font-medium mb-1.5 block">Amount (LKR)</label>
                  <input type="number" value={bonusAmount} onChange={e => setBonusAmount(e.target.value)} placeholder="0"
                    className="w-full px-4 py-3 rounded-lg bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] text-white text-lg font-bold placeholder:text-gray-600 focus:outline-none focus:border-emerald-500" />
                </div>
                <div>
                  <label className="text-[hsl(215_20%_65%)] text-xs font-medium mb-1.5 block">Reason / Note</label>
                  <textarea value={bonusReason} onChange={e => setBonusReason(e.target.value)} rows={3}
                    className="w-full px-3 py-2 rounded-lg bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-blue-500 resize-none" />
                </div>
                <div className="flex items-center gap-3">
                  <label className="text-[hsl(215_20%_65%)] text-xs font-medium">Apply to:</label>
                  <button onClick={() => setBonusRecurring(false)} className={`px-3 py-1.5 rounded-lg text-xs font-medium ${!bonusRecurring ? "bg-blue-500/15 text-blue-400 border border-blue-500" : "text-gray-400 border border-[hsl(216_44%_24%)]"}`}>This Month Only</button>
                  <button onClick={() => setBonusRecurring(true)} className={`px-3 py-1.5 rounded-lg text-xs font-medium ${bonusRecurring ? "bg-blue-500/15 text-blue-400 border border-blue-500" : "text-gray-400 border border-[hsl(216_44%_24%)]"}`}>Recurring</button>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setBonusModal(null)} className="flex-1 px-4 py-2.5 rounded-lg border border-[hsl(216_44%_24%)] text-gray-400 hover:text-white text-sm font-medium transition-colors">Cancel</button>
                <button onClick={handleAddBonus} className="flex-1 px-4 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-500 transition-colors">Add Bonus</button>
              </div>
            </motion.div>
          </ModalOverlay>
        )}
      </AnimatePresence>

      {/* Add Deduction Modal */}
      <AnimatePresence>
        {deductionModal && (
          <ModalOverlay onClose={() => setDeductionModal(null)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] w-full max-w-md p-6 space-y-5"
              onClick={e => e.stopPropagation()}
            >
              <div>
                <h2 className="text-white font-bold text-lg">Add Deduction</h2>
                <p className="text-[hsl(215_20%_65%)] text-sm">{deductionModal.name}</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-[hsl(215_20%_65%)] text-xs font-medium mb-1.5 block">Deduction Type</label>
                  <div className="grid grid-cols-2 gap-2">
                    {["Advance Recovery", "Loan", "Absence", "Damage", "Custom"].map(t => (
                      <button key={t} onClick={() => setDeductionType(t)}
                        className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all ${deductionType === t ? "border-red-500 bg-red-500/15 text-red-400" : "border-[hsl(216_44%_24%)] text-gray-400 hover:text-white"}`}>
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-[hsl(215_20%_65%)] text-xs font-medium mb-1.5 block">Amount (LKR)</label>
                  <input type="number" value={deductionAmount} onChange={e => setDeductionAmount(e.target.value)} placeholder="0"
                    className="w-full px-4 py-3 rounded-lg bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] text-white text-lg font-bold placeholder:text-gray-600 focus:outline-none focus:border-red-500" />
                </div>
                <div>
                  <label className="text-[hsl(215_20%_65%)] text-xs font-medium mb-1.5 block">Reason</label>
                  <textarea value={deductionReason} onChange={e => setDeductionReason(e.target.value)} rows={2}
                    className="w-full px-3 py-2 rounded-lg bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-blue-500 resize-none" />
                </div>
                <label className="flex items-center gap-2 text-[hsl(215_20%_65%)] text-xs cursor-pointer">
                  <input type="checkbox" checked={deductionRecurring} onChange={e => setDeductionRecurring(e.target.checked)} className="rounded border-gray-600" />
                  Repeat this deduction monthly
                </label>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setDeductionModal(null)} className="flex-1 px-4 py-2.5 rounded-lg border border-[hsl(216_44%_24%)] text-gray-400 hover:text-white text-sm font-medium transition-colors">Cancel</button>
                <button onClick={handleAddDeduction} className="flex-1 px-4 py-2.5 rounded-lg bg-red-600 text-white text-sm font-semibold hover:bg-red-500 transition-colors">Add Deduction</button>
              </div>
            </motion.div>
          </ModalOverlay>
        )}
      </AnimatePresence>

      {/* Mark as Paid Modal */}
      <AnimatePresence>
        {payModal && (
          <ModalOverlay onClose={() => setPayModal(null)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] w-full max-w-md p-6 space-y-5"
              onClick={e => e.stopPropagation()}
            >
              <div>
                <h2 className="text-white font-bold text-lg">Record Payment</h2>
                <div className="flex items-center gap-3 mt-3 p-3 rounded-lg bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)]">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold" style={{ backgroundColor: payModal.branchColor }}>{payModal.initials}</div>
                  <div>
                    <p className="text-white font-medium">{payModal.name}</p>
                    <p className="text-emerald-400 font-bold text-lg">LKR {payModal.totalPayable.toLocaleString()}</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-[hsl(215_20%_65%)] text-xs font-medium mb-1.5 block">Payment Method</label>
                  <div className="grid grid-cols-3 gap-2">
                    {["Bank Transfer", "Cash", "Cheque"].map(m => (
                      <button key={m} onClick={() => setPayMethod(m)}
                        className={`px-3 py-2 rounded-lg text-xs font-medium border transition-all ${payMethod === m ? "border-emerald-500 bg-emerald-500/15 text-emerald-400" : "border-[hsl(216_44%_24%)] text-gray-400"}`}>
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
                {payMethod !== "Cash" && (
                  <div>
                    <label className="text-[hsl(215_20%_65%)] text-xs font-medium mb-1.5 block">Reference Number</label>
                    <input type="text" value={payReference} onChange={e => setPayReference(e.target.value)} placeholder="Bank/Cheque reference"
                      className="w-full px-3 py-2 rounded-lg bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] text-white text-sm placeholder:text-gray-600 focus:outline-none focus:border-blue-500" />
                  </div>
                )}
                <div>
                  <label className="text-[hsl(215_20%_65%)] text-xs font-medium mb-1.5 block">Date Paid</label>
                  <input type="date" defaultValue="2025-06-28"
                    className="w-full px-3 py-2 rounded-lg bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] text-white text-sm focus:outline-none focus:border-blue-500" />
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setPayModal(null)} className="flex-1 px-4 py-2.5 rounded-lg border border-[hsl(216_44%_24%)] text-gray-400 hover:text-white text-sm font-medium transition-colors">Cancel</button>
                <button onClick={handlePayConfirm} className="flex-1 px-4 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-500 transition-colors">Confirm Payment</button>
              </div>
            </motion.div>
          </ModalOverlay>
        )}
      </AnimatePresence>

      {/* Bulk Pay Modal */}
      <AnimatePresence>
        {bulkPayModal && (
          <ModalOverlay onClose={() => setBulkPayModal(false)}>
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }}
              className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] w-full max-w-sm p-6 space-y-4"
              onClick={e => e.stopPropagation()}
            >
              <h2 className="text-white font-bold text-lg">Confirm Bulk Payment</h2>
              <p className="text-[hsl(215_20%_65%)] text-sm">Mark <span className="text-white font-bold">{selectedIds.length} employees</span> as paid?</p>
              <p className="text-emerald-400 font-bold text-xl">
                Total: LKR {employees.filter(e => selectedIds.includes(e.id)).reduce((s, e) => s + e.totalPayable, 0).toLocaleString()}
              </p>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setBulkPayModal(false)} className="flex-1 px-4 py-2.5 rounded-lg border border-[hsl(216_44%_24%)] text-gray-400 hover:text-white text-sm font-medium transition-colors">Cancel</button>
                <button onClick={handleBulkPay} className="flex-1 px-4 py-2.5 rounded-lg bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-500 transition-colors">Confirm All Paid</button>
              </div>
            </motion.div>
          </ModalOverlay>
        )}
      </AnimatePresence>

      {/* Salary History Drawer */}
      <AnimatePresence>
        {historyDrawer && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 z-40" onClick={() => setHistoryDrawer(null)} />
            <motion.div
              initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full sm:w-[480px] bg-[hsl(220_45%_8%)] border-l border-[hsl(216_44%_24%)] z-50 flex flex-col"
            >
              {/* Drawer Header */}
              <div className="p-5 border-b border-[hsl(216_44%_24%)] flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold" style={{ backgroundColor: historyDrawer.branchColor }}>
                  {historyDrawer.initials}
                </div>
                <div className="flex-1">
                  <h2 className="text-white font-bold text-lg">{historyDrawer.name}</h2>
                  <div className="flex gap-2 mt-1">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${ROLE_COLORS[historyDrawer.role].bg} ${ROLE_COLORS[historyDrawer.role].text}`}>{historyDrawer.role}</span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold" style={{ backgroundColor: `${historyDrawer.branchColor}20`, color: historyDrawer.branchColor }}>{historyDrawer.branch}</span>
                  </div>
                </div>
                <button onClick={() => setHistoryDrawer(null)} className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-[hsl(219_38%_18%)]"><X size={20} /></button>
              </div>

              {/* Drawer Content */}
              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                {/* Net Pay Chart */}
                <div>
                  <h3 className="text-white font-semibold text-sm mb-3">Net Pay — Last 6 Months</h3>
                  <div className="h-40 bg-[hsl(219_38%_18%)] rounded-lg p-3 border border-[hsl(216_44%_24%)]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={empMonthlyPay(historyDrawer.id)}>
                        <XAxis dataKey="month" tick={{ fill: "#6B7280", fontSize: 10 }} axisLine={false} tickLine={false} />
                        <YAxis tick={{ fill: "#6B7280", fontSize: 10 }} axisLine={false} tickLine={false} width={45} tickFormatter={v => `${(v / 1000).toFixed(0)}k`} />
                        <Tooltip formatter={(v: number) => [`LKR ${v.toLocaleString()}`, "Net Pay"]} contentStyle={{ backgroundColor: "#1A2744", border: "1px solid #1E3A5F", borderRadius: 8, color: "#fff", fontSize: 12 }} />
                        <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                          {empMonthlyPay(historyDrawer.id).map((_, i) => (
                            <Cell key={i} fill={i === empMonthlyPay(historyDrawer.id).length - 1 ? "#3B82F6" : "#1E3A5F"} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Salary Changes */}
                <div>
                  <h3 className="text-white font-semibold text-sm mb-3">Salary Changes</h3>
                  {empSalaryChanges(historyDrawer.id).length === 0 ? (
                    <p className="text-gray-500 text-xs">No salary changes recorded</p>
                  ) : (
                    <div className="space-y-3">
                      {empSalaryChanges(historyDrawer.id).map(sc => (
                        <div key={sc.id} className="bg-[hsl(219_38%_18%)] rounded-lg p-3 border border-[hsl(216_44%_24%)]">
                          <div className="flex items-center justify-between">
                            <span className="text-gray-400 text-xs">{sc.date}</span>
                            <span className="text-gray-400 text-xs">by {sc.changedBy}</span>
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-red-400 text-sm line-through">LKR {sc.fromAmount.toLocaleString()}</span>
                            <span className="text-gray-500">→</span>
                            <span className="text-emerald-400 text-sm font-bold">LKR {sc.toAmount.toLocaleString()}</span>
                          </div>
                          <p className="text-gray-400 text-xs mt-1">{sc.reason}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bonus History */}
                <div>
                  <h3 className="text-white font-semibold text-sm mb-3">Bonus History</h3>
                  {empBonuses(historyDrawer.id).length === 0 ? (
                    <p className="text-gray-500 text-xs">No bonuses recorded</p>
                  ) : (
                    <div className="space-y-2">
                      {empBonuses(historyDrawer.id).map(b => (
                        <div key={b.id} className="flex items-center gap-3 bg-[hsl(219_38%_18%)] rounded-lg p-3 border border-[hsl(216_44%_24%)]">
                          <Gift size={16} className="text-emerald-400 shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-white text-sm font-medium">LKR {b.amount.toLocaleString()}</span>
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-emerald-500/15 text-emerald-400">{b.type}</span>
                            </div>
                            <p className="text-gray-400 text-xs truncate">{b.reason}</p>
                          </div>
                          <span className="text-gray-500 text-xs shrink-0">{b.date}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Deductions */}
                <div>
                  <h3 className="text-white font-semibold text-sm mb-3">Deductions</h3>
                  {empDeductions(historyDrawer.id).length === 0 ? (
                    <p className="text-gray-500 text-xs">No deductions recorded</p>
                  ) : (
                    <div className="space-y-2">
                      {empDeductions(historyDrawer.id).map(d => (
                        <div key={d.id} className="flex items-center gap-3 bg-[hsl(219_38%_18%)] rounded-lg p-3 border border-[hsl(216_44%_24%)]">
                          <Minus size={16} className="text-red-400 shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-white text-sm font-medium">LKR {d.amount.toLocaleString()}</span>
                              <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-red-500/15 text-red-400">{d.type}</span>
                              {d.recurring && <span className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-blue-500/15 text-blue-400">Recurring</span>}
                            </div>
                            <p className="text-gray-400 text-xs truncate">{d.reason}</p>
                          </div>
                          <span className="text-gray-500 text-xs shrink-0">{d.date}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="p-4 border-t border-[hsl(216_44%_24%)]">
                <button className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[hsl(219_38%_18%)] border border-[hsl(216_44%_24%)] text-[hsl(215_20%_65%)] hover:text-white text-sm font-medium transition-colors">
                  <FileText size={16} /> Download Salary History PDF
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <MobileBottomNav />
    </div>
  );
};

/* ---- Helper Components ---- */

const ModalOverlay = ({ children, onClose }: { children: React.ReactNode; onClose: () => void }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
    onClick={onClose}
  >
    {children}
  </motion.div>
);

const SummaryCard = ({ icon, label, value, color }: { icon: React.ReactNode; label: string; value: string; color?: string }) => {
  const colorMap: Record<string, string> = {
    blue: "text-blue-400",
    green: "text-emerald-400",
    orange: "text-orange-400",
  };
  return (
    <div className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] p-4">
      <div className="flex items-center gap-2 text-[hsl(215_20%_65%)] mb-2">
        {icon}
        <span className="text-xs font-medium">{label}</span>
      </div>
      <p className={`text-xl font-bold ${colorMap[color || ""] || "text-white"}`}>{value}</p>
    </div>
  );
};

export default SalaryManagement;
