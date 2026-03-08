import { useState } from "react";
import { Upload, Monitor, Moon, Sun, Check } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";
import { toast } from "sonner";

type ThemeMode = "dark" | "light" | "system";

const GeneralSettings = () => {
  const [shopName, setShopName] = useState("POSSystem.lk");
  const [currency, setCurrency] = useState("LKR");
  const [timezone, setTimezone] = useState("Asia/Colombo");
  const [receiptHeader, setReceiptHeader] = useState("POSSystem.lk — Premium Supplements\nNo. 45, Galle Road, Colombo 03\nTel: 011-2345678");
  const [receiptFooter, setReceiptFooter] = useState("Thank you for shopping with us!\nExchange within 7 days with receipt.\nFollow us @possystem.lk");

  const { mode, setMode } = useTheme();

  const handleSave = () => toast.success("General settings saved");

  const themeOptions: { id: ThemeMode; label: string; icon: typeof Moon; description: string }[] = [
    { id: "dark", label: "Dark", icon: Moon, description: "Dark backgrounds with light text" },
    { id: "light", label: "Light", icon: Sun, description: "Light backgrounds with dark text" },
    { id: "system", label: "System", icon: Monitor, description: "Follow your OS preference" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-pos-text text-lg font-bold">General Settings</h2>
        <p className="text-pos-muted text-sm">Configure your store basics</p>
      </div>

      {/* Appearance Card */}
      <div className="bg-pos-card rounded-xl border border-pos-border p-6 space-y-4 dark:shadow-none shadow-sm">
        <div>
          <h3 className="text-pos-text font-semibold text-sm">Appearance</h3>
          <p className="text-pos-muted text-xs mt-0.5">Choose your preferred theme</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {themeOptions.map((opt) => {
            const isSelected = mode === opt.id;
            return (
              <button
                key={opt.id}
                onClick={() => setMode(opt.id)}
                className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all ${
                  isSelected
                    ? "border-pos-accent bg-pos-accent/10"
                    : "border-pos-border hover:border-pos-accent/40 bg-pos-input"
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 rounded-full bg-pos-accent flex items-center justify-center">
                    <Check size={12} className="text-white" />
                  </div>
                )}
                {/* Mini preview */}
                <div className={`w-full h-16 rounded-lg overflow-hidden border ${
                  opt.id === "dark" ? "bg-[hsl(220_40%_6%)] border-[hsl(216_44%_24%)]" :
                  opt.id === "light" ? "bg-[hsl(210_25%_95%)] border-[hsl(216_18%_82%)]" :
                  "bg-gradient-to-r from-[hsl(220_40%_6%)] to-[hsl(210_25%_95%)] border-[hsl(216_18%_82%)]"
                }`}>
                  <div className={`h-3 ${
                    opt.id === "dark" ? "bg-[hsl(219_38%_18%)]" :
                    opt.id === "light" ? "bg-white" :
                    "bg-gradient-to-r from-[hsl(219_38%_18%)] to-white"
                  }`} />
                  <div className="flex gap-1 p-1.5">
                    <div className={`w-4 h-4 rounded ${
                      opt.id === "dark" ? "bg-[hsl(219_38%_18%)]" :
                      opt.id === "light" ? "bg-white border border-[hsl(216_18%_82%)]" :
                      "bg-[hsl(210_20%_93%)]"
                    }`} />
                    <div className="flex-1 space-y-0.5">
                      <div className={`h-1.5 rounded w-3/4 ${
                        opt.id === "dark" ? "bg-[hsl(215_20%_35%)]" :
                        opt.id === "light" ? "bg-[hsl(216_18%_82%)]" :
                        "bg-[hsl(216_18%_82%)]"
                      }`} />
                      <div className={`h-1 rounded w-1/2 ${
                        opt.id === "dark" ? "bg-[hsl(215_20%_25%)]" :
                        opt.id === "light" ? "bg-[hsl(216_18%_88%)]" :
                        "bg-[hsl(216_18%_88%)]"
                      }`} />
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <opt.icon size={14} className="text-pos-text" />
                  <span className="text-pos-text text-sm font-medium">{opt.label}</span>
                </div>
                <p className="text-pos-muted text-[10px] text-center">{opt.description}</p>
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-pos-card rounded-xl border border-pos-border p-6 space-y-5 dark:shadow-none shadow-sm">
        <div>
          <label className="text-pos-muted text-xs mb-1 block">Shop Name</label>
          <input value={shopName} onChange={e => setShopName(e.target.value)} className="w-full bg-pos-input border border-pos-border rounded-lg px-3 py-2.5 text-pos-text text-sm focus:outline-none focus:border-pos-accent transition-colors" />
        </div>

        <div>
          <label className="text-pos-muted text-xs mb-1 block">Shop Logo</label>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pos-accent to-pos-accent-end flex items-center justify-center text-white font-bold text-lg shrink-0">
              POS
            </div>
            <div className="flex-1 border-2 border-dashed border-pos-border rounded-xl p-4 text-center hover:border-pos-accent/40 transition-colors cursor-pointer">
              <Upload size={20} className="mx-auto text-pos-text-secondary mb-1" />
              <p className="text-pos-muted text-xs">Drop logo here or click to browse</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-pos-muted text-xs mb-1 block">Currency</label>
            <select value={currency} onChange={e => setCurrency(e.target.value)} className="w-full bg-pos-input border border-pos-border rounded-lg px-3 py-2.5 text-pos-text text-sm focus:outline-none focus:border-pos-accent">
              <option value="LKR">LKR — Sri Lankan Rupee</option>
              <option value="USD">USD — US Dollar</option>
              <option value="EUR">EUR — Euro</option>
              <option value="GBP">GBP — British Pound</option>
            </select>
          </div>
          <div>
            <label className="text-pos-muted text-xs mb-1 block">Timezone</label>
            <select value={timezone} onChange={e => setTimezone(e.target.value)} className="w-full bg-pos-input border border-pos-border rounded-lg px-3 py-2.5 text-pos-text text-sm focus:outline-none focus:border-pos-accent">
              <option value="Asia/Colombo">Asia/Colombo (UTC+5:30)</option>
              <option value="Asia/Kolkata">Asia/Kolkata (UTC+5:30)</option>
              <option value="UTC">UTC (UTC+0)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-pos-muted text-xs mb-1 block">Receipt Header</label>
          <textarea value={receiptHeader} onChange={e => setReceiptHeader(e.target.value)} rows={3} className="w-full bg-pos-input border border-pos-border rounded-lg px-3 py-2.5 text-pos-text text-sm font-mono focus:outline-none focus:border-pos-accent resize-none" />
        </div>

        <div>
          <label className="text-pos-muted text-xs mb-1 block">Receipt Footer</label>
          <textarea value={receiptFooter} onChange={e => setReceiptFooter(e.target.value)} rows={3} className="w-full bg-pos-input border border-pos-border rounded-lg px-3 py-2.5 text-pos-text text-sm font-mono focus:outline-none focus:border-pos-accent resize-none" />
        </div>

        <div className="flex justify-end">
          <button onClick={handleSave} className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-pos-accent to-pos-accent-end text-white text-sm font-medium hover:opacity-90 transition-opacity glow-btn">
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default GeneralSettings;
