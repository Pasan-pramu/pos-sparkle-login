export type Category = "All" | "Protein" | "Creatine" | "Pre-Workout" | "Vitamins" | "Fat Burners" | "Accessories";

export interface ProductVariant {
  id: string;
  flavor: string;
  size: string;
  retailPrice: number;
  wholesalePrice: number;
  stock: number;
}

export interface Product {
  id: string;
  name: string;
  category: Category;
  variants: ProductVariant[];
  image?: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  flavor: string;
  size: string;
  qty: number;
  unitPrice: number;
  lineTotal: number;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  tier: "Retail" | "Wholesale";
}

export type PaymentMethod = "cash" | "card" | "mobile" | "bank";

export interface PaymentEntry {
  id: string;
  method: PaymentMethod;
  amount: number;
}

export const PRODUCTS: Product[] = [
  {
    id: "p1", name: "Gold Standard Whey", category: "Protein",
    variants: [
      { id: "v1a", flavor: "Chocolate", size: "2kg", retailPrice: 18500, wholesalePrice: 16200, stock: 14 },
      { id: "v1b", flavor: "Vanilla", size: "2kg", retailPrice: 18500, wholesalePrice: 16200, stock: 8 },
      { id: "v1c", flavor: "Chocolate", size: "5lb", retailPrice: 24900, wholesalePrice: 21500, stock: 3 },
    ],
  },
  {
    id: "p2", name: "Creatine Monohydrate", category: "Creatine",
    variants: [
      { id: "v2a", flavor: "Unflavored", size: "500g", retailPrice: 6500, wholesalePrice: 5400, stock: 22 },
      { id: "v2b", flavor: "Unflavored", size: "1kg", retailPrice: 11500, wholesalePrice: 9800, stock: 2 },
    ],
  },
  {
    id: "p3", name: "C4 Pre-Workout", category: "Pre-Workout",
    variants: [
      { id: "v3a", flavor: "Fruit Punch", size: "30srv", retailPrice: 8900, wholesalePrice: 7600, stock: 11 },
      { id: "v3b", flavor: "Blue Razz", size: "30srv", retailPrice: 8900, wholesalePrice: 7600, stock: 6 },
    ],
  },
  {
    id: "p4", name: "Omega-3 Fish Oil", category: "Vitamins",
    variants: [
      { id: "v4a", flavor: "N/A", size: "120 caps", retailPrice: 4200, wholesalePrice: 3500, stock: 30 },
    ],
  },
  {
    id: "p5", name: "L-Carnitine Liquid", category: "Fat Burners",
    variants: [
      { id: "v5a", flavor: "Orange", size: "500ml", retailPrice: 5800, wholesalePrice: 4900, stock: 9 },
      { id: "v5b", flavor: "Berry", size: "500ml", retailPrice: 5800, wholesalePrice: 4900, stock: 1 },
    ],
  },
  {
    id: "p6", name: "BCAA Powder", category: "Protein",
    variants: [
      { id: "v6a", flavor: "Watermelon", size: "300g", retailPrice: 7200, wholesalePrice: 6100, stock: 15 },
      { id: "v6b", flavor: "Lemon", size: "300g", retailPrice: 7200, wholesalePrice: 6100, stock: 4 },
    ],
  },
  {
    id: "p7", name: "Multivitamin Daily", category: "Vitamins",
    variants: [
      { id: "v7a", flavor: "N/A", size: "60 tabs", retailPrice: 3200, wholesalePrice: 2700, stock: 25 },
    ],
  },
  {
    id: "p8", name: "Shaker Bottle", category: "Accessories",
    variants: [
      { id: "v8a", flavor: "Black", size: "700ml", retailPrice: 1800, wholesalePrice: 1400, stock: 40 },
      { id: "v8b", flavor: "Blue", size: "700ml", retailPrice: 1800, wholesalePrice: 1400, stock: 18 },
    ],
  },
  {
    id: "p9", name: "Mass Gainer Pro", category: "Protein",
    variants: [
      { id: "v9a", flavor: "Chocolate", size: "3kg", retailPrice: 14500, wholesalePrice: 12200, stock: 7 },
      { id: "v9b", flavor: "Strawberry", size: "3kg", retailPrice: 14500, wholesalePrice: 12200, stock: 0 },
    ],
  },
  {
    id: "p10", name: "Fat Burner Extreme", category: "Fat Burners",
    variants: [
      { id: "v10a", flavor: "N/A", size: "90 caps", retailPrice: 6800, wholesalePrice: 5700, stock: 12 },
    ],
  },
  {
    id: "p11", name: "Glutamine Powder", category: "Creatine",
    variants: [
      { id: "v11a", flavor: "Unflavored", size: "500g", retailPrice: 5500, wholesalePrice: 4600, stock: 16 },
    ],
  },
  {
    id: "p12", name: "Gym Gloves", category: "Accessories",
    variants: [
      { id: "v12a", flavor: "Black", size: "M", retailPrice: 2500, wholesalePrice: 2000, stock: 10 },
      { id: "v12b", flavor: "Black", size: "L", retailPrice: 2500, wholesalePrice: 2000, stock: 5 },
    ],
  },
];

export const CUSTOMERS: Customer[] = [
  { id: "c1", name: "Kamal Senanayake", phone: "077-1234567", tier: "Retail" },
  { id: "c2", name: "Dinesh Rajapaksa", phone: "071-9876543", tier: "Wholesale" },
  { id: "c3", name: "Sunil Wickrama", phone: "076-5551234", tier: "Retail" },
  { id: "c4", name: "Asanka Thilakara", phone: "078-3334444", tier: "Wholesale" },
  { id: "c5", name: "Ruwan Kumara", phone: "070-8889999", tier: "Retail" },
];
