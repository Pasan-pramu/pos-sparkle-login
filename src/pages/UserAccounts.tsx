import { useState } from "react";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import MobileBottomNav from "@/components/dashboard/MobileBottomNav";
import TopBar from "@/components/dashboard/TopBar";
import AddUserModal from "@/components/users/AddUserModal";
import { SuspendModal, DeleteModal, ResetPasswordModal } from "@/components/users/UserActionModals";
import { systemUsers, roleColors, branchList, type SystemUser } from "@/data/userAccountData";
import { Search, Plus, List, LayoutGrid, Shield, ShieldOff, MoreVertical, Zap } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const statusStyles: Record<string, { bg: string; text: string; label: string }> = {
  active: { bg: "#22C55E", text: "#22C55E", label: "Active" },
  suspended: { bg: "#EF4444", text: "#EF4444", label: "Suspended" },
  pending: { bg: "#F59E0B", text: "#F59E0B", label: "Pending Setup" },
};

const UserAccounts = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [branchFilter, setBranchFilter] = useState("All");
  const [viewMode, setViewMode] = useState<"table" | "branch">("table");
  const [addOpen, setAddOpen] = useState(false);
  const [suspendUser, setSuspendUser] = useState<SystemUser | null>(null);
  const [deleteUser, setDeleteUser] = useState<SystemUser | null>(null);
  const [resetUser, setResetUser] = useState<SystemUser | null>(null);

  const filtered = systemUsers.filter(u => {
    const ms = u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const mr = roleFilter === "All" || u.role === roleFilter;
    const mb = branchFilter === "All" || u.branch.includes(branchFilter);
    return ms && mr && mb;
  });

  const activeSessions = systemUsers.filter(u => u.activeSession);
  const stats = [
    { label: "Total Users", value: systemUsers.length, color: "#fff" },
    { label: "Active Now", value: activeSessions.length, color: "#22C55E", pulse: true },
    { label: "Suspended", value: systemUsers.filter(u => u.status === "suspended").length, color: "#EF4444" },
    { label: "Pending Setup", value: systemUsers.filter(u => u.status === "pending").length, color: "#F59E0B" },
  ];

  const branchGroups = [
    { header: "Main Admin", color: "#9333EA", users: filtered.filter(u => u.isOwner) },
    { header: "Branch 01 — Colombo", color: "#EF4444", users: filtered.filter(u => !u.isOwner && u.branch.includes("Colombo")) },
    { header: "Branch 02 — Kandy", color: "#2E75B6", users: filtered.filter(u => !u.isOwner && u.branch.includes("Kandy")) },
    { header: "Branch 03 — Galle", color: "#22C55E", users: filtered.filter(u => !u.isOwner && u.branch.includes("Galle")) },
    { header: "All Branches", color: "#14B8A6", users: filtered.filter(u => !u.isOwner && u.branch === "All Branches") },
  ];

  const renderUserRow = (user: SystemUser) => {
    const st = statusStyles[user.status];
    return (
      <tr key={user.id} className="border-t border-[hsl(216_44%_24%)] hover:bg-[hsl(216_44%_16%)] transition-colors">
        <td className="py-3 px-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0" style={{ backgroundColor: `${roleColors[user.role]}20`, color: roleColors[user.role] }}>
              {user.avatar}
            </div>
            <div className="min-w-0">
              <p className="text-white text-sm font-medium truncate">{user.name}{user.isOwner && <span className="text-[10px] text-gray-500 ml-1.5">(Owner)</span>}</p>
              <p className="text-gray-500 text-[11px] truncate">{user.email}</p>
            </div>
          </div>
        </td>
        <td className="py-3 px-4 hidden sm:table-cell">
          <span className="text-[10px] px-2.5 py-1 rounded-full font-semibold" style={{ backgroundColor: `${roleColors[user.role]}20`, color: roleColors[user.role] }}>
            {user.role}
          </span>
        </td>
        <td className="py-3 px-4 hidden md:table-cell">
          <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ backgroundColor: `${user.branchColor}15`, color: user.branchColor }}>
            {user.branch}
          </span>
        </td>
        <td className="py-3 px-4 text-xs text-gray-400 hidden lg:table-cell">
          {user.lastLogin ? user.lastLogin : <span className="text-[#EF4444]">Never</span>}
        </td>
        <td className="py-3 px-4">
          <span className="text-[10px] px-2.5 py-1 rounded-full font-semibold flex items-center gap-1.5 w-fit" style={{ backgroundColor: `${st.bg}15`, color: st.text }}>
            {user.status === "active" && <span className="w-1.5 h-1.5 rounded-full bg-[#22C55E] animate-pulse" />}
            {st.label}
          </span>
        </td>
        <td className="py-3 px-4 hidden md:table-cell">
          {user.twoFA ? <Shield size={14} className="text-[#22C55E]" /> : <ShieldOff size={14} className="text-gray-600" />}
        </td>
        <td className="py-3 px-4">
          {!user.isOwner && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="p-1.5 rounded-lg hover:bg-[hsl(220_40%_8%)] text-gray-400 hover:text-white transition-colors">
                  <MoreVertical size={14} />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-[hsl(220_40%_8%)] border-[hsl(216_44%_24%)] text-white">
                <DropdownMenuItem className="text-xs focus:bg-[hsl(216_44%_16%)]" onClick={() => {}}>Edit User</DropdownMenuItem>
                <DropdownMenuItem className="text-xs focus:bg-[hsl(216_44%_16%)]" onClick={() => user.status === "active" ? setSuspendUser(user) : null}>
                  {user.status === "active" ? "Suspend" : "Activate"}
                </DropdownMenuItem>
                <DropdownMenuItem className="text-xs focus:bg-[hsl(216_44%_16%)]" onClick={() => setResetUser(user)}>Reset Password</DropdownMenuItem>
                <DropdownMenuItem className="text-xs text-[#EF4444] focus:bg-[#EF4444]/10" onClick={() => setDeleteUser(user)}>Delete</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </td>
      </tr>
    );
  };

  const renderBranchCard = (user: SystemUser) => {
    const st = statusStyles[user.status];
    return (
      <div key={user.id} className="flex items-center gap-3 py-3 px-4 hover:bg-[hsl(216_44%_18%)] transition-colors rounded-lg">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0" style={{ backgroundColor: `${roleColors[user.role]}20`, color: roleColors[user.role] }}>
          {user.avatar}
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-white text-sm font-medium truncate">{user.name}</p>
          <p className="text-gray-500 text-[11px]">{user.email}</p>
        </div>
        <span className="text-[10px] px-2 py-0.5 rounded-full font-semibold shrink-0" style={{ backgroundColor: `${roleColors[user.role]}20`, color: roleColors[user.role] }}>{user.role}</span>
        <span className="text-[10px] px-2 py-0.5 rounded-full shrink-0" style={{ backgroundColor: `${st.bg}15`, color: st.text }}>{st.label}</span>
        {!user.isOwner && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-1 rounded text-gray-500 hover:text-white"><MoreVertical size={14} /></button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-[hsl(220_40%_8%)] border-[hsl(216_44%_24%)] text-white">
              <DropdownMenuItem className="text-xs focus:bg-[hsl(216_44%_16%)]" onClick={() => user.status === "active" ? setSuspendUser(user) : null}>{user.status === "active" ? "Suspend" : "Activate"}</DropdownMenuItem>
              <DropdownMenuItem className="text-xs focus:bg-[hsl(216_44%_16%)]" onClick={() => setResetUser(user)}>Reset Password</DropdownMenuItem>
              <DropdownMenuItem className="text-xs text-[#EF4444] focus:bg-[#EF4444]/10" onClick={() => setDeleteUser(user)}>Delete</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-[hsl(220_40%_6%)]">
      <div className="hidden md:block">
        <DashboardSidebar collapsed={sidebarCollapsed} onToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />
      </div>
      {mobileSidebarOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40 md:hidden" onClick={() => setMobileSidebarOpen(false)} />
          <div className="fixed inset-y-0 left-0 z-50 md:hidden">
            <DashboardSidebar collapsed={false} onToggle={() => setMobileSidebarOpen(false)} />
          </div>
        </>
      )}
      <div className="flex-1 flex flex-col min-h-screen pb-16 md:pb-0">
        <TopBar onToggleSidebar={() => setMobileSidebarOpen(true)} />
        <main className="flex-1 p-4 lg:p-6 overflow-y-auto space-y-5">
          {/* Header */}
          <div>
            <h1 className="text-white text-xl font-bold">User Accounts</h1>
            <p className="text-gray-400 text-sm">Manage system access across all branches</p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {stats.map(s => (
              <div key={s.label} className="bg-[hsl(216_44%_16%)] rounded-xl border border-[hsl(216_44%_24%)] p-4">
                <p className="text-gray-400 text-xs">{s.label}</p>
                <p className="text-2xl font-bold mt-1 flex items-center gap-2" style={{ color: s.color }}>
                  {s.value}
                  {s.pulse && <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />}
                </p>
              </div>
            ))}
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-3 items-start md:items-center justify-between">
            <div className="flex flex-wrap gap-2 items-center">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search users..." className="pl-9 bg-[hsl(220_40%_8%)] border-[hsl(216_44%_24%)] text-white h-9 text-sm w-[200px]" />
              </div>
              {["All", "Admin", "Manager", "Cashier", "Accountant"].map(r => (
                <button key={r} onClick={() => setRoleFilter(r)} className={cn("px-3 py-1.5 rounded-full text-xs font-medium transition-colors", roleFilter === r ? "bg-[#2E75B6] text-white" : "bg-[hsl(220_40%_8%)] text-gray-400 border border-[hsl(216_44%_24%)]")}>
                  {r}
                </button>
              ))}
              <select value={branchFilter} onChange={e => setBranchFilter(e.target.value)} className="bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] text-gray-300 text-xs rounded-lg px-3 py-1.5">
                <option value="All">All Branches</option>
                <option value="Colombo">Colombo</option>
                <option value="Kandy">Kandy</option>
                <option value="Galle">Galle</option>
              </select>
            </div>
            <div className="flex gap-2 items-center">
              <div className="flex bg-[hsl(220_40%_8%)] rounded-lg border border-[hsl(216_44%_24%)] p-0.5">
                <button onClick={() => setViewMode("table")} className={cn("p-1.5 rounded", viewMode === "table" ? "bg-[#2E75B6] text-white" : "text-gray-500")}>
                  <List size={14} />
                </button>
                <button onClick={() => setViewMode("branch")} className={cn("p-1.5 rounded", viewMode === "branch" ? "bg-[#2E75B6] text-white" : "text-gray-500")}>
                  <LayoutGrid size={14} />
                </button>
              </div>
              <Button onClick={() => setAddOpen(true)} className="bg-[#2E75B6] hover:bg-[#2565A0] text-white text-xs gap-1.5 h-9">
                <Plus size={14} /> Add User
              </Button>
            </div>
          </div>

          {/* Table View */}
          {viewMode === "table" && (
            <div className="overflow-x-auto rounded-xl border border-[hsl(216_44%_24%)]">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[hsl(216_44%_20%)]">
                    <th className="text-left py-3 px-4 text-gray-400 font-semibold text-xs uppercase tracking-wider">User</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-semibold text-xs uppercase tracking-wider hidden sm:table-cell">Role</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-semibold text-xs uppercase tracking-wider hidden md:table-cell">Branch</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-semibold text-xs uppercase tracking-wider hidden lg:table-cell">Last Login</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-semibold text-xs uppercase tracking-wider">Status</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-semibold text-xs uppercase tracking-wider hidden md:table-cell">2FA</th>
                    <th className="text-left py-3 px-4 text-gray-400 font-semibold text-xs uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody>{filtered.map(renderUserRow)}</tbody>
              </table>
            </div>
          )}

          {/* Branch Grouping View */}
          {viewMode === "branch" && (
            <div className="space-y-4">
              {branchGroups.filter(g => g.users.length > 0).map(group => (
                <div key={group.header} className="bg-[hsl(216_44%_16%)] rounded-xl border border-[hsl(216_44%_24%)] overflow-hidden">
                  <div className="px-4 py-3 flex items-center gap-2" style={{ backgroundColor: `${group.color}10`, borderBottom: `1px solid ${group.color}30` }}>
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: group.color }} />
                    <h3 className="text-sm font-bold" style={{ color: group.color }}>{group.header}</h3>
                    <span className="text-[10px] text-gray-500 ml-auto">{group.users.length} user(s)</span>
                  </div>
                  <div className="divide-y divide-[hsl(216_44%_24%)]">
                    {group.users.map(renderBranchCard)}
                  </div>
                  {!group.header.includes("Admin") && !group.header.includes("All") && (
                    <button onClick={() => setAddOpen(true)} className="w-full text-center py-2.5 text-xs text-[#2E75B6] hover:bg-[hsl(216_44%_18%)] transition-colors">
                      + Add User to this Branch
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Active Sessions */}
          {activeSessions.length > 0 && (
            <div className="bg-[hsl(216_44%_16%)] rounded-xl border border-[hsl(216_44%_24%)] p-5">
              <div className="flex items-center gap-2 mb-4">
                <Zap size={14} className="text-[#22C55E]" />
                <h3 className="text-white text-sm font-bold">Currently Active Sessions</h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#22C55E]/15 text-[#22C55E] font-semibold">{activeSessions.length}</span>
              </div>
              <div className="space-y-2">
                {activeSessions.map(u => (
                  <div key={u.id} className="flex items-center gap-3 py-2 px-3 rounded-lg bg-[hsl(220_40%_8%)]">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold" style={{ backgroundColor: `${roleColors[u.role]}20`, color: roleColors[u.role] }}>
                      {u.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-xs font-medium">{u.name}</p>
                      <p className="text-gray-500 text-[10px]">{u.branch}</p>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#2E75B6]/15 text-[#2E75B6] shrink-0">
                      {u.activeSession?.device}
                    </span>
                    <span className="text-[10px] text-gray-500 shrink-0">{u.activeSession?.lastActivity}</span>
                    {!u.isOwner && (
                      <button className="text-[10px] px-2 py-1 rounded bg-[#EF4444]/10 text-[#EF4444] hover:bg-[#EF4444]/20 transition-colors shrink-0">
                        Force Logout
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
      <MobileBottomNav />
      <AddUserModal open={addOpen} onClose={() => setAddOpen(false)} />
      <SuspendModal open={!!suspendUser} user={suspendUser} onClose={() => setSuspendUser(null)} />
      <DeleteModal open={!!deleteUser} user={deleteUser} onClose={() => setDeleteUser(null)} />
      <ResetPasswordModal open={!!resetUser} user={resetUser} onClose={() => setResetUser(null)} />
    </div>
  );
};

export default UserAccounts;
