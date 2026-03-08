import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Check, Printer, LogOut, AlertTriangle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { DENOMINATIONS, MOCK_TODAY_SHIFT } from "@/data/shiftData";

type Step = 1 | 2 | 3 | 4;

const STEPS = [
  { num: 1, label: "Cash Count" },
  { num: 2, label: "Shift Summary" },
  { num: 3, label: "Confirm & Close" },
  { num: 4, label: "Done" },
];

const ShiftClose = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>(1);
  const [denomCounts, setDenomCounts] = useState<Record<number, number>>({});
  const [managerNotes, setManagerNotes] = useState("");
  const [issues, setIssues] = useState("");

  const shift = MOCK_TODAY_SHIFT;
  const openingFloat = 10000;
  const expectedCash = openingFloat + shift.cashSales;

  const actualCash = DENOMINATIONS.reduce(
    (sum, d) => sum + (denomCounts[d.value] || 0) * d.value,
    0
  );
  const difference = actualCash - expectedCash;

  const updateDenom = (value: number, qty: number) => {
    setDenomCounts((prev) => ({ ...prev, [value]: Math.max(0, qty) }));
  };

  return (
    <div className="min-h-screen bg-[hsl(220_40%_4%)]">
      {/* Header */}
      <div className="bg-[hsl(219_38%_18%)] border-b border-[hsl(216_44%_24%)] px-4 sm:px-6 py-3">
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          {step < 4 && (
            <button
              onClick={() => step === 1 ? navigate("/pos") : setStep((s) => (s - 1) as Step)}
              className="text-[hsl(215_20%_65%)] hover:text-white transition-colors"
            >
              <ArrowLeft size={20} />
            </button>
          )}
          <h1 className="text-white text-lg font-bold">Close Register</h1>
        </div>
      </div>

      {/* Progress steps */}
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 pb-2">
        <div className="flex items-center justify-between">
          {STEPS.map((s, i) => (
            <div key={s.num} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    step > s.num
                      ? "bg-[hsl(142_71%_45%)] text-white"
                      : step === s.num
                      ? "bg-[hsl(210_55%_45%)] text-white"
                      : "bg-[hsl(219_38%_18%)] text-[hsl(215_20%_50%)] border border-[hsl(216_44%_24%)]"
                  }`}
                >
                  {step > s.num ? <Check size={14} /> : s.num}
                </div>
                <span className={`text-[10px] mt-1 whitespace-nowrap ${step >= s.num ? "text-white" : "text-[hsl(215_20%_50%)]"}`}>
                  {s.label}
                </span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-px mx-2 mt-[-16px] ${step > s.num ? "bg-[hsl(142_71%_45%)]" : "bg-[hsl(216_44%_24%)]"}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto p-4 sm:p-6">
        <AnimatePresence mode="wait">
          {/* STEP 1: Cash Count */}
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="text-white text-lg font-bold mb-1">Count your cash drawer</h2>
              <p className="text-[hsl(215_20%_65%)] text-sm mb-4">Enter the quantity for each denomination</p>

              <div className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] overflow-hidden">
                {/* Table header */}
                <div className="grid grid-cols-3 gap-4 px-4 py-2.5 bg-[hsl(216_50%_23%)] text-[hsl(215_20%_65%)] text-xs font-semibold uppercase tracking-wider">
                  <span>Denomination</span>
                  <span className="text-center">Qty</span>
                  <span className="text-right">Total</span>
                </div>

                {DENOMINATIONS.map((d, i) => {
                  const qty = denomCounts[d.value] || 0;
                  const total = qty * d.value;
                  return (
                    <div
                      key={d.value}
                      className={`grid grid-cols-3 gap-4 px-4 py-3 items-center ${
                        i % 2 === 0 ? "bg-[hsl(219_38%_18%)]" : "bg-[hsl(220_40%_11%)]"
                      }`}
                    >
                      <span className="text-white text-sm">{d.label}</span>
                      <div className="flex justify-center">
                        <input
                          type="number"
                          min={0}
                          value={qty || ""}
                          onChange={(e) => updateDenom(d.value, Number(e.target.value) || 0)}
                          className="w-16 bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-2 py-1.5 text-center text-white text-sm tabular-nums focus:outline-none focus:border-[hsl(210_55%_45%)]/50"
                          placeholder="0"
                        />
                      </div>
                      <span className="text-white text-sm text-right tabular-nums">
                        {total > 0 ? `LKR ${total.toLocaleString()}` : "—"}
                      </span>
                    </div>
                  );
                })}

                {/* Totals */}
                <div className="border-t border-[hsl(216_44%_24%)] px-4 py-3 space-y-2">
                  <div className="flex justify-between">
                    <span className="text-white font-semibold text-sm">Counted Total</span>
                    <span className="text-white font-bold text-lg tabular-nums">LKR {actualCash.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[hsl(215_20%_65%)]">Expected Cash (Float + Cash Sales)</span>
                    <span className="text-[hsl(215_20%_65%)] tabular-nums">LKR {expectedCash.toLocaleString()}</span>
                  </div>
                  <div className={`flex justify-between text-sm font-semibold ${
                    difference === 0 ? "text-[hsl(142_71%_45%)]" : "text-red-400"
                  }`}>
                    <span className="flex items-center gap-1">
                      {difference !== 0 && <AlertTriangle size={14} />}
                      Difference
                    </span>
                    <span className="tabular-nums">
                      {difference === 0 ? "✓ Balanced" : `${difference > 0 ? "+" : ""}LKR ${difference.toLocaleString()}`}
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-[hsl(210_55%_45%)] to-[hsl(216_58%_35%)] text-white font-semibold text-sm hover:shadow-[0_0_20px_hsl(210_55%_45%/0.3)] transition-all"
              >
                Continue to Summary →
              </button>
            </motion.div>
          )}

          {/* STEP 2: Shift Summary */}
          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="text-white text-lg font-bold mb-1">Shift Summary</h2>
              <p className="text-[hsl(215_20%_65%)] text-sm mb-4">Review your shift details</p>

              <div className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] p-4 space-y-3">
                {[
                  { label: "Shift Duration", value: "8h 32m" },
                  { label: "Opening Float", value: `LKR ${openingFloat.toLocaleString()}` },
                  { label: "Total Sales", value: `LKR ${shift.totalSales.toLocaleString()}`, bold: true },
                  { label: "Cash Sales", value: `LKR ${shift.cashSales.toLocaleString()}` },
                  { label: "Card Sales", value: `LKR ${shift.cardSales.toLocaleString()}` },
                  { label: "Mobile Payments", value: `LKR ${shift.mobileSales.toLocaleString()}` },
                  { label: "Bank Transfers", value: `LKR ${shift.bankSales.toLocaleString()}` },
                  { label: "Split Payments", value: `LKR ${shift.splitSales.toLocaleString()}` },
                ].map((row, i) => (
                  <div key={i} className={`flex justify-between text-sm ${i === 2 ? "border-t border-b border-[hsl(216_44%_24%)] py-2" : ""}`}>
                    <span className="text-[hsl(215_20%_65%)]">{row.label}</span>
                    <span className={`tabular-nums ${row.bold ? "text-white font-bold text-base" : "text-white"}`}>{row.value}</span>
                  </div>
                ))}

                <div className="border-t border-[hsl(216_44%_24%)] pt-3 space-y-2">
                  {[
                    { label: "Total Invoices", value: String(shift.invoiceCount) },
                    { label: "Items Sold", value: String(shift.itemsSold) },
                    { label: "Discounts Given", value: `LKR ${shift.discountsGiven.toLocaleString()}` },
                    { label: "Avg. Order Value", value: `LKR ${shift.avgOrderValue.toLocaleString()}` },
                  ].map((row, i) => (
                    <div key={i} className="flex justify-between text-sm">
                      <span className="text-[hsl(215_20%_65%)]">{row.label}</span>
                      <span className="text-white tabular-nums">{row.value}</span>
                    </div>
                  ))}
                </div>

                {/* Cash count summary */}
                <div className={`border-t border-[hsl(216_44%_24%)] pt-3 flex justify-between text-sm font-semibold ${
                  difference === 0 ? "text-[hsl(142_71%_45%)]" : "text-red-400"
                }`}>
                  <span>Cash Difference</span>
                  <span>{difference === 0 ? "✓ Balanced" : `${difference > 0 ? "+" : ""}LKR ${difference.toLocaleString()}`}</span>
                </div>
              </div>

              {/* Held orders warning */}
              <div className="mt-3 bg-[hsl(38_92%_50%)]/10 border border-[hsl(38_92%_50%)]/20 rounded-xl p-3 flex items-center gap-3">
                <AlertTriangle size={18} className="text-[hsl(38_92%_50%)] shrink-0" />
                <p className="text-[hsl(38_92%_50%)] text-xs">You have 0 held orders remaining. All clear!</p>
              </div>

              <button
                onClick={() => setStep(3)}
                className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-[hsl(210_55%_45%)] to-[hsl(216_58%_35%)] text-white font-semibold text-sm hover:shadow-[0_0_20px_hsl(210_55%_45%/0.3)] transition-all"
              >
                Continue to Confirm →
              </button>
            </motion.div>
          )}

          {/* STEP 3: Confirm & Close */}
          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <h2 className="text-white text-lg font-bold mb-1">Confirm & Close</h2>
              <p className="text-[hsl(215_20%_65%)] text-sm mb-4">Add any notes for your manager</p>

              <div className="space-y-4">
                <div>
                  <label className="text-white text-sm font-medium mb-2 block">Notes for Manager</label>
                  <textarea
                    value={managerNotes}
                    onChange={(e) => setManagerNotes(e.target.value)}
                    placeholder="Anything to report about today's shift..."
                    rows={3}
                    className="w-full bg-[hsl(219_38%_18%)] border border-[hsl(216_44%_24%)] rounded-xl px-4 py-3 text-sm text-white placeholder-[hsl(215_20%_50%)] focus:outline-none focus:border-[hsl(210_55%_45%)]/50 resize-none"
                  />
                </div>

                <div>
                  <label className="text-white text-sm font-medium mb-2 block">Any issues to report? (optional)</label>
                  <textarea
                    value={issues}
                    onChange={(e) => setIssues(e.target.value)}
                    placeholder="Equipment problems, customer complaints, etc."
                    rows={2}
                    className="w-full bg-[hsl(219_38%_18%)] border border-[hsl(216_44%_24%)] rounded-xl px-4 py-3 text-sm text-white placeholder-[hsl(215_20%_50%)] focus:outline-none focus:border-[hsl(210_55%_45%)]/50 resize-none"
                  />
                </div>

                <button
                  onClick={() => setStep(4)}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[hsl(210_55%_45%)] to-[hsl(216_58%_35%)] text-white font-semibold text-sm hover:shadow-[0_0_20px_hsl(210_55%_45%/0.3)] transition-all"
                >
                  Close Register & End Shift →
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 4: Done */}
          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center pt-8">
              {/* Checkmark animation */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="w-20 h-20 rounded-full bg-[hsl(142_71%_45%)] flex items-center justify-center mx-auto mb-4"
              >
                <Check size={36} className="text-white" />
              </motion.div>

              <h2 className="text-white text-2xl font-bold mb-2">Shift Closed Successfully</h2>
              <p className="text-[hsl(215_20%_65%)] text-sm mb-6">Your shift report has been generated.</p>

              {/* Printable summary */}
              <div className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] p-4 text-left space-y-2 mb-6">
                <h3 className="text-white font-semibold text-sm mb-3">Shift Report Summary</h3>
                {[
                  { label: "Cashier", value: "Nimal Perera" },
                  { label: "Branch", value: "Branch 01 — Colombo" },
                  { label: "Total Sales", value: `LKR ${shift.totalSales.toLocaleString()}` },
                  { label: "Invoices", value: String(shift.invoiceCount) },
                  { label: "Cash Counted", value: `LKR ${actualCash.toLocaleString()}` },
                  { label: "Difference", value: difference === 0 ? "✓ Balanced" : `LKR ${difference.toLocaleString()}` },
                ].map((row, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-[hsl(215_20%_65%)]">{row.label}</span>
                    <span className="text-white tabular-nums">{row.value}</span>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => window.print()}
                  className="flex-1 py-3 rounded-xl border border-[hsl(216_44%_24%)] text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-[hsl(219_38%_18%)] transition-colors"
                >
                  <Printer size={16} /> Print Report
                </button>
                <button
                  onClick={() => navigate("/")}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[hsl(210_55%_45%)] to-[hsl(216_58%_35%)] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:shadow-[0_0_20px_hsl(210_55%_45%/0.3)] transition-all"
                >
                  <LogOut size={16} /> Go to Login
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default ShiftClose;
