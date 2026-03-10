import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Shield, Lock, Unlock, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

interface OverrideEntry {
  id: string;
  date: string;
  admin: string;
  invoice: string;
  branch: string;
  branchColor: string;
  reason: string;
}

const overrideLog: OverrideEntry[] = [
  { id: "1", date: "2026-03-08 14:32", admin: "Sahan Admin", invoice: "INV-2026-1847", branch: "Branch 01", branchColor: "#E53935", reason: "Customer complaint — wrong item billed" },
  { id: "2", date: "2026-03-07 09:15", admin: "Sahan Admin", invoice: "INV-2026-1802", branch: "Branch 02", branchColor: "#1E88E5", reason: "Price correction approved by manager" },
  { id: "3", date: "2026-03-05 16:48", admin: "Sahan Admin", invoice: "INV-2026-1756", branch: "Branch 01", branchColor: "#E53935", reason: "Duplicate entry removal" },
  { id: "4", date: "2026-03-04 11:22", admin: "Sahan Admin", invoice: "INV-2026-1701", branch: "Branch 03", branchColor: "#43A047", reason: "Warranty return — item swap" },
  { id: "5", date: "2026-03-02 08:05", admin: "Sahan Admin", invoice: "INV-2026-1650", branch: "Branch 02", branchColor: "#1E88E5", reason: "Tax rate adjustment" },
];

const InvoiceSecuritySettings = () => {
  const [autoLockEnabled, setAutoLockEnabled] = useState(true);
  const [lockHours, setLockHours] = useState(24);
  const [adminOverride, setAdminOverride] = useState(true);
  const [showConfirm, setShowConfirm] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-lg font-bold">Invoice Security</h2>
        <p className="text-pos-muted text-sm">Protect your revenue with invoice locking</p>
      </div>

      {/* Warning Banner */}
      <div className="bg-orange-500/10 border border-orange-500/30 rounded-xl p-4 flex items-start gap-3">
        <Shield size={22} className="text-orange-400 shrink-0 mt-0.5" />
        <div>
          <p className="text-orange-400 text-sm font-semibold">Fraud Protection Feature</p>
          <p className="text-orange-300/80 text-xs mt-1 leading-relaxed">
            Previously a cashier edited old invoices to steal money. This lock prevents that permanently.
            Once enabled, invoices become read-only after the configured time period.
          </p>
        </div>
      </div>

      {/* Main Toggle Card */}
      <div className="bg-pos-card rounded-xl border-l-4 border-orange-500 border-r border-t border-b border-r-[hsl(216_44%_24%)] border-t-[hsl(216_44%_24%)] border-b-[hsl(216_44%_24%)] p-6">
        <div className="flex flex-col md:flex-row md:items-center gap-5">
          <motion.div
            animate={{ rotate: autoLockEnabled ? 0 : 15 }}
            className="w-14 h-14 rounded-xl bg-orange-500/15 flex items-center justify-center shrink-0"
          >
            {autoLockEnabled ? (
              <Lock size={28} className="text-orange-400" />
            ) : (
              <Unlock size={28} className="text-gray-500" />
            )}
          </motion.div>
          <div className="flex-1">
            <h3 className="text-white text-lg font-bold">Invoice Auto-Lock</h3>
            <p className="text-pos-muted text-sm mt-0.5">Invoices become read-only after {lockHours} hours</p>
            <div className="mt-2">
              {autoLockEnabled ? (
                <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-green-500/15 text-green-400 border border-green-500/30 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" /> ACTIVE
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full bg-red-500/15 text-red-400 border border-red-500/30 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400" /> DISABLED
                </span>
              )}
            </div>
          </div>
          <Switch
            checked={autoLockEnabled}
            onCheckedChange={setAutoLockEnabled}
            className="scale-150 data-[state=checked]:bg-pos-accent"
          />
        </div>
        <p className="text-gray-500 text-xs mt-4 flex items-center gap-1.5">
          <Shield size={12} /> Only Admin can override locked invoices
        </p>
      </div>

      {/* Lock Duration */}
      <div className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-5">
        <label className="text-white text-sm font-medium mb-3 block">Lock Duration</label>
        <div className="flex items-center gap-3">
          <span className="text-pos-muted text-sm">Lock after:</span>
          <input
            type="number"
            value={lockHours}
            onChange={e => setLockHours(Number(e.target.value))}
            className="w-20 bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm text-center focus:outline-none focus:border-pos-accent tabular-nums"
          />
          <span className="text-pos-muted text-sm">hours</span>
        </div>
        {lockHours > 48 && (
          <p className="text-orange-400 text-xs mt-2 flex items-center gap-1.5">
            <AlertTriangle size={12} /> Setting above 48 hours may reduce fraud protection effectiveness
          </p>
        )}
      </div>

      {/* Admin Override Card */}
      <div className={`bg-pos-card rounded-xl border-2 p-5 transition-colors ${!adminOverride ? "border-red-500/50" : "border-[hsl(216_44%_24%)]"}`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-white text-sm font-semibold">Allow Admin Invoice Unlock</h3>
            <p className="text-pos-muted text-xs mt-0.5">
              {adminOverride
                ? "Admins can unlock and edit locked invoices with a logged reason"
                : "⚠ Nuclear option — NO ONE can edit locked invoices"}
            </p>
          </div>
          <Switch
            checked={adminOverride}
            onCheckedChange={v => {
              if (!v) setShowConfirm(true);
              else setAdminOverride(true);
            }}
            className={adminOverride ? "data-[state=checked]:bg-green-500" : ""}
          />
        </div>

        {/* Confirm modal */}
        {showConfirm && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 bg-red-500/10 border border-red-500/30 rounded-lg p-4"
          >
            <p className="text-red-400 text-sm font-semibold mb-1">⚠ Are you sure?</p>
            <p className="text-red-300/70 text-xs mb-3">This will prevent ALL users, including admins, from editing locked invoices. This action is irreversible for locked invoices.</p>
            <div className="flex gap-2">
              <button onClick={() => setShowConfirm(false)} className="px-3 py-1.5 rounded-lg border border-[hsl(216_44%_24%)] text-gray-400 text-xs hover:bg-[hsl(216_44%_24%)]">
                Cancel
              </button>
              <button onClick={() => { setAdminOverride(false); setShowConfirm(false); }} className="px-3 py-1.5 rounded-lg bg-red-500/20 text-red-400 text-xs border border-red-500/30 hover:bg-red-500/30">
                Confirm — Disable Override
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Override Log Table */}
      <div className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-[hsl(216_44%_24%)]">
          <h3 className="text-white text-sm font-semibold">Recent Lock Overrides</h3>
          <button className="text-pos-accent text-xs hover:underline">View Full Audit →</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-[hsl(216_44%_24%)]">
                <th className="text-left p-3 text-gray-300 font-medium">Date/Time</th>
                <th className="text-left p-3 text-gray-300 font-medium">Admin</th>
                <th className="text-left p-3 text-gray-300 font-medium">Invoice #</th>
                <th className="text-left p-3 text-gray-300 font-medium hidden md:table-cell">Branch</th>
                <th className="text-left p-3 text-gray-300 font-medium hidden sm:table-cell">Reason</th>
              </tr>
            </thead>
            <tbody>
              {overrideLog.map((entry, i) => (
                <tr key={entry.id} className={`border-b border-[hsl(216_44%_24%/0.3)] ${i % 2 === 0 ? "bg-pos-card" : "bg-[hsl(220_40%_8%)]"}`}>
                  <td className="p-3 text-pos-muted tabular-nums">{entry.date}</td>
                  <td className="p-3 text-white">{entry.admin}</td>
                  <td className="p-3 text-pos-accent font-mono">{entry.invoice}</td>
                  <td className="p-3 hidden md:table-cell">
                    <span className="inline-flex items-center gap-1.5 text-[10px] px-2 py-0.5 rounded-full" style={{ backgroundColor: `${entry.branchColor}20`, color: entry.branchColor, border: `1px solid ${entry.branchColor}30` }}>
                      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.branchColor }} />
                      {entry.branch}
                    </span>
                  </td>
                  <td className="p-3 text-gray-300 max-w-[200px] truncate hidden sm:table-cell">{entry.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default InvoiceSecuritySettings;
