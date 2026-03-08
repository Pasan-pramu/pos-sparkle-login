export interface PMVariant {
  id: string;
  flavor: string;
  size: string;
  sku: string;
  retailPrice: number;
  wholesalePrice: number;
  stock: number;
  branch1Qty: number;
  branch2Qty: number;
  branch3Qty: number;
  enabled: boolean;
}

export interface PMProduct {
  id: string;
  name: string;
  sku: string;
  category: string;
  brand: string;
  description: string;
  retailPrice: number;
  wholesalePrice: number;
  reorderLevel: number;
  active: boolean;
  visibleOnPOS: boolean;
  images: string[];
  variants: PMVariant[];
  createdAt: string;
}

export const categoryColors: Record<string, string> = {
  Protein: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Creatine: "bg-purple-500/20 text-purple-400 border-purple-500/30",
  "Pre-Workout": "bg-orange-500/20 text-orange-400 border-orange-500/30",
  Vitamins: "bg-green-500/20 text-green-400 border-green-500/30",
  "Fat Burners": "bg-red-500/20 text-red-400 border-red-500/30",
  Accessories: "bg-gray-500/20 text-gray-400 border-gray-500/30",
};

export const PM_CATEGORIES = ["All", "Protein", "Creatine", "Pre-Workout", "Vitamins", "Fat Burners", "Accessories"];
export const PM_BRANDS = ["All", "Dymatize", "MuscleTech", "Optimum Nutrition", "BSN", "Cellucor", "Universal"];

export const pmProducts: PMProduct[] = [
  {
    id: "pm1", name: "ISO 100 Whey Protein", sku: "DYM-ISO100", category: "Protein", brand: "Dymatize",
    description: "Premium hydrolyzed whey protein isolate for fast absorption and muscle recovery.",
    retailPrice: 18500, wholesalePrice: 16200, reorderLevel: 15, active: true, visibleOnPOS: true,
    images: [], createdAt: "2025-12-01",
    variants: [
      { id: "pm1a", flavor: "Chocolate", size: "1kg", sku: "DYM-ISO100-CH-1", retailPrice: 18500, wholesalePrice: 16200, stock: 40, branch1Qty: 10, branch2Qty: 8, branch3Qty: 5, enabled: true },
      { id: "pm1b", flavor: "Chocolate", size: "2kg", sku: "DYM-ISO100-CH-2", retailPrice: 34500, wholesalePrice: 30200, stock: 25, branch1Qty: 5, branch2Qty: 3, branch3Qty: 2, enabled: true },
      { id: "pm1c", flavor: "Vanilla", size: "1kg", sku: "DYM-ISO100-VN-1", retailPrice: 18500, wholesalePrice: 16200, stock: 35, branch1Qty: 7, branch2Qty: 5, branch3Qty: 3, enabled: true },
      { id: "pm1d", flavor: "Vanilla", size: "2kg", sku: "DYM-ISO100-VN-2", retailPrice: 34500, wholesalePrice: 30200, stock: 20, branch1Qty: 3, branch2Qty: 2, branch3Qty: 2, enabled: true },
      { id: "pm1e", flavor: "Strawberry", size: "1kg", sku: "DYM-ISO100-ST-1", retailPrice: 18500, wholesalePrice: 16200, stock: 0, branch1Qty: 0, branch2Qty: 0, branch3Qty: 0, enabled: false },
    ],
  },
  {
    id: "pm2", name: "Nitro-Tech Whey Gold", sku: "MT-NTGOLD", category: "Protein", brand: "MuscleTech",
    description: "Pure whey protein peptides and isolate for superior muscle building performance.",
    retailPrice: 15900, wholesalePrice: 13800, reorderLevel: 12, active: true, visibleOnPOS: true,
    images: [], createdAt: "2025-11-15",
    variants: [
      { id: "pm2a", flavor: "Double Rich Chocolate", size: "1kg", sku: "MT-NT-DRC-1", retailPrice: 15900, wholesalePrice: 13800, stock: 30, branch1Qty: 5, branch2Qty: 4, branch3Qty: 3, enabled: true },
      { id: "pm2b", flavor: "Double Rich Chocolate", size: "2.5kg", sku: "MT-NT-DRC-25", retailPrice: 38500, wholesalePrice: 33200, stock: 20, branch1Qty: 5, branch2Qty: 3, branch3Qty: 2, enabled: true },
      { id: "pm2c", flavor: "Cookies & Cream", size: "1kg", sku: "MT-NT-CC-1", retailPrice: 15900, wholesalePrice: 13800, stock: 35, branch1Qty: 5, branch2Qty: 3, branch3Qty: 3, enabled: true },
    ],
  },
  {
    id: "pm3", name: "Creatine Monohydrate", sku: "ON-CREAT", category: "Creatine", brand: "Optimum Nutrition",
    description: "Micronized creatine monohydrate for strength and power output.",
    retailPrice: 6500, wholesalePrice: 5400, reorderLevel: 20, active: true, visibleOnPOS: true,
    images: [], createdAt: "2025-10-20",
    variants: [
      { id: "pm3a", flavor: "Unflavored", size: "300g", sku: "ON-CR-UF-300", retailPrice: 6500, wholesalePrice: 5400, stock: 100, branch1Qty: 20, branch2Qty: 15, branch3Qty: 12, enabled: true },
      { id: "pm3b", flavor: "Unflavored", size: "600g", sku: "ON-CR-UF-600", retailPrice: 11500, wholesalePrice: 9800, stock: 100, branch1Qty: 20, branch2Qty: 15, branch3Qty: 13, enabled: true },
    ],
  },
  {
    id: "pm4", name: "C4 Original Pre-Workout", sku: "CEL-C4OG", category: "Pre-Workout", brand: "Cellucor",
    description: "America's #1 selling pre-workout for explosive energy and performance.",
    retailPrice: 8900, wholesalePrice: 7600, reorderLevel: 10, active: true, visibleOnPOS: true,
    images: [], createdAt: "2026-01-05",
    variants: [
      { id: "pm4a", flavor: "Fruit Punch", size: "30srv", sku: "CEL-C4-FP-30", retailPrice: 8900, wholesalePrice: 7600, stock: 15, branch1Qty: 3, branch2Qty: 2, branch3Qty: 1, enabled: true },
      { id: "pm4b", flavor: "Watermelon", size: "30srv", sku: "CEL-C4-WM-30", retailPrice: 8900, wholesalePrice: 7600, stock: 15, branch1Qty: 3, branch2Qty: 2, branch3Qty: 1, enabled: true },
      { id: "pm4c", flavor: "Blue Razz", size: "30srv", sku: "CEL-C4-BR-30", retailPrice: 8900, wholesalePrice: 7600, stock: 15, branch1Qty: 2, branch2Qty: 1, branch3Qty: 1, enabled: true },
    ],
  },
  {
    id: "pm5", name: "Gold Standard 100% Whey", sku: "ON-GS100", category: "Protein", brand: "Optimum Nutrition",
    description: "The world's best-selling whey protein powder.",
    retailPrice: 17500, wholesalePrice: 15200, reorderLevel: 20, active: true, visibleOnPOS: true,
    images: [], createdAt: "2025-09-10",
    variants: [
      { id: "pm5a", flavor: "Double Rich Chocolate", size: "2lb", sku: "ON-GS-DRC-2", retailPrice: 17500, wholesalePrice: 15200, stock: 50, branch1Qty: 10, branch2Qty: 8, branch3Qty: 6, enabled: true },
      { id: "pm5b", flavor: "Vanilla Ice Cream", size: "2lb", sku: "ON-GS-VIC-2", retailPrice: 17500, wholesalePrice: 15200, stock: 50, branch1Qty: 10, branch2Qty: 7, branch3Qty: 6, enabled: true },
      { id: "pm5c", flavor: "Mocha Cappuccino", size: "2lb", sku: "ON-GS-MC-2", retailPrice: 17500, wholesalePrice: 15200, stock: 50, branch1Qty: 10, branch2Qty: 7, branch3Qty: 6, enabled: true },
    ],
  },
  {
    id: "pm6", name: "Opti-Men Multivitamin", sku: "ON-OPTIM", category: "Vitamins", brand: "Optimum Nutrition",
    description: "Comprehensive daily multivitamin for active men.",
    retailPrice: 4200, wholesalePrice: 3500, reorderLevel: 10, active: true, visibleOnPOS: true,
    images: [], createdAt: "2026-01-20",
    variants: [
      { id: "pm6a", flavor: "N/A", size: "90 tabs", sku: "ON-OM-90", retailPrice: 4200, wholesalePrice: 3500, stock: 30, branch1Qty: 1, branch2Qty: 3, branch3Qty: 2, enabled: true },
      { id: "pm6b", flavor: "N/A", size: "150 tabs", sku: "ON-OM-150", retailPrice: 6800, wholesalePrice: 5700, stock: 30, branch1Qty: 1, branch2Qty: 2, branch3Qty: 1, enabled: true },
    ],
  },
  {
    id: "pm7", name: "Hydroxycut Hardcore Elite", sku: "MT-HXCUT", category: "Fat Burners", brand: "MuscleTech",
    description: "Advanced weight loss formula with key ingredients.",
    retailPrice: 6800, wholesalePrice: 5700, reorderLevel: 8, active: true, visibleOnPOS: true,
    images: [], createdAt: "2026-02-01",
    variants: [
      { id: "pm7a", flavor: "N/A", size: "100 caps", sku: "MT-HX-100", retailPrice: 6800, wholesalePrice: 5700, stock: 15, branch1Qty: 2, branch2Qty: 1, branch3Qty: 1, enabled: true },
      { id: "pm7b", flavor: "N/A", size: "50 caps", sku: "MT-HX-50", retailPrice: 3800, wholesalePrice: 3200, stock: 15, branch1Qty: 1, branch2Qty: 1, branch3Qty: 0, enabled: true },
    ],
  },
  {
    id: "pm8", name: "N.O.-Xplode Pre-Workout", sku: "BSN-NOXP", category: "Pre-Workout", brand: "BSN",
    description: "Legendary pre-workout igniter for extreme energy.",
    retailPrice: 9200, wholesalePrice: 7900, reorderLevel: 10, active: false, visibleOnPOS: false,
    images: [], createdAt: "2025-08-15",
    variants: [
      { id: "pm8a", flavor: "Fruit Punch", size: "30srv", sku: "BSN-NO-FP-30", retailPrice: 9200, wholesalePrice: 7900, stock: 0, branch1Qty: 0, branch2Qty: 1, branch3Qty: 0, enabled: true },
      { id: "pm8b", flavor: "Watermelon", size: "30srv", sku: "BSN-NO-WM-30", retailPrice: 9200, wholesalePrice: 7900, stock: 0, branch1Qty: 0, branch2Qty: 0, branch3Qty: 0, enabled: true },
    ],
  },
  {
    id: "pm9", name: "Shaker Bottle Pro", sku: "ACC-SHKR", category: "Accessories", brand: "Universal",
    description: "BPA-free shaker with mixing ball and storage compartment.",
    retailPrice: 1800, wholesalePrice: 1400, reorderLevel: 15, active: true, visibleOnPOS: true,
    images: [], createdAt: "2026-02-20",
    variants: [
      { id: "pm9a", flavor: "Black", size: "700ml", sku: "ACC-SH-BK-700", retailPrice: 1800, wholesalePrice: 1400, stock: 40, branch1Qty: 12, branch2Qty: 10, branch3Qty: 8, enabled: true },
      { id: "pm9b", flavor: "Blue", size: "700ml", sku: "ACC-SH-BL-700", retailPrice: 1800, wholesalePrice: 1400, stock: 18, branch1Qty: 5, branch2Qty: 4, branch3Qty: 3, enabled: true },
      { id: "pm9c", flavor: "Red", size: "500ml", sku: "ACC-SH-RD-500", retailPrice: 1500, wholesalePrice: 1200, stock: 2, branch1Qty: 1, branch2Qty: 1, branch3Qty: 0, enabled: true },
    ],
  },
  {
    id: "pm10", name: "Gym Gloves Premium", sku: "ACC-GLVP", category: "Accessories", brand: "Universal",
    description: "Premium leather gym gloves with wrist support.",
    retailPrice: 2500, wholesalePrice: 2000, reorderLevel: 8, active: true, visibleOnPOS: true,
    images: [], createdAt: "2026-03-01",
    variants: [
      { id: "pm10a", flavor: "Black", size: "M", sku: "ACC-GL-BK-M", retailPrice: 2500, wholesalePrice: 2000, stock: 10, branch1Qty: 3, branch2Qty: 2, branch3Qty: 2, enabled: true },
      { id: "pm10b", flavor: "Black", size: "L", sku: "ACC-GL-BK-L", retailPrice: 2500, wholesalePrice: 2000, stock: 5, branch1Qty: 2, branch2Qty: 1, branch3Qty: 1, enabled: true },
      { id: "pm10c", flavor: "Black", size: "XL", sku: "ACC-GL-BK-XL", retailPrice: 2500, wholesalePrice: 2000, stock: 3, branch1Qty: 1, branch2Qty: 1, branch3Qty: 0, enabled: true },
    ],
  },
];
