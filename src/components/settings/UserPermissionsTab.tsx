
import { useState } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { permissionCategories, roleDefaults, userOverrides, type UserOverride } from "@/data/permissionData";
import { toast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

const roleColors: Record<string, string> = {
  Admin: "#9333EA", Manager: "#2E75B6", Cashier: "#F97316", Accountant: "#14B8A6",
};

const overrideExamples = [
  { user: "Cashier Priya", note: "Discounts OFF — she abused it before", color: "#F97316" },
  { user: "Manager Ashan", note: "View all branches ON — covers for other managers", color: "#2E75B6" },
];

const UserPermissionsTab = () => {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [selectedUser, setSelectedUser] = useState<UserOverride | null>(null);
  const [userOverrideState, setUserOverrideState] = useState<Record<string, "default" | "force_on" | "force_off">>({});

  const allPerms = permissionCategories.flatMap(c => c.permissions);
  const roles = ["All", "Admin", "Manager", "Cashier", "Accountant"];

  const filtered = userOverrides.filter(u => {
    const matchSearch = u.name.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === "All" || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  const openCustomize = (user: UserOverride) => {
    setSelectedUser(user);
    setUserOverrideState({ ...user.overrides });
  };

  const getRoleDefault = (role: string, permId: string) => {
    const rd = roleDefaults.find(r => r.role === role);
    return rd?.permissions[permId] ?? false;
  };

  const cycleOverride = (permId: string) => {
    setUserOverrideState(prev => {
      const current = prev[permId] || "default";
      const next = current === "default" ? "force_on" : current === "force_on" ? "force_off" : "default";
      const n = { ...prev };
      if (next === "default") delete n[permId];
      else n[permId] = next;
      return n;
    });
  };

  const getEffective = (role: string, permId: string): { value: boolean; overridden: boolean } => {
    const override = userOverrideState[permId];
    if (override === "force_on") return { value: true, overridden: true };
    if (override === "force_off") return { value: false, overridden: true };
    return { value: getRoleDefault(role, permId), overridden: false };
  };

  const getOverrideSummary = (user: UserOverride) => {
    const summary: { label: string; on: boolean; overridden: boolean }[] = [];
    const keyPerms = [
      { id: "pos_terminal", label: "POS" },
      { id: "apply_discounts", label: "Discounts" },
      { id: "view_sales", label: "Reports" },
      { id: "process_refunds", label: "Refunds" },
      { id: "manage_products", label: "Products" },
    ];
    keyPerms.forEach(kp => {
      const ov = user.overrides[kp.id];
      const roleDefault = getRoleDefault(user.role, kp.id);
      if (ov) {
        summary.push({ label: kp.label, on: ov === "force_on", overridden: true });
      } else {
        summary.push({ label: kp.label, on: roleDefault, overridden: false });
      }
    });
    return summary;
  };

  return (
    <div className="space-y-5">
      {/* Override examples */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {overrideExamples.map((ex, i) => (
          <div key={i} className="flex items-center gap-3 bg-[hsl(220_40%_8%)] rounded-lg px-4 py-3 border border-[hsl(216_44%_24%)]">
            <span className="text-lg">💡</span>
            <div>
              <p className="text-sm text-white font-medium">{ex.user}</p>
              <p className="text-xs text-gray-400">{ex.note}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <Input
            placeholder="Search users..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9 bg-[hsl(220_40%_8%)] border-[hsl(216_44%_24%)] text-white h-9 text-sm"
          />
        </div>
        <div className="flex gap-1.5 flex-wrap">
          {roles.map(r => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={cn(
                "px-3 py-1.5 rounded-full text-xs font-medium transition-colors",
                roleFilter === r
                  ? "bg-[#2E75B6] text-white"
                  : "bg-[hsl(220_40%_8%)] text-gray-400 hover:text-white border border-[hsl(216_44%_24%)]"
              )}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* User list */}
      <div className="space-y-3">
        {filtered.map(user => {
          const summary = getOverrideSummary(user);
          const hasOverrides = Object.keys(user.overrides).length > 0;
          return (
            <div
              key={user.id}
              className="bg-[hsl(216_44%_16%)] rounded-xl border border-[hsl(216_44%_24%)] p-4 flex flex-col sm:flex-row sm:items-center gap-4"
              style={{ borderLeftWidth: 4, borderLeftColor: roleColors[user.role] || "#666" }}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                  style={{ backgroundColor: `${roleColors[user.role]}20`, color: roleColors[user.role] }}
                >
                  {user.avatar}
                </div>
                <div className="min-w-0">
                  <p className="text-white text-sm font-medium truncate">{user.name}</p>
                  <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                    <span
                      className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
                      style={{ backgroundColor: `${roleColors[user.role]}20`, color: roleColors[user.role] }}
                    >
                      {user.role}
                    </span>
                    <span
                      className="text-[10px] px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: `${user.branchColor}15`, color: user.branchColor }}
                    >
                      {user.branch}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap flex-1">
                {summary.map(s => (
                  <span
                    key={s.label}
                    className={cn(
                      "text-[10px] px-2 py-0.5 rounded-full font-medium",
                      s.overridden
                        ? "bg-[#F59E0B]/15 text-[#F59E0B] border border-[#F59E0B]/30"
                        : s.on
                          ? "bg-[#22C55E]/10 text-[#22C55E]"
                          : "bg-[#EF4444]/10 text-[#EF4444]"
                    )}
                  >
                    {s.on ? "✅" : "❌"} {s.label}
                  </span>
                ))}
                {hasOverrides && (
                  <span className="text-[10px] text-[#F59E0B] ml-1">
                    {Object.keys(user.overrides).length} override(s)
                  </span>
                )}
              </div>
              <Button
                onClick={() => openCustomize(user)}
                variant="outline"
                size="sm"
                className="border-[hsl(216_44%_24%)] text-gray-300 hover:text-white bg-transparent shrink-0 text-xs"
              >
                Customize Permissions
              </Button>
            </div>
          );
        })}
      </div>

      {/* Customize modal */}
      <Dialog open={!!selectedUser} onOpenChange={open => !open && setSelectedUser(null)}>
        <DialogContent className="bg-[hsl(220_40%_8%)] border-[hsl(216_44%_24%)] text-white max-w-3xl max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-white">
              <span>Override Permissions for</span>
              {selectedUser && (
                <span
                  className="text-xs px-2.5 py-1 rounded-full font-bold"
                  style={{ backgroundColor: `${roleColors[selectedUser.role]}20`, color: roleColors[selectedUser.role] }}
                >
                  {selectedUser.name}
                </span>
              )}
            </DialogTitle>
          </DialogHeader>

          {selectedUser && (
            <div className="space-y-5 mt-2">
              {permissionCategories.map(cat => (
                <div key={cat.category}>
                  <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">{cat.category}</h4>
                  <div className="space-y-1.5">
                    {cat.permissions.map(perm => {
                      const roleDefault = getRoleDefault(selectedUser.role, perm.id);
                      const effective = getEffective(selectedUser.role, perm.id);
                      const overrideVal = userOverrideState[perm.id] || "default";

                      return (
                        <div
                          key={perm.id}
                          className={cn(
                            "flex items-center justify-between py-2 px-3 rounded-lg transition-colors",
                            effective.overridden ? "bg-[#F59E0B]/5 border border-[#F59E0B]/20" : "bg-[hsl(216_44%_16%)]"
                          )}
                        >
                          <div className="flex-1 min-w-0 mr-4">
                            <div className="flex items-center gap-2">
                              <p className="text-sm text-white">{perm.label}</p>
                              <span className={cn(
                                "text-[10px] px-1.5 py-0.5 rounded",
                                roleDefault ? "bg-[#22C55E]/10 text-[#22C55E]" : "bg-[#EF4444]/10 text-[#EF4444]"
                              )}>
                                Role: {roleDefault ? "ON" : "OFF"}
                              </span>
                            </div>
                            <p className="text-[11px] text-gray-500">{perm.description}</p>
                          </div>
                          <button
                            onClick={() => cycleOverride(perm.id)}
                            className={cn(
                              "text-[11px] px-3 py-1.5 rounded-full font-semibold transition-all shrink-0",
                              overrideVal === "default" && "bg-gray-700 text-gray-300",
                              overrideVal === "force_on" && "bg-[#22C55E]/20 text-[#22C55E] border border-[#22C55E]/40",
                              overrideVal === "force_off" && "bg-[#EF4444]/20 text-[#EF4444] border border-[#EF4444]/40",
                            )}
                          >
                            {overrideVal === "default" ? "Role Default" : overrideVal === "force_on" ? "Force ON" : "Force OFF"}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}

              <div className="flex gap-3 justify-end pt-3 border-t border-[hsl(216_44%_24%)]">
                <Button
                  variant="outline"
                  onClick={() => setUserOverrideState({})}
                  className="border-[hsl(216_44%_24%)] text-gray-300 bg-transparent text-xs"
                >
                  Reset to Role Default
                </Button>
                <Button
                  onClick={() => {
                    toast({ title: "Overrides Saved", description: `Permissions updated for ${selectedUser.name}.` });
                    setSelectedUser(null);
                  }}
                  className="bg-[#2E75B6] hover:bg-[#2565A0] text-white text-xs"
                >
                  Save Overrides
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default UserPermissionsTab;
