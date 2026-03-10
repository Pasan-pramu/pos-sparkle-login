import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Star, Gift } from "lucide-react";
import { toast } from "sonner";

const LoyaltyProgramSettings = () => {
  const [enabled, setEnabled] = useState(false);
  const [pointsPerLKR, setPointsPerLKR] = useState(100);
  const [minRedeem, setMinRedeem] = useState(500);
  const [pointsValue, setPointsValue] = useState(100);
  const [lkrValue, setLkrValue] = useState(10);
  const [expiryEnabled, setExpiryEnabled] = useState(true);
  const [expiryMonths, setExpiryMonths] = useState(12);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-lg font-bold">Loyalty Program</h2>
        <p className="text-pos-muted text-sm">Reward your customers with points</p>
      </div>

      {/* Master toggle */}
      <div className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-yellow-500/15 flex items-center justify-center">
              <Star size={20} className="text-yellow-400" />
            </div>
            <div>
              <h3 className="text-white text-sm font-semibold">Enable Loyalty Program</h3>
              <p className="text-pos-muted text-xs">Customers earn points on every purchase</p>
            </div>
          </div>
          <Switch checked={enabled} onCheckedChange={setEnabled} className="data-[state=checked]:bg-yellow-500" />
        </div>
      </div>

      {enabled && (
        <div className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-5 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-pos-muted text-xs mb-1 block">Points per LKR spent</label>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-gray-400 text-sm">1 point per</span>
                <input type="number" value={pointsPerLKR} onChange={e => setPointsPerLKR(Number(e.target.value))} className="w-20 sm:w-24 bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm text-center focus:outline-none focus:border-pos-accent tabular-nums" />
                <span className="text-gray-400 text-sm">LKR</span>
              </div>
            </div>
            <div>
              <label className="text-pos-muted text-xs mb-1 block">Minimum points to redeem</label>
              <input type="number" value={minRedeem} onChange={e => setMinRedeem(Number(e.target.value))} className="w-full bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-pos-accent tabular-nums" />
            </div>
            <div>
              <label className="text-pos-muted text-xs mb-1 block">Points value</label>
              <div className="flex items-center gap-2 flex-wrap">
                <input type="number" value={pointsValue} onChange={e => setPointsValue(Number(e.target.value))} className="w-16 sm:w-20 bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm text-center focus:outline-none focus:border-pos-accent tabular-nums" />
                <span className="text-gray-400 text-sm">points =</span>
                <span className="text-gray-400 text-sm">LKR</span>
                <input type="number" value={lkrValue} onChange={e => setLkrValue(Number(e.target.value))} className="w-16 sm:w-20 bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm text-center focus:outline-none focus:border-pos-accent tabular-nums" />
              </div>
            </div>
            <div>
              <label className="text-pos-muted text-xs mb-1 block">Points expiry</label>
              <div className="flex items-center gap-3">
                <Switch checked={expiryEnabled} onCheckedChange={setExpiryEnabled} className="data-[state=checked]:bg-pos-accent" />
                {expiryEnabled && (
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400 text-sm">Expire after</span>
                    <input type="number" value={expiryMonths} onChange={e => setExpiryMonths(Number(e.target.value))} className="w-16 bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-2 py-2 text-white text-sm text-center focus:outline-none focus:border-pos-accent tabular-nums" />
                    <span className="text-gray-400 text-sm">months</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Preview */}
          <div>
            <label className="text-pos-muted text-xs mb-2 block">Cashier View Preview</label>
            <div className="bg-[hsl(220_40%_8%)] rounded-xl border border-[hsl(216_44%_24%)] p-4 max-w-sm">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-yellow-500/15 flex items-center justify-center">
                  <Gift size={16} className="text-yellow-400" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Kamal Senanayake</p>
                  <p className="text-yellow-400 text-xs">⭐ 1,250 points available</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs bg-yellow-500/10 rounded-lg px-3 py-2 border border-yellow-500/20">
                <span className="text-yellow-300/80">This order earns</span>
                <span className="text-yellow-400 font-semibold">+185 points</span>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button onClick={() => toast.success("Loyalty settings saved")} className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-pos-accent to-pos-accent-end text-white text-sm font-medium hover:opacity-90 transition-opacity glow-btn">
              Save Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoyaltyProgramSettings;
