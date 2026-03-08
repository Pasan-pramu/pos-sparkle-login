import { useState } from "react";
import { AlertTriangle, X } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { roleColors, type SystemUser } from "@/data/userAccountData";
import { toast } from "@/hooks/use-toast";

interface SuspendProps { open: boolean; user: SystemUser | null; onClose: () => void; }

export const SuspendModal = ({ open, user, onClose }: SuspendProps) => {
  if (!user) return null;
  return (
    <Dialog open={open} onOpenChange={v => !v && onClose()}>
      <DialogContent className="bg-[hsl(220_40%_8%)] border-[#EF4444]/30 text-white max-w-md">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#EF4444]/15 flex items-center justify-center">
              <AlertTriangle size={18} className="text-[#EF4444]" />
            </div>
            <div>
              <h3 className="text-white font-bold">Suspend {user.name}?</h3>
              <p className="text-xs text-gray-400">They will immediately lose all system access.</p>
            </div>
          </div>
          <div className="bg-[#EF4444]/5 border border-[#EF4444]/20 rounded-lg p-3 text-xs text-gray-300 space-y-1">
            <p>Any active POS sessions will be terminated.</p>
            <div className="flex gap-3 mt-2">
              <span>Role: <span className="font-medium" style={{ color: roleColors[user.role] }}>{user.role}</span></span>
              <span>Branch: <span className="text-white">{user.branch}</span></span>
            </div>
            <p>Last Active: <span className="text-white">{user.lastLogin || "Never"}</span></p>
          </div>
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={onClose} className="border-[hsl(216_44%_24%)] text-gray-300 bg-transparent text-xs">Cancel</Button>
            <Button onClick={() => { toast({ title: "User Suspended", description: `${user.name} has been suspended.` }); onClose(); }} className="bg-[#EF4444] hover:bg-[#DC2626] text-white text-xs">
              Suspend Account
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

interface DeleteProps { open: boolean; user: SystemUser | null; onClose: () => void; }

export const DeleteModal = ({ open, user, onClose }: DeleteProps) => {
  const [confirm, setConfirm] = useState("");
  if (!user) return null;
  return (
    <Dialog open={open} onOpenChange={v => { if (!v) { setConfirm(""); onClose(); } }}>
      <DialogContent className="bg-[hsl(220_40%_8%)] border-[#EF4444]/30 text-white max-w-md">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#EF4444]/15 flex items-center justify-center">
              <AlertTriangle size={18} className="text-[#EF4444]" />
            </div>
            <div>
              <h3 className="text-white font-bold">Delete {user.name}?</h3>
              <p className="text-xs text-gray-400">This cannot be undone.</p>
            </div>
          </div>
          <p className="text-xs text-gray-400">Their transaction history will be preserved but they cannot log in. Type <span className="text-white font-mono">{user.name}</span> to confirm.</p>
          <Input value={confirm} onChange={e => setConfirm(e.target.value)} placeholder="Type username to confirm" className="bg-[hsl(216_44%_16%)] border-[hsl(216_44%_24%)] text-white h-9 text-sm" />
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => { setConfirm(""); onClose(); }} className="border-[hsl(216_44%_24%)] text-gray-300 bg-transparent text-xs">Cancel</Button>
            <Button disabled={confirm !== user.name} onClick={() => { toast({ title: "User Deleted", description: `${user.name} has been removed.` }); setConfirm(""); onClose(); }} className="bg-[#EF4444] hover:bg-[#DC2626] text-white text-xs disabled:opacity-40">
              Delete Permanently
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

interface ResetProps { open: boolean; user: SystemUser | null; onClose: () => void; }

export const ResetPasswordModal = ({ open, user, onClose }: ResetProps) => {
  const [method, setMethod] = useState<string>("");
  const [newPass, setNewPass] = useState("");
  if (!user) return null;
  const methods = [
    { id: "whatsapp", label: "Send reset link via WhatsApp", icon: "📱" },
    { id: "email", label: "Send reset link via Email", icon: "📧" },
    { id: "manual", label: "Set password manually", icon: "🔑" },
  ];
  return (
    <Dialog open={open} onOpenChange={v => { if (!v) { setMethod(""); setNewPass(""); onClose(); } }}>
      <DialogContent className="bg-[hsl(220_40%_8%)] border-[hsl(216_44%_24%)] text-white max-w-md">
        <div className="space-y-4">
          <h3 className="text-white font-bold">Reset Password — {user.name}</h3>
          <div className="space-y-2">
            {methods.map(m => (
              <button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg text-sm transition-colors border ${method === m.id ? "border-[#2E75B6] bg-[#2E75B6]/10 text-white" : "border-[hsl(216_44%_24%)] bg-[hsl(216_44%_16%)] text-gray-300"}`}
              >
                <span>{m.icon}</span> {m.label}
              </button>
            ))}
          </div>
          {method === "manual" && (
            <div className="space-y-2">
              <Input value={newPass} onChange={e => setNewPass(e.target.value)} type="password" placeholder="New password" className="bg-[hsl(216_44%_16%)] border-[hsl(216_44%_24%)] text-white h-9 text-sm" />
              <Input type="password" placeholder="Confirm password" className="bg-[hsl(216_44%_16%)] border-[hsl(216_44%_24%)] text-white h-9 text-sm" />
            </div>
          )}
          <div className="flex gap-3 justify-end">
            <Button variant="outline" onClick={() => { setMethod(""); setNewPass(""); onClose(); }} className="border-[hsl(216_44%_24%)] text-gray-300 bg-transparent text-xs">Cancel</Button>
            <Button disabled={!method} onClick={() => { toast({ title: "Password Reset", description: method === "manual" ? "Password updated." : "Reset link sent." }); setMethod(""); setNewPass(""); onClose(); }} className="bg-[#2E75B6] hover:bg-[#2565A0] text-white text-xs">
              {method === "manual" ? "Update Password" : "Send Reset Link"}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
