import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Plus, MapPin, Phone, User } from "lucide-react";
import { toast } from "sonner";

interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  manager: string;
  color: string;
  active: boolean;
}

const presetColors = ["#E53935", "#1E88E5", "#43A047", "#F59E0B", "#9333EA", "#EC4899", "#14B8A6", "#F97316"];

const BranchesSettings = () => {
  const [branches, setBranches] = useState<Branch[]>([
    { id: "1", name: "Branch 01 — Colombo", address: "No. 45, Galle Road, Colombo 03", phone: "011-2345678", manager: "Kamal S.", color: "#E53935", active: true },
    { id: "2", name: "Branch 02 — Kandy", address: "No. 12, Peradeniya Road, Kandy", phone: "081-2234567", manager: "Dinesh R.", color: "#1E88E5", active: true },
    { id: "3", name: "Branch 03 — Galle", address: "No. 8, Church Street, Galle Fort", phone: "091-2345123", manager: "Sunil W.", color: "#43A047", active: true },
  ]);
  const [editingColor, setEditingColor] = useState<string | null>(null);
  const [customHex, setCustomHex] = useState("");

  const updateBranch = (id: string, updates: Partial<Branch>) => {
    setBranches(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-lg font-bold">Branch Management</h2>
        <p className="text-pos-muted text-sm">Configure your store locations</p>
      </div>

      <div className="space-y-4">
        {branches.map(branch => (
          <div key={branch.id} className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-5">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              {/* Color swatch */}
              <div className="relative shrink-0">
                <button
                  onClick={() => setEditingColor(editingColor === branch.id ? null : branch.id)}
                  className="w-14 h-14 rounded-full border-4 border-[hsl(216_44%_24%)] hover:scale-110 transition-transform"
                  style={{ backgroundColor: branch.color }}
                />
                {editingColor === branch.id && (
                  <div className="absolute top-16 left-0 z-20 bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-xl p-3 shadow-xl">
                    <div className="flex gap-2 mb-2">
                      {presetColors.map(c => (
                        <button
                          key={c}
                          onClick={() => { updateBranch(branch.id, { color: c }); setEditingColor(null); }}
                          className="w-7 h-7 rounded-full border-2 border-transparent hover:border-white transition-colors"
                          style={{ backgroundColor: c }}
                        />
                      ))}
                    </div>
                    <div className="flex gap-2">
                      <input
                        value={customHex}
                        onChange={e => setCustomHex(e.target.value)}
                        placeholder="#hex"
                        className="flex-1 bg-pos-card border border-[hsl(216_44%_24%)] rounded px-2 py-1 text-white text-xs font-mono w-20"
                      />
                      <button
                        onClick={() => { if (customHex.startsWith("#")) { updateBranch(branch.id, { color: customHex }); setEditingColor(null); } }}
                        className="px-2 py-1 text-xs bg-pos-accent/20 text-pos-accent rounded"
                      >
                        Set
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 space-y-2">
                <input
                  value={branch.name}
                  onChange={e => updateBranch(branch.id, { name: e.target.value })}
                  className="bg-transparent text-white font-semibold text-base focus:outline-none border-b border-transparent focus:border-pos-accent w-full"
                />
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-pos-muted text-xs">
                  <span className="flex items-center gap-1"><MapPin size={12} /> {branch.address}</span>
                  <span className="flex items-center gap-1"><Phone size={12} /> {branch.phone}</span>
                  <span className="flex items-center gap-1">
                    <User size={12} />
                    <span className="px-1.5 py-0.5 rounded bg-pos-accent/10 text-pos-accent text-[10px]">{branch.manager}</span>
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={() => toast.info("Edit branch details")}
                  className="px-3 py-1.5 rounded-lg border border-[hsl(216_44%_24%)] text-gray-400 text-xs hover:bg-[hsl(216_44%_24%)] hover:text-white transition-colors"
                >
                  Edit Branch
                </button>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-pos-muted">Active</span>
                  <Switch
                    checked={branch.active}
                    onCheckedChange={v => updateBranch(branch.id, { active: v })}
                    className="data-[state=checked]:bg-green-500"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}

        <button
          onClick={() => toast.info("Add branch feature")}
          className="w-full p-4 rounded-xl border-2 border-dashed border-[hsl(216_44%_24%)] text-pos-muted text-sm hover:border-pos-accent/40 hover:text-pos-accent transition-colors flex items-center justify-center gap-2"
        >
          <Plus size={16} /> Add Branch
        </button>
      </div>
    </div>
  );
};

export default BranchesSettings;
