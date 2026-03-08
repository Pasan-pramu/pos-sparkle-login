export interface HeldOrder {
  id: string;
  holdNumber: number;
  heldAt: Date;
  customerName: string;
  items: { name: string; qty: number; unitPrice: number }[];
  total: number;
}

export interface ShiftSummary {
  date: string;
  totalSales: number;
  invoiceCount: number;
  cashSales: number;
  cardSales: number;
  mobileSales: number;
  bankSales: number;
  splitSales: number;
  itemsSold: number;
  discountsGiven: number;
  avgOrderValue: number;
}

export interface Denomination {
  label: string;
  value: number;
  type: "note" | "coin";
}

export const DENOMINATIONS: Denomination[] = [
  { label: "LKR 5,000 notes", value: 5000, type: "note" },
  { label: "LKR 1,000 notes", value: 1000, type: "note" },
  { label: "LKR 500 notes", value: 500, type: "note" },
  { label: "LKR 100 notes", value: 100, type: "note" },
  { label: "LKR 50 notes", value: 50, type: "note" },
  { label: "LKR 20 notes", value: 20, type: "note" },
  { label: "LKR 10 coins", value: 10, type: "coin" },
  { label: "LKR 5 coins", value: 5, type: "coin" },
  { label: "LKR 2 coins", value: 2, type: "coin" },
  { label: "LKR 1 coins", value: 1, type: "coin" },
];

export const MOCK_HELD_ORDERS: HeldOrder[] = [
  {
    id: "h1",
    holdNumber: 1,
    heldAt: new Date(Date.now() - 12 * 60 * 1000),
    customerName: "Kamal Senanayake",
    items: [
      { name: "Gold Standard Whey", qty: 2, unitPrice: 18500 },
      { name: "Creatine Monohydrate", qty: 1, unitPrice: 6500 },
      { name: "BCAA Powder", qty: 1, unitPrice: 7200 },
    ],
    total: 50700,
  },
  {
    id: "h2",
    holdNumber: 2,
    heldAt: new Date(Date.now() - 35 * 60 * 1000),
    customerName: "Walk-in Customer",
    items: [
      { name: "C4 Pre-Workout", qty: 1, unitPrice: 8900 },
      { name: "Shaker Bottle", qty: 1, unitPrice: 1800 },
    ],
    total: 10700,
  },
  {
    id: "h3",
    holdNumber: 3,
    heldAt: new Date(Date.now() - 5 * 60 * 1000),
    customerName: "Dinesh Rajapaksa",
    items: [
      { name: "Mass Gainer Pro", qty: 3, unitPrice: 12200 },
      { name: "Omega-3 Fish Oil", qty: 5, unitPrice: 3500 },
      { name: "Multivitamin Daily", qty: 10, unitPrice: 2700 },
      { name: "L-Carnitine Liquid", qty: 2, unitPrice: 4900 },
    ],
    total: 90900,
  },
];

export const MOCK_LAST_SHIFT: ShiftSummary = {
  date: "Yesterday",
  totalSales: 145200,
  invoiceCount: 23,
  cashSales: 82400,
  cardSales: 38200,
  mobileSales: 12300,
  bankSales: 8500,
  splitSales: 3800,
  itemsSold: 67,
  discountsGiven: 4500,
  avgOrderValue: 6313,
};

export const MOCK_TODAY_SHIFT: ShiftSummary = {
  date: "Today",
  totalSales: 98750,
  invoiceCount: 15,
  cashSales: 56200,
  cardSales: 24100,
  mobileSales: 10450,
  bankSales: 5000,
  splitSales: 3000,
  itemsSold: 42,
  discountsGiven: 2800,
  avgOrderValue: 6583,
};
