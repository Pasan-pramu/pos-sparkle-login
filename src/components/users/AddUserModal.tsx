import { useState } from "react";
import { X, Check, ChevronRight, Eye, EyeOff, Shield } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { roleColors, branchList, roleDescriptions } from "@/data/userAccountData";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

interface Props {
  open: boolean;
  onClose: () => void;
}

const roles = ["Admin", "Manager", "Cashier", "Accountant"] as const;
const steps = ["Account Details", "Role & Access", "Permission Override", "Confirmation"];

const AddUserModal = ({ open, onClose }: Props) => {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [autoPassword, setAutoPassword] = useState(true);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string>("");
  const [selectedBranch, setSelectedBranch] = useState<string>("");
  const [useDefaults, setUseDefaults] = useState(true);

  const reset = () => {
    setStep(0); setName(""); setEmail(""); setPhone("");
    setAutoPassword(true); setPassword(""); setSelectedRole(""); setSelectedBranch(""); setUseDefaults(true);
  };

  const handleClose = () => { reset(); onClose(); };

  const handleCreate = () => {
    toast({ title: "User Created", description: `${name} has been added as ${selectedRole}.` });
    handleClose();
  };

  const canNext = () => {
    if (step === 0) return name && email;
    if (step === 1) return selectedRole && (selectedRole === "Admin" || selectedRole === "Accountant" || selectedBranch);
    return true;
  };

  const getBranch = () => {
    if (selectedRole === "Admin" || selectedRole === "Accountant") return "All Branches";
    return selectedBranch;
  };

  const getPasswordStrength = () => {
    if (password.length < 6) return { label: "Weak", color: "#EF4444", width: "25%" };
    if (password.length < 10) return { label: "Fair", color: "#F59E0B", width: "50%" };
    if (/[A-Z]/.test(password) && /\d/.test(password) && password.length >= 10) return { label: "Strong", color: "#22C55E", width: "100%" };
    return { label: "Good", color: "#2E75B6", width: "75%" };
  };

  return (
    <Dialog open={open} onOpenChange={v => !v && handleClose()}>
      <DialogContent className="bg-[hsl(220_40%_8%)] border-[hsl(216_44%_24%)] text-white w-full h-full md:h-auto md:max-w-2xl md:max-h-[90vh] overflow-y-auto p-0 rounded-none md:rounded-lg">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-[hsl(216_44%_24%)]">
          <div>
            <h2 className="text-lg font-bold text-white">Add New User</h2>
            <p className="text-xs text-gray-400">Step {step + 1} of {steps.length} — {steps[step]}</p>
          </div>
        </div>

        {/* Step indicators */}
        <div className="flex items-center gap-1 px-5 pt-3">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-1 flex-1">
              <div className={cn(
                "h-1.5 rounded-full flex-1 transition-colors",
                i <= step ? "bg-[#2E75B6]" : "bg-[hsl(216_44%_24%)]"
              )} />
            </div>
          ))}
        </div>

        <div className="p-5 space-y-5">
          {/* Step 0: Account Details */}
          {step === 0 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs text-gray-400 mb-1.5 block">Full Name *</label>
                <Input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Saman Kumara" className="bg-[hsl(216_44%_16%)] border-[hsl(216_44%_24%)] text-white h-10" />
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1.5 block">Email Address (becomes login) *</label>
                <Input value={email} onChange={e => setEmail(e.target.value)} placeholder="e.g. saman@possystem.lk" type="email" className="bg-[hsl(216_44%_16%)] border-[hsl(216_44%_24%)] text-white h-10" />
              </div>
              <div>
                <label className="text-xs text-gray-400 mb-1.5 block">Phone Number</label>
                <Input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+94 7X XXX XXXX" className="bg-[hsl(216_44%_16%)] border-[hsl(216_44%_24%)] text-white h-10" />
              </div>
              <div className="bg-[hsl(216_44%_16%)] rounded-lg p-4 border border-[hsl(216_44%_24%)]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white">Auto-generate temporary password</span>
                  <Switch checked={autoPassword} onCheckedChange={setAutoPassword} />
                </div>
                {!autoPassword && (
                  <div className="mt-3 space-y-2">
                    <div className="relative">
                      <Input
                        value={password} onChange={e => setPassword(e.target.value)}
                        type={showPassword ? "text" : "password"} placeholder="Enter password"
                        className="bg-[hsl(220_40%_8%)] border-[hsl(216_44%_24%)] text-white h-10 pr-10"
                      />
                      <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
                        {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                    </div>
                    {password && (
                      <div>
                        <div className="h-1.5 rounded-full bg-[hsl(216_44%_24%)] overflow-hidden">
                          <div className="h-full rounded-full transition-all" style={{ width: getPasswordStrength().width, backgroundColor: getPasswordStrength().color }} />
                        </div>
                        <p className="text-[10px] mt-1" style={{ color: getPasswordStrength().color }}>{getPasswordStrength().label}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 1: Role & Access */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <label className="text-xs text-gray-400 mb-3 block">Select Role</label>
                <div className="grid grid-cols-2 gap-3">
                  {roles.map(role => (
                    <button
                      key={role}
                      onClick={() => { setSelectedRole(role); if (role === "Admin" || role === "Accountant") setSelectedBranch(""); }}
                      className={cn(
                        "rounded-xl p-4 text-left border-2 transition-all",
                        selectedRole === role
                          ? "border-opacity-100 bg-opacity-10"
                          : "border-[hsl(216_44%_24%)] bg-[hsl(216_44%_16%)] hover:bg-[hsl(216_44%_18%)]"
                      )}
                      style={selectedRole === role ? { borderColor: roleColors[role], backgroundColor: `${roleColors[role]}10` } : {}}
                    >
                      <span className="text-xs px-2.5 py-1 rounded-full font-bold" style={{ backgroundColor: `${roleColors[role]}20`, color: roleColors[role] }}>
                        {role}
                      </span>
                      <ul className="mt-3 space-y-1">
                        {roleDescriptions[role].map((d, i) => (
                          <li key={i} className="text-[11px] text-gray-400 flex items-start gap-1.5">
                            <Check size={10} className="shrink-0 mt-0.5" style={{ color: roleColors[role] }} />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </button>
                  ))}
                </div>
              </div>

              {selectedRole && (selectedRole === "Admin" || selectedRole === "Accountant") && (
                <div className="bg-[hsl(216_44%_16%)] rounded-lg p-4 border border-[hsl(216_44%_24%)] flex items-center gap-3">
                  <Shield size={16} style={{ color: roleColors[selectedRole] }} />
                  <p className="text-sm text-gray-300">{selectedRole}s have access to <span className="text-white font-medium">All Branches</span></p>
                </div>
              )}

              {selectedRole && selectedRole !== "Admin" && selectedRole !== "Accountant" && (
                <div>
                  <label className="text-xs text-gray-400 mb-3 block">Assign Branch</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {branchList.map(b => (
                      <button
                        key={b.name}
                        onClick={() => setSelectedBranch(b.name)}
                        className={cn(
                          "rounded-xl p-4 text-center border-2 transition-all",
                          selectedBranch === b.name ? "" : "border-[hsl(216_44%_24%)] bg-[hsl(216_44%_16%)]"
                        )}
                        style={selectedBranch === b.name ? { borderColor: b.color, backgroundColor: `${b.color}10` } : {}}
                      >
                        <div className="w-3 h-3 rounded-full mx-auto mb-2" style={{ backgroundColor: b.color }} />
                        <p className="text-xs text-white font-medium">{b.short}</p>
                        <p className="text-[10px] text-gray-500">Branch {b.name.split(" ")[1]}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Permission Override */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="bg-[hsl(216_44%_16%)] rounded-lg p-4 border border-[hsl(216_44%_24%)]">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-white font-medium">Use role defaults</p>
                    <p className="text-xs text-gray-400">This user will inherit all {selectedRole} permissions</p>
                  </div>
                  <Switch checked={useDefaults} onCheckedChange={setUseDefaults} />
                </div>
              </div>
              {!useDefaults && (
                <div className="bg-[hsl(220_40%_8%)] rounded-lg p-4 border border-[hsl(216_44%_24%)]">
                  <p className="text-xs text-gray-400">Custom permissions can be configured after creation in Settings → User Roles & Permissions → User Permissions tab.</p>
                </div>
              )}
            </div>
          )}

          {/* Step 3: Confirmation */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="bg-[hsl(216_44%_16%)] rounded-xl p-5 border border-[hsl(216_44%_24%)] space-y-4">
                <h3 className="text-sm font-semibold text-white">Account Summary</h3>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div><p className="text-[10px] text-gray-500 uppercase">Name</p><p className="text-white">{name}</p></div>
                  <div><p className="text-[10px] text-gray-500 uppercase">Email</p><p className="text-white">{email}</p></div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase">Role</p>
                    <span className="text-xs px-2.5 py-1 rounded-full font-bold" style={{ backgroundColor: `${roleColors[selectedRole]}20`, color: roleColors[selectedRole] }}>
                      {selectedRole}
                    </span>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase">Branch</p>
                    <p className="text-white text-xs">{getBranch()}</p>
                  </div>
                </div>
                <div className="bg-[hsl(220_40%_8%)] rounded-lg p-3 border border-[hsl(216_44%_24%)]">
                  <p className="text-xs text-gray-300">
                    📧 {autoPassword ? "A temporary password will be sent via WhatsApp/Email" : "Password set manually"}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-5 border-t border-[hsl(216_44%_24%)]">
          <Button variant="outline" onClick={step === 0 ? handleClose : () => setStep(step - 1)} className="border-[hsl(216_44%_24%)] text-gray-300 bg-transparent text-xs">
            {step === 0 ? "Cancel" : "Back"}
          </Button>
          {step < 3 ? (
            <Button onClick={() => setStep(step + 1)} disabled={!canNext()} className="bg-[#2E75B6] hover:bg-[#2565A0] text-white text-xs gap-1">
              Next <ChevronRight size={14} />
            </Button>
          ) : (
            <Button onClick={handleCreate} className="bg-[#22C55E] hover:bg-[#1EA34D] text-white text-xs">
              Create User Account →
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AddUserModal;
