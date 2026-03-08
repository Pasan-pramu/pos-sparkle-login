import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Bell, Package, FileText, UserPlus, BarChart3, ArrowLeftRight, Mail, MessageSquare, Smartphone } from "lucide-react";
import { toast } from "sonner";

const notifications = [
  { id: "low-stock", label: "Low Stock Alert", desc: "Get notified when product stock falls below threshold", icon: Package, hasThreshold: true },
  { id: "invoice-lock", label: "Invoice Lock Override Request", desc: "Alert when someone requests to unlock a locked invoice", icon: FileText },
  { id: "new-customer", label: "New Customer Registration", desc: "Notification when a new customer account is created", icon: UserPlus },
  { id: "daily-sales", label: "Daily Sales Summary", desc: "Receive a daily overview of all branch sales", icon: BarChart3, hasTime: true },
  { id: "transfer", label: "Transfer Order Updates", desc: "Updates on stock transfer status changes", icon: ArrowLeftRight },
];

const NotificationsSettings = () => {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    "low-stock": true,
    "invoice-lock": true,
    "new-customer": false,
    "daily-sales": true,
    "transfer": true,
  });
  const [threshold, setThreshold] = useState(5);
  const [summaryTime, setSummaryTime] = useState("18:00");
  const [channels, setChannels] = useState({ email: true, sms: false, whatsapp: true });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-lg font-bold">Notifications</h2>
        <p className="text-pos-muted text-sm">Configure alerts and notification preferences</p>
      </div>

      {/* Notification items */}
      <div className="space-y-3">
        {notifications.map(n => (
          <div key={n.id} className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-4">
            <div className="flex items-start gap-3">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${enabled[n.id] ? "bg-pos-accent/15 text-pos-accent" : "bg-[hsl(220_40%_8%)] text-gray-500"}`}>
                <n.icon size={18} />
              </div>
              <div className="flex-1">
                <h3 className="text-white text-sm font-medium">{n.label}</h3>
                <p className="text-pos-muted text-xs mt-0.5">{n.desc}</p>
                {enabled[n.id] && n.hasThreshold && (
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-gray-400 text-xs">Threshold:</span>
                    <input type="number" value={threshold} onChange={e => setThreshold(Number(e.target.value))} className="w-16 bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded px-2 py-1 text-white text-xs text-center focus:outline-none focus:border-pos-accent tabular-nums" />
                    <span className="text-gray-400 text-xs">units</span>
                  </div>
                )}
                {enabled[n.id] && n.hasTime && (
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-gray-400 text-xs">Send at:</span>
                    <input type="time" value={summaryTime} onChange={e => setSummaryTime(e.target.value)} className="bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded px-2 py-1 text-white text-xs focus:outline-none focus:border-pos-accent" />
                  </div>
                )}
              </div>
              <Switch checked={enabled[n.id]} onCheckedChange={v => setEnabled(prev => ({ ...prev, [n.id]: v }))} className="data-[state=checked]:bg-pos-accent shrink-0" />
            </div>
          </div>
        ))}
      </div>

      {/* Delivery channels */}
      <div className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] p-5">
        <h3 className="text-white text-sm font-semibold mb-3">Delivery Channels</h3>
        <div className="flex flex-wrap gap-4">
          {[
            { key: "email" as const, label: "Email", icon: Mail },
            { key: "sms" as const, label: "SMS", icon: Smartphone },
            { key: "whatsapp" as const, label: "WhatsApp", icon: MessageSquare },
          ].map(ch => (
            <div key={ch.key} className={`flex items-center gap-3 px-4 py-3 rounded-lg border transition-all ${channels[ch.key] ? "border-pos-accent/40 bg-pos-accent/5" : "border-[hsl(216_44%_24%)] bg-[hsl(220_40%_8%)]"}`}>
              <ch.icon size={16} className={channels[ch.key] ? "text-pos-accent" : "text-gray-500"} />
              <span className={`text-sm ${channels[ch.key] ? "text-white" : "text-gray-500"}`}>{ch.label}</span>
              <Switch checked={channels[ch.key]} onCheckedChange={v => setChannels(prev => ({ ...prev, [ch.key]: v }))} className="data-[state=checked]:bg-pos-accent" />
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-end">
        <button onClick={() => toast.success("Notification settings saved")} className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-pos-accent to-pos-accent-end text-white text-sm font-medium hover:opacity-90 transition-opacity glow-btn">
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default NotificationsSettings;
