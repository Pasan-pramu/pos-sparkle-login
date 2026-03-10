import { CreditCard, Banknote, Wallet } from "lucide-react";

const invoices = [
  { id: "INV-2024-0847", branch: "Colombo", branchColor: "bg-red-500", cashier: "Nimal P.", customer: "Kamal S.", amount: "Rs. 12,450", payment: "card", status: "Completed", time: "2:34 PM" },
  { id: "INV-2024-0846", branch: "Kandy", branchColor: "bg-blue-500", cashier: "Kasun M.", customer: "Dinesh R.", amount: "Rs. 8,300", payment: "cash", status: "Completed", time: "2:28 PM" },
  { id: "INV-2024-0845", branch: "Galle", branchColor: "bg-green-500", cashier: "Dilshan R.", customer: "Sunil W.", amount: "Rs. 24,800", payment: "card", status: "Pending", time: "2:15 PM" },
  { id: "INV-2024-0844", branch: "Colombo", branchColor: "bg-red-500", cashier: "Nimal P.", customer: "Asanka T.", amount: "Rs. 6,750", payment: "wallet", status: "Completed", time: "2:02 PM" },
  { id: "INV-2024-0843", branch: "Kandy", branchColor: "bg-blue-500", cashier: "Kasun M.", customer: "Ruwan K.", amount: "Rs. 18,900", payment: "cash", status: "Refunded", time: "1:48 PM" },
];

const paymentIcons: Record<string, React.ReactNode> = {
  card: <CreditCard size={14} className="text-pos-accent" />,
  cash: <Banknote size={14} className="text-green-400" />,
  wallet: <Wallet size={14} className="text-purple-400" />,
};

const statusColors: Record<string, string> = {
  Completed: "bg-green-500/15 text-green-400",
  Pending: "bg-yellow-500/15 text-yellow-400",
  Refunded: "bg-red-500/15 text-red-400",
};

const RecentInvoices = () => (
  <div className="dash-card overflow-hidden">
    <div className="p-5 pb-0">
      <h3 className="text-white font-semibold text-sm">Recent Invoices</h3>
    </div>
    <div className="overflow-x-auto mt-4">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-[hsl(216_44%_24%)]">
            <th className="text-left text-pos-muted font-medium px-4 sm:px-5 py-3 text-xs">Invoice #</th>
            <th className="text-left text-pos-muted font-medium px-4 sm:px-5 py-3 text-xs">Branch</th>
            <th className="text-left text-pos-muted font-medium px-5 py-3 text-xs hidden md:table-cell">Cashier</th>
            <th className="text-left text-pos-muted font-medium px-5 py-3 text-xs hidden lg:table-cell">Customer</th>
            <th className="text-left text-pos-muted font-medium px-4 sm:px-5 py-3 text-xs">Amount</th>
            <th className="text-left text-pos-muted font-medium px-4 sm:px-5 py-3 text-xs hidden sm:table-cell">Payment</th>
            <th className="text-left text-pos-muted font-medium px-4 sm:px-5 py-3 text-xs">Status</th>
            <th className="text-left text-pos-muted font-medium px-5 py-3 text-xs hidden md:table-cell">Time</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((inv, i) => (
            <tr key={inv.id} className={`border-t border-[hsl(216_44%_24%/0.5)] hover:bg-[hsl(216_44%_24%)] transition-colors ${i % 2 === 0 ? "bg-pos-card" : "bg-pos-bg"}`}>
              <td className="px-4 sm:px-5 py-3 text-white font-medium tabular-nums">{inv.id}</td>
              <td className="px-4 sm:px-5 py-3">
                <span className={`inline-flex items-center gap-1.5 text-xs px-2 py-0.5 rounded-full ${inv.branchColor}/15 text-white`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${inv.branchColor}`} />
                  {inv.branch}
                </span>
              </td>
              <td className="px-5 py-3 text-pos-muted hidden md:table-cell">{inv.cashier}</td>
              <td className="px-5 py-3 text-pos-muted hidden lg:table-cell">{inv.customer}</td>
              <td className="px-4 sm:px-5 py-3 text-white font-medium tabular-nums">{inv.amount}</td>
              <td className="px-4 sm:px-5 py-3 hidden sm:table-cell">
                <span className="flex items-center gap-1.5">
                  {paymentIcons[inv.payment]}
                  <span className="text-pos-muted capitalize text-xs">{inv.payment}</span>
                </span>
              </td>
              <td className="px-4 sm:px-5 py-3">
                <span className={`text-xs px-2 py-0.5 rounded-full ${statusColors[inv.status]}`}>{inv.status}</span>
              </td>
              <td className="px-5 py-3 text-pos-muted tabular-nums hidden md:table-cell">{inv.time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <div className="p-4 flex justify-center">
      <button className="text-pos-accent text-sm font-medium hover:underline">View All Invoices →</button>
    </div>
  </div>
);

export default RecentInvoices;
