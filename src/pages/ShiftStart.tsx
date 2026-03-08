import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ChevronDown, ChevronUp, Clock, DollarSign, FileText, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { MOCK_LAST_SHIFT } from "@/data/shiftData";

const PRESETS = [5000, 10000, 20000];

const ShiftStart = () => {
  const navigate = useNavigate();
  const [clock, setClock] = useState(new Date());
  const [openingFloat, setOpeningFloat] = useState<number>(0);
  const [customMode, setCustomMode] = useState(false);
  const [notes, setNotes] = useState("");
  const [showLastShift, setShowLastShift] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  const handlePreset = (val: number) => {
    setOpeningFloat(val);
    setCustomMode(false);
  };

  const handleStart = () => {
    navigate("/pos");
  };

  const last = MOCK_LAST_SHIFT;

  return (
    <div className="min-h-screen bg-[hsl(220_40%_4%)] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        {/* Branch color banner */}
        <div className="h-2 rounded-t-2xl bg-gradient-to-r from-red-500 via-red-400 to-red-600" />

        <div className="bg-[hsl(219_38%_18%)] rounded-b-2xl border border-[hsl(216_44%_24%)] border-t-0 overflow-hidden">
          {/* Header */}
          <div className="p-6 pb-4 text-center">
            {/* Avatar */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[hsl(210_55%_45%)] to-[hsl(216_58%_26%)] flex items-center justify-center text-white text-xl font-bold mx-auto mb-3">
              NP
            </div>
            <h1 className="text-white text-xl font-bold">Start Your Shift</h1>
            <p className="text-[hsl(215_20%_65%)] text-sm mt-1">Nimal Perera</p>

            {/* Branch badge */}
            <span className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full bg-red-500/15 text-red-400 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              Branch 01 — Colombo
            </span>

            {/* Live clock */}
            <div className="mt-4 text-center">
              <p className="text-[hsl(215_20%_65%)] text-xs">
                {clock.toLocaleDateString("en-LK", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
              </p>
              <p className="text-white text-3xl font-mono font-bold tabular-nums mt-1">
                {clock.toLocaleTimeString("en-LK", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
              </p>
            </div>
          </div>

          {/* Opening Float */}
          <div className="px-6 pb-4">
            <div className="bg-[hsl(220_40%_11%)] rounded-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <DollarSign size={16} className="text-[hsl(210_55%_45%)]" />
                <h3 className="text-white text-sm font-semibold">Opening Float</h3>
              </div>
              <p className="text-[hsl(215_20%_65%)] text-xs mb-3">Enter the cash in the drawer to start your shift</p>

              {/* Amount display */}
              <div className="bg-[hsl(219_38%_14%)] rounded-lg p-3 mb-3 text-center border border-[hsl(216_44%_24%)]">
                <span className="text-[hsl(215_20%_65%)] text-sm">LKR</span>
                {customMode ? (
                  <input
                    type="number"
                    value={openingFloat || ""}
                    onChange={(e) => setOpeningFloat(Number(e.target.value) || 0)}
                    className="bg-transparent text-white text-3xl font-bold text-center w-full focus:outline-none tabular-nums"
                    autoFocus
                    placeholder="0"
                  />
                ) : (
                  <p className="text-white text-3xl font-bold tabular-nums">{openingFloat.toLocaleString()}</p>
                )}
              </div>

              {/* Preset buttons */}
              <div className="grid grid-cols-4 gap-2">
                {PRESETS.map((val) => (
                  <button
                    key={val}
                    onClick={() => handlePreset(val)}
                    className={`py-2 rounded-lg text-xs font-medium transition-all ${
                      openingFloat === val && !customMode
                        ? "bg-[hsl(210_55%_45%)] text-white"
                        : "bg-[hsl(219_38%_14%)] text-[hsl(215_20%_65%)] hover:bg-[hsl(219_38%_22%)] hover:text-white border border-[hsl(216_44%_24%)]"
                    }`}
                  >
                    {(val / 1000).toFixed(0)}K
                  </button>
                ))}
                <button
                  onClick={() => { setCustomMode(true); setOpeningFloat(0); }}
                  className={`py-2 rounded-lg text-xs font-medium transition-all ${
                    customMode
                      ? "bg-[hsl(210_55%_45%)] text-white"
                      : "bg-[hsl(219_38%_14%)] text-[hsl(215_20%_65%)] hover:bg-[hsl(219_38%_22%)] hover:text-white border border-[hsl(216_44%_24%)]"
                  }`}
                >
                  Custom
                </button>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="px-6 pb-4">
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Notes (optional)"
              rows={2}
              className="w-full bg-[hsl(220_40%_11%)] border border-[hsl(216_44%_24%)] rounded-xl px-4 py-3 text-sm text-white placeholder-[hsl(215_20%_50%)] focus:outline-none focus:border-[hsl(210_55%_45%)]/50 resize-none"
            />
          </div>

          {/* Start button */}
          <div className="px-6 pb-4">
            <button
              onClick={handleStart}
              disabled={openingFloat <= 0}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[hsl(210_55%_45%)] to-[hsl(216_58%_35%)] text-white font-semibold text-sm transition-all hover:shadow-[0_0_20px_hsl(210_55%_45%/0.3)] disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Open Register & Start Shift →
            </button>
          </div>

          {/* Last shift collapsible */}
          <div className="border-t border-[hsl(216_44%_24%)]">
            <button
              onClick={() => setShowLastShift(!showLastShift)}
              className="w-full flex items-center justify-between px-6 py-3 text-sm text-[hsl(215_20%_65%)] hover:text-white transition-colors"
            >
              <span className="flex items-center gap-2">
                <Clock size={14} />
                Previous Shift Summary
              </span>
              {showLastShift ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>

            {showLastShift && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                className="px-6 pb-4"
              >
                <div className="bg-[hsl(220_40%_11%)] rounded-lg p-3 space-y-2 text-xs">
                  <div className="flex justify-between text-[hsl(215_20%_65%)]">
                    <span>Last shift</span>
                    <span className="text-white">{last.date}</span>
                  </div>
                  <div className="flex justify-between text-[hsl(215_20%_65%)]">
                    <span className="flex items-center gap-1"><DollarSign size={12} /> Sales</span>
                    <span className="text-white font-medium tabular-nums">LKR {last.totalSales.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[hsl(215_20%_65%)]">
                    <span className="flex items-center gap-1"><FileText size={12} /> Invoices</span>
                    <span className="text-white font-medium">{last.invoiceCount}</span>
                  </div>
                  <div className="flex justify-between text-[hsl(215_20%_65%)]">
                    <span className="flex items-center gap-1"><ShoppingCart size={12} /> Items Sold</span>
                    <span className="text-white font-medium">{last.itemsSold}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ShiftStart;
