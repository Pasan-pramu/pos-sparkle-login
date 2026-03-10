import { X, Printer, MessageCircle } from "lucide-react";
import type { PayrollEmployee } from "@/data/payrollData";

interface Props {
  employee: PayrollEmployee;
  month: string;
  onClose: () => void;
}

const SalarySlipModal = ({ employee, month, onClose }: Props) => {
  const e = employee;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="relative w-full h-full md:h-auto md:max-w-lg md:max-h-[90vh] overflow-y-auto rounded-none md:rounded-2xl bg-[hsl(219_38%_18%)] border border-[hsl(216_44%_24%)] shadow-2xl">
        {/* Close */}
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-white z-10">
          <X size={20} />
        </button>

        {/* Printable area */}
        <div className="p-6" id="salary-slip">
          {/* White card inside */}
          <div className="bg-white rounded-xl p-6 text-gray-900">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-gray-200 pb-4 mb-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">POSSystem.lk</h2>
                <p className="text-xs text-gray-500">Powered by Applantics</p>
              </div>
              <div className="text-right">
                <h3 className="text-sm font-semibold text-gray-700">Salary Slip</h3>
                <p className="text-xs text-gray-500">{month}</p>
              </div>
            </div>

            {/* Employee details */}
            <div className="grid grid-cols-2 gap-3 mb-5 text-xs">
              <div>
                <span className="text-gray-500">Employee</span>
                <p className="font-semibold text-gray-900">{e.name}</p>
              </div>
              <div>
                <span className="text-gray-500">Role</span>
                <p className="font-semibold text-gray-900">{e.role}</p>
              </div>
              <div>
                <span className="text-gray-500">Branch</span>
                <p className="font-semibold text-gray-900">{e.branch}</p>
              </div>
              <div>
                <span className="text-gray-500">Days Present</span>
                <p className="font-semibold text-gray-900">{e.daysPresent} / {e.workingDays}</p>
              </div>
            </div>

            {/* Earnings */}
            <div className="mb-4">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 border-b border-gray-100 pb-1">Earnings</h4>
              <div className="space-y-1.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Base Salary</span>
                  <span className="font-medium tabular-nums">LKR {e.baseSalary.toLocaleString()}</span>
                </div>
                {e.commission > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Commission</span>
                    <span className="font-medium text-green-600 tabular-nums">+LKR {e.commission.toLocaleString()}</span>
                  </div>
                )}
                {e.bonus > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Bonus</span>
                    <span className="font-medium text-green-600 tabular-nums">+LKR {e.bonus.toLocaleString()}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Deductions */}
            <div className="mb-4">
              <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider mb-2 border-b border-gray-100 pb-1">Deductions</h4>
              <div className="space-y-1.5 text-sm">
                {e.attendanceDeduction > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Attendance Deduction</span>
                    <span className="font-medium text-red-500 tabular-nums">-LKR {e.attendanceDeduction.toLocaleString()}</span>
                  </div>
                )}
                {e.deductions > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Advances / Other</span>
                    <span className="font-medium text-red-500 tabular-nums">-LKR {e.deductions.toLocaleString()}</span>
                  </div>
                )}
                {e.attendanceDeduction === 0 && e.deductions === 0 && (
                  <p className="text-gray-400 text-xs">No deductions</p>
                )}
              </div>
            </div>

            {/* Net Pay */}
            <div className="border-t-2 border-gray-900 pt-3 flex justify-between items-center">
              <span className="text-sm font-bold text-gray-900">NET PAY</span>
              <span className="text-xl font-bold text-gray-900 tabular-nums">LKR {e.netPay.toLocaleString()}</span>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3 px-6 pb-6">
          <button
            onClick={() => window.print()}
            className="flex-1 py-2.5 rounded-xl border border-[hsl(216_44%_24%)] text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-[hsl(220_40%_11%)] transition-colors"
          >
            <Printer size={16} /> Print
          </button>
          <button className="flex-1 py-2.5 rounded-xl bg-[hsl(142_71%_45%)] text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-[hsl(142_71%_50%)] transition-colors">
            <MessageCircle size={16} /> Send to WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};

export default SalarySlipModal;
