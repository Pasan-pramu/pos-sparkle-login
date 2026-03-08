import { purchaseOrders } from "@/data/inventoryData";

const statusStyle: Record<string, string> = {
  Draft: "bg-gray-500/15 text-gray-400",
  Ordered: "bg-blue-500/15 text-blue-400",
  Partial: "bg-orange-500/15 text-orange-400",
  Received: "bg-green-500/15 text-green-400",
};

const PurchaseOrdersTab = () => (
  <div className="overflow-x-auto rounded-xl border border-[hsl(216_44%_24%)]">
    <table className="w-full text-sm">
      <thead>
        <tr className="bg-[hsl(216_44%_18%)] text-gray-400 text-xs">
          <th className="text-left px-4 py-3">PO Number</th>
          <th className="text-left px-4 py-3">Supplier</th>
          <th className="text-left px-4 py-3 hidden md:table-cell">Date</th>
          <th className="text-center px-3 py-3 hidden md:table-cell">Items</th>
          <th className="text-right px-4 py-3">Total</th>
          <th className="text-center px-3 py-3">Status</th>
        </tr>
      </thead>
      <tbody>
        {purchaseOrders.map((po, idx) => (
          <tr key={po.id} className={`${idx % 2 === 0 ? "bg-pos-card" : "bg-pos-bg"} hover:bg-[hsl(219_38%_16%)] transition-colors`}>
            <td className="px-4 py-3 text-white font-medium">{po.poNumber}</td>
            <td className="px-4 py-3 text-gray-400">{po.supplier}</td>
            <td className="px-4 py-3 text-gray-400 hidden md:table-cell">{po.date}</td>
            <td className="px-3 py-3 text-center text-gray-400 tabular-nums hidden md:table-cell">{po.items}</td>
            <td className="px-4 py-3 text-right text-white font-semibold tabular-nums">LKR {po.total.toLocaleString()}</td>
            <td className="px-3 py-3 text-center">
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusStyle[po.status]}`}>{po.status}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default PurchaseOrdersTab;
