import { useState } from "react";
import { Upload } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";

const GeneralSettings = () => {
  const [shopName, setShopName] = useState("POSSystem.lk");
  const [currency, setCurrency] = useState("LKR");
  const [timezone, setTimezone] = useState("Asia/Colombo");
  const [receiptHeader, setReceiptHeader] = useState("POSSystem.lk — Premium Supplements\nNo. 45, Galle Road, Colombo 03\nTel: 011-2345678");
  const [receiptFooter, setReceiptFooter] = useState("Thank you for shopping with us!\nExchange within 7 days with receipt.\nFollow us @possystem.lk");

  const handleSave = () => toast.success("General settings saved");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-lg font-bold">General Settings</h2>
        <p className="text-pos-muted text-sm">Configure your store basics</p>
      </div>

      <div className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-6 space-y-5">
        <div>
          <label className="text-pos-muted text-xs mb-1 block">Shop Name</label>
          <input value={shopName} onChange={e => setShopName(e.target.value)} className="w-full bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-pos-accent transition-colors" />
        </div>

        <div>
          <label className="text-pos-muted text-xs mb-1 block">Shop Logo</label>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pos-accent to-pos-accent-end flex items-center justify-center text-white font-bold text-lg shrink-0">
              POS
            </div>
            <div className="flex-1 border-2 border-dashed border-[hsl(216_44%_24%)] rounded-xl p-4 text-center hover:border-pos-accent/40 transition-colors cursor-pointer">
              <Upload size={20} className="mx-auto text-gray-500 mb-1" />
              <p className="text-pos-muted text-xs">Drop logo here or click to browse</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-pos-muted text-xs mb-1 block">Currency</label>
            <select value={currency} onChange={e => setCurrency(e.target.value)} className="w-full bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-pos-accent">
              <option value="LKR">LKR — Sri Lankan Rupee</option>
              <option value="USD">USD — US Dollar</option>
              <option value="EUR">EUR — Euro</option>
              <option value="GBP">GBP — British Pound</option>
            </select>
          </div>
          <div>
            <label className="text-pos-muted text-xs mb-1 block">Timezone</label>
            <select value={timezone} onChange={e => setTimezone(e.target.value)} className="w-full bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm focus:outline-none focus:border-pos-accent">
              <option value="Asia/Colombo">Asia/Colombo (UTC+5:30)</option>
              <option value="Asia/Kolkata">Asia/Kolkata (UTC+5:30)</option>
              <option value="UTC">UTC (UTC+0)</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-pos-muted text-xs mb-1 block">Receipt Header</label>
          <textarea value={receiptHeader} onChange={e => setReceiptHeader(e.target.value)} rows={3} className="w-full bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm font-mono focus:outline-none focus:border-pos-accent resize-none" />
        </div>

        <div>
          <label className="text-pos-muted text-xs mb-1 block">Receipt Footer</label>
          <textarea value={receiptFooter} onChange={e => setReceiptFooter(e.target.value)} rows={3} className="w-full bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm font-mono focus:outline-none focus:border-pos-accent resize-none" />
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
