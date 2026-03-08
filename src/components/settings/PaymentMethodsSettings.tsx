import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Banknote, CreditCard, Landmark, Smartphone, Building2, GitBranch } from "lucide-react";

const methods = [
  { id: "cash", label: "Cash", desc: "Accept cash payments with tender and change calculation", icon: Banknote, defaultOn: true },
  { id: "credit", label: "Credit Card", desc: "Visa, Mastercard, Amex via POS terminal", icon: CreditCard, defaultOn: true },
  { id: "debit", label: "Debit Card", desc: "Direct bank debit card payments", icon: Landmark, defaultOn: true },
  { id: "mobile", label: "Mobile Payment (QR)", desc: "FriMi, eZ Cash, and QR code payments", icon: Smartphone, defaultOn: true },
  { id: "bank", label: "Bank Transfer", desc: "Direct bank transfers and online payments", icon: Building2, defaultOn: false },
  { id: "split", label: "Split Payment", desc: "Allow customers to pay with multiple methods", icon: GitBranch, defaultOn: true },
];

const PaymentMethodsSettings = () => {
  const [enabled, setEnabled] = useState<Record<string, boolean>>(
    Object.fromEntries(methods.map(m => [m.id, m.defaultOn]))
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-white text-lg font-bold">Payment Methods</h2>
        <p className="text-pos-muted text-sm">Enable or disable payment methods at checkout</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {methods.map(method => (
          <div
            key={method.id}
            className={`bg-pos-card rounded-xl border p-5 transition-all ${
              enabled[method.id]
                ? "border-pos-accent/40 shadow-[0_0_15px_-5px_hsl(210_55%_45%/0.3)]"
                : "border-[hsl(216_44%_24%)]"
            }`}
          >
            <div className="flex items-start gap-4">
              <div className={`w-11 h-11 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                enabled[method.id] ? "bg-pos-accent/15 text-pos-accent" : "bg-[hsl(220_40%_8%)] text-gray-500"
              }`}>
                <method.icon size={22} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-white text-sm font-semibold">{method.label}</h3>
                <p className="text-pos-muted text-xs mt-0.5">{method.desc}</p>
              </div>
              <Switch
                checked={enabled[method.id]}
                onCheckedChange={v => setEnabled(prev => ({ ...prev, [method.id]: v }))}
                className="data-[state=checked]:bg-pos-accent shrink-0"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PaymentMethodsSettings;
