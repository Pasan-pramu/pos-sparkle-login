export interface Supplier {
  id: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  email: string;
  whatsapp?: string;
  address: string;
  productsSupplied: string[];
  paymentTerms: string;
  notes: string;
  status: "Active" | "Inactive";
  totalOrdered: number;
  lastOrderDate: string;
}

export interface POProduct {
  productName: string;
  variant: string;
  qty: number;
  unitCost: number;
  lineTotal: number;
}

export interface PurchaseOrderFull {
  id: string;
  poNumber: string;
  date: string;
  supplierId: string;
  supplierName: string;
  products: POProduct[];
  totalAmount: number;
  status: "Draft" | "Sent to Supplier" | "Confirmed" | "In Transit" | "Received" | "Cancelled";
  expectedDelivery: string;
  deliveryAddress: string;
  notes: string;
  receivedBy?: string;
  receivedDate?: string;
}

export interface ReceivingEntry {
  id: string;
  date: string;
  poNumber: string;
  supplierName: string;
  products: string;
  qtyReceived: number;
  receivedBy: string;
  destination: string;
  notes: string;
}

export const suppliers: Supplier[] = [
  {
    id: "s1", companyName: "Dymatize International", contactPerson: "Rajiv Perera",
    phone: "+94 77 123 4567", email: "rajiv@dymatize-lk.com", whatsapp: "+94 77 123 4567",
    address: "No. 45, Industrial Zone, Colombo 15", productsSupplied: ["ISO 100 Whey Protein", "Super Mass Gainer", "Elite Casein"],
    paymentTerms: "Net 30", notes: "Primary protein supplier", status: "Active", totalOrdered: 4850000, lastOrderDate: "2026-03-08",
  },
  {
    id: "s2", companyName: "MuscleTech Corporation", contactPerson: "Anura Silva",
    phone: "+94 71 234 5678", email: "anura@muscletech.lk", whatsapp: "+94 71 234 5678",
    address: "No. 12, Trade Center, Colombo 03", productsSupplied: ["Nitro-Tech Whey Gold", "Hydroxycut Hardcore Elite", "Cell-Tech Creatine"],
    paymentTerms: "Net 15", notes: "Fast delivery, premium products", status: "Active", totalOrdered: 3200000, lastOrderDate: "2026-03-06",
  },
  {
    id: "s3", companyName: "ON Distribution Lanka", contactPerson: "Kamini Fernando",
    phone: "+94 76 345 6789", email: "kamini@on-dist.lk",
    address: "No. 88, Warehouse District, Kelaniya", productsSupplied: ["Gold Standard Whey", "Creatine Monohydrate", "Opti-Men Multivitamin", "Serious Mass", "Amino Energy", "BCAA 5000"],
    paymentTerms: "Net 30", notes: "Largest product range", status: "Active", totalOrdered: 7500000, lastOrderDate: "2026-03-05",
  },
  {
    id: "s4", companyName: "Cellucor LLC Lanka", contactPerson: "Dinesh Jayawardena",
    phone: "+94 77 456 7890", email: "dinesh@cellucor-lk.com",
    address: "No. 7, Free Trade Zone, Katunayake", productsSupplied: ["C4 Original Pre-Workout", "C4 Ultimate"],
    paymentTerms: "COD", notes: "Pre-workout specialist", status: "Active", totalOrdered: 1800000, lastOrderDate: "2026-03-04",
  },
  {
    id: "s5", companyName: "BSN Sports Nutrition", contactPerson: "Nimal Bandara",
    phone: "+94 72 567 8901", email: "nimal@bsn-lk.com",
    address: "No. 22, Port City, Colombo 01", productsSupplied: ["N.O.-Xplode Pre-Workout", "Syntha-6"],
    paymentTerms: "Net 45", notes: "Slow delivery, good prices", status: "Inactive", totalOrdered: 950000, lastOrderDate: "2025-12-20",
  },
  {
    id: "s6", companyName: "Universal Nutrition Imports", contactPerson: "Samantha Dias",
    phone: "+94 70 678 9012", email: "sam@universal-lk.com",
    address: "No. 55, Commercial Hub, Nugegoda", productsSupplied: ["Animal Pak", "Real Gains", "Torrent"],
    paymentTerms: "Net 30", notes: "Reliable partner", status: "Active", totalOrdered: 2100000, lastOrderDate: "2026-02-28",
  },
];

export const purchaseOrdersFull: PurchaseOrderFull[] = [
  {
    id: "po1", poNumber: "PO-2026-001", date: "2026-03-08", supplierId: "s1", supplierName: "Dymatize International",
    products: [
      { productName: "ISO 100 Whey Protein", variant: "Chocolate 1kg", qty: 50, unitCost: 3500, lineTotal: 175000 },
      { productName: "ISO 100 Whey Protein", variant: "Chocolate 2kg", qty: 30, unitCost: 6200, lineTotal: 186000 },
      { productName: "ISO 100 Whey Protein", variant: "Vanilla 1kg", qty: 25, unitCost: 3500, lineTotal: 87500 },
      { productName: "Super Mass Gainer", variant: "Chocolate 5lb", qty: 10, unitCost: 3650, lineTotal: 36500 },
    ],
    totalAmount: 485000, status: "Sent to Supplier", expectedDelivery: "2026-03-15",
    deliveryAddress: "Central Warehouse, Industrial Zone", notes: "Urgent restock needed",
  },
  {
    id: "po2", poNumber: "PO-2026-002", date: "2026-03-06", supplierId: "s2", supplierName: "MuscleTech Corporation",
    products: [
      { productName: "Nitro-Tech Whey Gold", variant: "Double Rich Chocolate 1kg", qty: 40, unitCost: 4200, lineTotal: 168000 },
      { productName: "Nitro-Tech Whey Gold", variant: "Cookies & Cream 1kg", qty: 20, unitCost: 4200, lineTotal: 84000 },
      { productName: "Hydroxycut Hardcore Elite", variant: "100 caps", qty: 30, unitCost: 2267, lineTotal: 68000 },
    ],
    totalAmount: 320000, status: "In Transit", expectedDelivery: "2026-03-12",
    deliveryAddress: "Central Warehouse", notes: "Partial delivery accepted",
  },
  {
    id: "po3", poNumber: "PO-2026-003", date: "2026-03-05", supplierId: "s3", supplierName: "ON Distribution Lanka",
    products: [
      { productName: "Gold Standard Whey", variant: "Double Rich Chocolate 2lb", qty: 60, unitCost: 4500, lineTotal: 270000 },
      { productName: "Gold Standard Whey", variant: "Vanilla Ice Cream 2lb", qty: 40, unitCost: 4500, lineTotal: 180000 },
      { productName: "Creatine Monohydrate", variant: "Unflavored 300g", qty: 50, unitCost: 2000, lineTotal: 100000 },
      { productName: "Creatine Monohydrate", variant: "Unflavored 600g", qty: 30, unitCost: 3500, lineTotal: 105000 },
      { productName: "Opti-Men Multivitamin", variant: "90 tabs", qty: 25, unitCost: 2800, lineTotal: 70000 },
      { productName: "Amino Energy", variant: "Blue Razz 30srv", qty: 20, unitCost: 1250, lineTotal: 25000 },
    ],
    totalAmount: 750000, status: "Draft", expectedDelivery: "2026-03-20",
    deliveryAddress: "Central Warehouse", notes: "Awaiting budget approval",
  },
  {
    id: "po4", poNumber: "PO-2026-004", date: "2026-03-04", supplierId: "s4", supplierName: "Cellucor LLC Lanka",
    products: [
      { productName: "C4 Original Pre-Workout", variant: "Fruit Punch 30srv", qty: 30, unitCost: 3000, lineTotal: 90000 },
      { productName: "C4 Original Pre-Workout", variant: "Watermelon 30srv", qty: 30, unitCost: 3000, lineTotal: 90000 },
    ],
    totalAmount: 180000, status: "Received", expectedDelivery: "2026-03-08",
    deliveryAddress: "Central Warehouse", notes: "All items received in good condition",
    receivedBy: "Kasun Perera", receivedDate: "2026-03-07",
  },
  {
    id: "po5", poNumber: "PO-2026-005", date: "2026-03-01", supplierId: "s6", supplierName: "Universal Nutrition Imports",
    products: [
      { productName: "Animal Pak", variant: "44 packs", qty: 20, unitCost: 5500, lineTotal: 110000 },
      { productName: "Real Gains", variant: "Chocolate 3.8lb", qty: 15, unitCost: 4800, lineTotal: 72000 },
    ],
    totalAmount: 182000, status: "Confirmed", expectedDelivery: "2026-03-14",
    deliveryAddress: "Central Warehouse", notes: "",
  },
  {
    id: "po6", poNumber: "PO-2026-006", date: "2026-02-25", supplierId: "s5", supplierName: "BSN Sports Nutrition",
    products: [
      { productName: "Syntha-6", variant: "Chocolate 2.91lb", qty: 25, unitCost: 4000, lineTotal: 100000 },
    ],
    totalAmount: 100000, status: "Cancelled", expectedDelivery: "2026-03-05",
    deliveryAddress: "Central Warehouse", notes: "Supplier unable to fulfill",
  },
];

export const receivingLog: ReceivingEntry[] = [
  { id: "r1", date: "2026-03-07", poNumber: "PO-2026-004", supplierName: "Cellucor LLC Lanka", products: "C4 Original Pre-Workout (2 variants)", qtyReceived: 60, receivedBy: "Kasun Perera", destination: "Central Warehouse", notes: "All items in good condition" },
  { id: "r2", date: "2026-03-05", poNumber: "PO-2026-007", supplierName: "Dymatize International", products: "ISO 100 Whey Protein (3 variants)", qtyReceived: 85, receivedBy: "Sahan Admin", destination: "Central Warehouse", notes: "2 units damaged, noted" },
  { id: "r3", date: "2026-03-03", poNumber: "PO-2026-008", supplierName: "ON Distribution Lanka", products: "Gold Standard Whey (2 variants), Creatine (1 variant)", qtyReceived: 120, receivedBy: "Kasun Perera", destination: "Branch 01 - Colombo", notes: "" },
  { id: "r4", date: "2026-03-01", poNumber: "PO-2026-009", supplierName: "Universal Nutrition Imports", products: "Animal Pak (1 variant)", qtyReceived: 30, receivedBy: "Nuwan Silva", destination: "Central Warehouse", notes: "Batch expiry: Dec 2027" },
  { id: "r5", date: "2026-02-28", poNumber: "PO-2026-010", supplierName: "MuscleTech Corporation", products: "Nitro-Tech Whey Gold (2 variants)", qtyReceived: 50, receivedBy: "Sahan Admin", destination: "Branch 02 - Kandy", notes: "" },
  { id: "r6", date: "2026-02-25", poNumber: "PO-2026-011", supplierName: "Dymatize International", products: "Elite Casein (2 variants)", qtyReceived: 40, receivedBy: "Kasun Perera", destination: "Central Warehouse", notes: "Quality check passed" },
];
