import { useState } from "react";
import { Search, Download, Filter } from "lucide-react";

interface AuditEntry {
  id: string;
  date: string;
  user: string;
  role: string;
  roleColor: string;
  action: string;
  actionType: "create" | "view" | "edit" | "delete";
  details: string;
  ip: string;
  branch: string;
  branchColor: string;
}

const actionColors = {
  create: "bg-green-500/15 text-green-400 border-green-500/30",
  view: "bg-blue-500/15 text-blue-400 border-blue-500/30",
  edit: "bg-orange-500/15 text-orange-400 border-orange-500/30",
  delete: "bg-red-500/15 text-red-400 border-red-500/30",
};

const auditData: AuditEntry[] = [
  { id: "1", date: "2026-03-08 15:42", user: "Sahan Admin", role: "Admin", roleColor: "#9333EA", action: "Override Invoice Lock", actionType: "edit", details: "INV-2026-1847 unlocked for correction", ip: "192.168.1.10", branch: "Branch 01", branchColor: "#E53935" },
  { id: "2", date: "2026-03-08 14:18", user: "Kamal S.", role: "Manager", roleColor: "#2E75B6", action: "Create Transfer", actionType: "create", details: "TRF-006 Central → Branch 01", ip: "192.168.1.22", branch: "Branch 01", branchColor: "#E53935" },
  { id: "3", date: "2026-03-08 11:05", user: "Dinesh R.", role: "Cashier", roleColor: "#F97316", action: "Process Sale", actionType: "create", details: "INV-2026-1852 — LKR 24,500", ip: "192.168.2.15", branch: "Branch 02", branchColor: "#1E88E5" },
  { id: "4", date: "2026-03-08 10:30", user: "Sahan Admin", role: "Admin", roleColor: "#9333EA", action: "Delete Product", actionType: "delete", details: "Removed discontinued item SKU: BSN-NOXP", ip: "192.168.1.10", branch: "All", branchColor: "#6B7280" },
  { id: "5", date: "2026-03-08 09:15", user: "Sunil W.", role: "Manager", roleColor: "#2E75B6", action: "Edit Employee", actionType: "edit", details: "Updated salary for Ruwan K.", ip: "192.168.3.8", branch: "Branch 03", branchColor: "#43A047" },
  { id: "6", date: "2026-03-07 17:55", user: "Sahan Admin", role: "Admin", roleColor: "#9333EA", action: "View Reports", actionType: "view", details: "Accessed monthly revenue report", ip: "192.168.1.10", branch: "All", branchColor: "#6B7280" },
  { id: "7", date: "2026-03-07 16:22", user: "Asanka T.", role: "Accountant", roleColor: "#14B8A6", action: "Export Data", actionType: "view", details: "Exported March sales CSV", ip: "192.168.1.30", branch: "All", branchColor: "#6B7280" },
  { id: "8", date: "2026-03-07 14:08", user: "Kamal S.", role: "Manager", roleColor: "#2E75B6", action: "Receive Transfer", actionType: "edit", details: "TRF-005 marked as received", ip: "192.168.1.22", branch: "Branch 01", branchColor: "#E53935" },
  { id: "9", date: "2026-03-07 11:45", user: "Sahan Admin", role: "Admin", roleColor: "#9333EA", action: "Create Employee", actionType: "create", details: "Added new cashier: Nimal P.", ip: "192.168.1.10", branch: "Branch 02", branchColor: "#1E88E5" },
  { id: "10", date: "2026-03-07 09:00", user: "Sahan Admin", role: "Admin", roleColor: "#9333EA", action: "Update Settings", actionType: "edit", details: "Changed invoice lock hours to 24", ip: "192.168.1.10", branch: "All", branchColor: "#6B7280" },
];

const AuditLogSettings = () => {
  const [search, setSearch] = useState("");
  const [actionFilter, setActionFilter] = useState("All");

  const filtered = auditData.filter(e => {
    const matchSearch = !search || e.user.toLowerCase().includes(search.toLowerCase()) || e.details.toLowerCase().includes(search.toLowerCase());
    const matchAction = actionFilter === "All" || e.actionType === actionFilter.toLowerCase();
    return matchSearch && matchAction;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-white text-lg font-bold">Audit Log</h2>
          <p className="text-pos-muted text-sm">Complete activity trail for all users</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-[hsl(216_44%_24%)] text-gray-300 text-sm hover:bg-[hsl(216_44%_24%)] transition-colors">
          <Download size={14} /> Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search user or details..." className="bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg pl-9 pr-3 py-2 text-white text-sm w-full max-w-xs sm:w-60 focus:outline-none focus:border-pos-accent" />
        </div>
        <select value={actionFilter} onChange={e => setActionFilter(e.target.value)} className="bg-[hsl(220_40%_8%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-pos-accent">
          <option>All</option>
          <option>Create</option>
          <option>View</option>
          <option>Edit</option>
          <option>Delete</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-pos-card rounded-xl border border-[hsl(216_44%_24%)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="bg-[hsl(216_44%_24%)]">
                <th className="text-left p-3 text-gray-300 font-medium">Date/Time</th>
                <th className="text-left p-3 text-gray-300 font-medium">User</th>
                <th className="text-left p-3 text-gray-300 font-medium hidden sm:table-cell">Role</th>
                <th className="text-left p-3 text-gray-300 font-medium">Action</th>
                <th className="text-left p-3 text-gray-300 font-medium hidden md:table-cell">Details</th>
                <th className="text-left p-3 text-gray-300 font-medium hidden lg:table-cell">IP</th>
                <th className="text-left p-3 text-gray-300 font-medium hidden lg:table-cell">Branch</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((entry, i) => (
                <tr key={entry.id} className={`border-b border-[hsl(216_44%_24%/0.3)] hover:bg-[hsl(219_38%_20%)] ${i % 2 === 0 ? "bg-pos-card" : "bg-[hsl(220_40%_8%)]"}`}>
                  <td className="p-3 text-pos-muted tabular-nums whitespace-nowrap">{entry.date}</td>
                  <td className="p-3 text-white whitespace-nowrap">{entry.user}</td>
                  <td className="p-3 hidden sm:table-cell">
                    <span className="text-[10px] px-2 py-0.5 rounded-full" style={{ backgroundColor: `${entry.roleColor}20`, color: entry.roleColor, border: `1px solid ${entry.roleColor}30` }}>
                      {entry.role}
                    </span>
                  </td>
                  <td className="p-3">
                    <span className={`text-[10px] px-2 py-0.5 rounded-full border ${actionColors[entry.actionType]}`}>
                      {entry.action}
                    </span>
                  </td>
                  <td className="p-3 text-gray-300 max-w-[250px] truncate hidden md:table-cell">{entry.details}</td>
                  <td className="p-3 text-pos-muted font-mono whitespace-nowrap hidden lg:table-cell">{entry.ip}</td>
                  <td className="p-3 hidden lg:table-cell">
                    <span className="text-[10px] px-2 py-0.5 rounded-full whitespace-nowrap" style={{ backgroundColor: `${entry.branchColor}20`, color: entry.branchColor, border: `1px solid ${entry.branchColor}30` }}>
                      {entry.branch}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AuditLogSettings;
