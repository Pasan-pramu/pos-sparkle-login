import { X } from "lucide-react";
import { useState } from "react";
import { COMMISSION_SETTINGS } from "@/data/payrollData";

interface Props {
  open: boolean;
  onClose: () => void;
}

const CommissionSettingsPanel = ({ open, onClose }: Props) => {
  const [settings, setSettings] = useState(COMMISSION_SETTINGS.map((s) => ({ ...s })));

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="relative w-full max-w-full md:max-w-md bg-[hsl(220_40%_8%)] border-l border-[hsl(216_44%_24%)] h-full overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-white text-lg font-bold">Commission Settings</h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <X size={20} />
            </button>
          </div>

          <div className="space-y-4">
            {settings.map((s, idx) => (
              <div key={s.role} className="bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] p-4">
                <label className="text-white text-sm font-semibold block mb-1">{s.role}</label>
                <p className="text-[hsl(215_20%_65%)] text-xs mb-3">{s.description}</p>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    step="0.1"
                    value={s.rate}
                    onChange={(e) => {
                      const updated = [...settings];
                      updated[idx] = { ...updated[idx], rate: Number(e.target.value) || 0 };
                      setSettings(updated);
                    }}
                    className="w-24 bg-[hsl(220_40%_11%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm tabular-nums focus:outline-none focus:border-[hsl(210_55%_45%)]/50"
                  />
                  <span className="text-[hsl(215_20%_65%)] text-sm">%</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 bg-[hsl(219_38%_18%)] rounded-xl border border-[hsl(216_44%_24%)] p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white text-sm font-semibold">Per-Employee Overrides</span>
              <span className="text-[hsl(38_92%_50%)] text-xs">Coming soon</span>
            </div>
            <p className="text-[hsl(215_20%_65%)] text-xs">Set custom commission rates for individual employees.</p>
          </div>

          <button className="w-full mt-6 py-3 rounded-xl bg-gradient-to-r from-[hsl(210_55%_45%)] to-[hsl(216_58%_35%)] text-white font-semibold text-sm hover:shadow-[0_0_20px_hsl(210_55%_45%/0.3)] transition-all">
            Save Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default CommissionSettingsPanel;
