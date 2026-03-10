import { useState } from "react";
import { Employee, EmployeeRole, branchNames } from "@/data/employeeData";
import { X, Eye, EyeOff, RefreshCw } from "lucide-react";

interface Props {
  employee: Employee | null; // null = add new
  onClose: () => void;
  onSave: (data: Partial<Employee>) => void;
}

const roles: EmployeeRole[] = ["Admin", "Manager", "Cashier", "Accountant"];

const EmployeeFormModal = ({ employee, onClose, onSave }: Props) => {
  const isNew = !employee;
  const [form, setForm] = useState({
    name: employee?.name || "",
    email: employee?.email || "",
    phone: employee?.phone || "",
    nic: employee?.nic || "",
    role: employee?.role || "Cashier" as EmployeeRole,
    branch: employee?.branch || 1,
    joinDate: employee?.joinDate || new Date().toISOString().split("T")[0],
    salary: employee?.salary || 40000,
    commissionRate: employee?.commissionRate || 1,
    password: "",
    showPassword: false,
  });

  const generatePassword = () => {
    const chars = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789!@#$";
    const pwd = Array.from({ length: 12 }, () => chars[Math.floor(Math.random() * chars.length)]).join("");
    setForm(f => ({ ...f, password: pwd }));
  };

  const handleSubmit = () => {
    onSave({
      name: form.name, email: form.email, phone: form.phone, nic: form.nic,
      role: form.role, branch: form.branch, joinDate: form.joinDate,
      salary: form.salary, commissionRate: form.commissionRate,
    });
    onClose();
  };

  const inputClass = "w-full bg-[hsl(220_40%_11%)] border border-[hsl(216_44%_24%)] rounded-lg px-3 py-2.5 text-white text-sm placeholder:text-gray-500 focus:outline-none focus:border-[hsl(210_55%_45%)] transition-colors";

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-50" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4">
        <div className="bg-[hsl(219_38%_18%)] rounded-none md:rounded-2xl border border-[hsl(216_44%_24%)] w-full h-full md:h-auto md:max-w-2xl md:max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="p-6 border-b border-[hsl(216_44%_24%)] flex items-center justify-between">
            <h2 className="text-white text-lg font-bold">{isNew ? "Add New Employee" : `Edit ${employee.name}`}</h2>
            <button onClick={onClose} className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-[hsl(220_40%_11%)] transition-colors">
              <X size={18} />
            </button>
          </div>

          {/* Form */}
          <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">Full Name</label>
              <input className={inputClass} value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Enter full name" />
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">Role</label>
              <select
                className={inputClass}
                value={form.role}
                onChange={e => setForm(f => ({ ...f, role: e.target.value as EmployeeRole }))}
              >
                {roles.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">Email</label>
              <input className={inputClass} type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="email@possystem.lk" />
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">Branch</label>
              <select
                className={inputClass}
                value={form.branch}
                onChange={e => setForm(f => ({ ...f, branch: Number(e.target.value) }))}
              >
                {[1, 2, 3].map(b => <option key={b} value={b}>Branch {b} — {branchNames[b - 1]}</option>)}
              </select>
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">Phone</label>
              <input className={inputClass} value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+94 7X XXX XXXX" />
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">Start Date</label>
              <input className={inputClass} type="date" value={form.joinDate} onChange={e => setForm(f => ({ ...f, joinDate: e.target.value }))} />
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">NIC</label>
              <input className={inputClass} value={form.nic} onChange={e => setForm(f => ({ ...f, nic: e.target.value }))} placeholder="NIC Number" />
            </div>
            <div>
              <label className="text-gray-400 text-xs mb-1.5 block">Base Salary (LKR)</label>
              <input className={inputClass} type="number" value={form.salary} onChange={e => setForm(f => ({ ...f, salary: Number(e.target.value) }))} />
            </div>

            {/* Commission Slider — full width */}
            <div className="sm:col-span-2">
              <label className="text-gray-400 text-xs mb-1.5 block">Commission Rate: {form.commissionRate}%</label>
              <input
                type="range" min="0" max="10" step="0.5" value={form.commissionRate}
                onChange={e => setForm(f => ({ ...f, commissionRate: Number(e.target.value) }))}
                className="w-full h-2 rounded-full appearance-none bg-[hsl(220_40%_11%)] accent-[hsl(210_55%_45%)]"
              />
              <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                <span>0%</span><span>5%</span><span>10%</span>
              </div>
            </div>

            {/* Password — only for new */}
            {isNew && (
              <div className="sm:col-span-2">
                <label className="text-gray-400 text-xs mb-1.5 block">Password</label>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      className={inputClass}
                      type={form.showPassword ? "text" : "password"}
                      value={form.password}
                      onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                      placeholder="Enter or generate password"
                    />
                    <button
                      type="button"
                      onClick={() => setForm(f => ({ ...f, showPassword: !f.showPassword }))}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                    >
                      {form.showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={generatePassword}
                    className="px-3 rounded-lg border border-[hsl(216_44%_24%)] text-gray-400 hover:text-white hover:border-gray-500 transition-colors"
                  >
                    <RefreshCw size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-[hsl(216_44%_24%)] flex justify-end gap-3">
            <button onClick={onClose} className="px-5 py-2.5 rounded-lg border border-[hsl(216_44%_24%)] text-gray-400 hover:text-white transition-colors text-sm">
              Cancel
            </button>
            <button onClick={handleSubmit} className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[hsl(210_55%_45%)] to-[hsl(216_58%_26%)] text-white font-medium text-sm hover:opacity-90 transition-opacity">
              {isNew ? "Save Employee →" : "Update Employee →"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default EmployeeFormModal;
