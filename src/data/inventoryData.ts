export interface Variant {
  id: string;
  flavor: string;
  size: string;
  centralQty: number;
  branch1Qty: number;
  branch2Qty: number;
  branch3Qty: number;
}

export interface InventoryProduct {
  id: string;
  name: string;
  sku: string;
  category: string;
  brand: string;
  image?: string;
  centralQty: number;
  branch1Qty: number;
  branch2Qty: number;
  branch3Qty: number;
  reorderLevel: number;
  variants: Variant[];
}

export interface StockTransfer {
  id: string;
  transferNo: string;
  date: string;
  from: string;
  to: string;
  productCount: number;
  totalQty: number;
  status: "Pending" | "In Transit" | "Received";
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplier: string;
  date: string;
  items: number;
  total: number;
  status: "Draft" | "Ordered" | "Received" | "Partial";
}

export const categories = ["All", "Protein", "Creatine", "Pre-Workout", "Vitamins", "Fat Burners", "Accessories"];
export const brands = ["All", "Dymatize", "MuscleTech", "Optimum Nutrition", "BSN", "Universal", "Cellucor"];

export const inventoryProducts: InventoryProduct[] = [
  {
    id: "1", name: "ISO 100 Whey Protein", sku: "DYM-ISO100", category: "Protein", brand: "Dymatize",
    centralQty: 120, branch1Qty: 25, branch2Qty: 18, branch3Qty: 12, reorderLevel: 15,
    variants: [
      { id: "1a", flavor: "Chocolate", size: "1kg", centralQty: 40, branch1Qty: 10, branch2Qty: 8, branch3Qty: 5 },
      { id: "1b", flavor: "Chocolate", size: "2kg", centralQty: 25, branch1Qty: 5, branch2Qty: 3, branch3Qty: 2 },
      { id: "1c", flavor: "Vanilla", size: "1kg", centralQty: 35, branch1Qty: 7, branch2Qty: 5, branch3Qty: 3 },
      { id: "1d", flavor: "Vanilla", size: "2kg", centralQty: 20, branch1Qty: 3, branch2Qty: 2, branch3Qty: 2 },
    ],
  },
  {
    id: "2", name: "Nitro-Tech Whey Gold", sku: "MT-NTGOLD", category: "Protein", brand: "MuscleTech",
    centralQty: 85, branch1Qty: 15, branch2Qty: 10, branch3Qty: 8, reorderLevel: 12,
    variants: [
      { id: "2a", flavor: "Double Rich Chocolate", size: "1kg", centralQty: 30, branch1Qty: 5, branch2Qty: 4, branch3Qty: 3 },
      { id: "2b", flavor: "Double Rich Chocolate", size: "2.5kg", centralQty: 20, branch1Qty: 5, branch2Qty: 3, branch3Qty: 2 },
      { id: "2c", flavor: "Cookies & Cream", size: "1kg", centralQty: 35, branch1Qty: 5, branch2Qty: 3, branch3Qty: 3 },
    ],
  },
  {
    id: "3", name: "Creatine Monohydrate", sku: "ON-CREAT", category: "Creatine", brand: "Optimum Nutrition",
    centralQty: 200, branch1Qty: 40, branch2Qty: 30, branch3Qty: 25, reorderLevel: 20,
    variants: [
      { id: "3a", flavor: "Unflavored", size: "300g", centralQty: 100, branch1Qty: 20, branch2Qty: 15, branch3Qty: 12 },
      { id: "3b", flavor: "Unflavored", size: "600g", centralQty: 100, branch1Qty: 20, branch2Qty: 15, branch3Qty: 13 },
    ],
  },
  {
    id: "4", name: "C4 Original Pre-Workout", sku: "CEL-C4OG", category: "Pre-Workout", brand: "Cellucor",
    centralQty: 45, branch1Qty: 8, branch2Qty: 5, branch3Qty: 3, reorderLevel: 10,
    variants: [
      { id: "4a", flavor: "Fruit Punch", size: "30srv", centralQty: 15, branch1Qty: 3, branch2Qty: 2, branch3Qty: 1 },
      { id: "4b", flavor: "Watermelon", size: "30srv", centralQty: 15, branch1Qty: 3, branch2Qty: 2, branch3Qty: 1 },
      { id: "4c", flavor: "Blue Razz", size: "30srv", centralQty: 15, branch1Qty: 2, branch2Qty: 1, branch3Qty: 1 },
    ],
  },
  {
    id: "5", name: "Gold Standard 100% Whey", sku: "ON-GS100", category: "Protein", brand: "Optimum Nutrition",
    centralQty: 150, branch1Qty: 30, branch2Qty: 22, branch3Qty: 18, reorderLevel: 20,
    variants: [
      { id: "5a", flavor: "Double Rich Chocolate", size: "2lb", centralQty: 50, branch1Qty: 10, branch2Qty: 8, branch3Qty: 6 },
      { id: "5b", flavor: "Vanilla Ice Cream", size: "2lb", centralQty: 50, branch1Qty: 10, branch2Qty: 7, branch3Qty: 6 },
      { id: "5c", flavor: "Mocha Cappuccino", size: "2lb", centralQty: 50, branch1Qty: 10, branch2Qty: 7, branch3Qty: 6 },
    ],
  },
  {
    id: "6", name: "Opti-Men Multivitamin", sku: "ON-OPTIM", category: "Vitamins", brand: "Optimum Nutrition",
    centralQty: 60, branch1Qty: 2, branch2Qty: 5, branch3Qty: 3, reorderLevel: 10,
    variants: [
      { id: "6a", flavor: "N/A", size: "90 tabs", centralQty: 30, branch1Qty: 1, branch2Qty: 3, branch3Qty: 2 },
      { id: "6b", flavor: "N/A", size: "150 tabs", centralQty: 30, branch1Qty: 1, branch2Qty: 2, branch3Qty: 1 },
    ],
  },
  {
    id: "7", name: "Hydroxycut Hardcore Elite", sku: "MT-HXCUT", category: "Fat Burners", brand: "MuscleTech",
    centralQty: 30, branch1Qty: 3, branch2Qty: 2, branch3Qty: 1, reorderLevel: 8,
    variants: [
      { id: "7a", flavor: "N/A", size: "100 caps", centralQty: 15, branch1Qty: 2, branch2Qty: 1, branch3Qty: 1 },
      { id: "7b", flavor: "N/A", size: "50 caps", centralQty: 15, branch1Qty: 1, branch2Qty: 1, branch3Qty: 0 },
    ],
  },
  {
    id: "8", name: "N.O.-Xplode Pre-Workout", sku: "BSN-NOXP", category: "Pre-Workout", brand: "BSN",
    centralQty: 0, branch1Qty: 0, branch2Qty: 1, branch3Qty: 0, reorderLevel: 10,
    variants: [
      { id: "8a", flavor: "Fruit Punch", size: "30srv", centralQty: 0, branch1Qty: 0, branch2Qty: 1, branch3Qty: 0 },
      { id: "8b", flavor: "Watermelon", size: "30srv", centralQty: 0, branch1Qty: 0, branch2Qty: 0, branch3Qty: 0 },
    ],
  },
];

export const stockTransfers: StockTransfer[] = [
  { id: "1", transferNo: "TRF-001", date: "2026-03-08", from: "Central", to: "Branch 01", productCount: 5, totalQty: 120, status: "Received" },
  { id: "2", transferNo: "TRF-002", date: "2026-03-07", from: "Central", to: "Branch 02", productCount: 3, totalQty: 60, status: "In Transit" },
  { id: "3", transferNo: "TRF-003", date: "2026-03-07", from: "Central", to: "Branch 03", productCount: 8, totalQty: 200, status: "Pending" },
  { id: "4", transferNo: "TRF-004", date: "2026-03-06", from: "Branch 01", to: "Branch 02", productCount: 2, totalQty: 15, status: "Received" },
  { id: "5", transferNo: "TRF-005", date: "2026-03-05", from: "Central", to: "Branch 01", productCount: 4, totalQty: 80, status: "Received" },
];

export const purchaseOrders: PurchaseOrder[] = [
  { id: "1", poNumber: "PO-2026-001", supplier: "Dymatize Intl.", date: "2026-03-08", items: 4, total: 485000, status: "Ordered" },
  { id: "2", poNumber: "PO-2026-002", supplier: "MuscleTech Corp.", date: "2026-03-06", items: 3, total: 320000, status: "Partial" },
  { id: "3", poNumber: "PO-2026-003", supplier: "ON Distribution", date: "2026-03-05", items: 6, total: 750000, status: "Draft" },
  { id: "4", poNumber: "PO-2026-004", supplier: "Cellucor LLC", date: "2026-03-04", items: 2, total: 180000, status: "Received" },
];
