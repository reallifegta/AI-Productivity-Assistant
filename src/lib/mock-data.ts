export type PriceTier = { minQty: number; maxQty: number | null; unitPrice: number };

export type ListingStatus = "Active" | "Draft" | "Out of stock";

export type Listing = {
  id: string;
  sku: string;
  name: string;
  subcategory: string;
  vendor: string;
  description: string;
  ingredients: string[];
  retailPrice: number;
  moq: number;
  tiers: PriceTier[];
  stock: number;
  leadTimeDays: number;
  madeToOrder: boolean;
  batchNumber: string;
  shelfLifeMonths: number;
  expiry: string;
  certified: boolean;
  image: string;
  status: ListingStatus;
  views: number;
  quotes: number;
  buyBoxWinRate: number;
  conversion: number;
};

export type Vendor = {
  id: string;
  name: string;
  location: string;
  speciality: string;
  listings: number;
  rating: number;
  since: string;
};

export type Order = {
  id: string;
  buyer: string;
  items: string;
  value: number;
  date: string;
  status: "Delivered" | "In transit" | "Consignment" | "Awaiting payment";
};

export const subcategories = [
  "Oils",
  "Shampoos",
  "Conditioners",
  "Edge Control",
  "Treatments",
  "Styling",
  "Equipment",
] as const;

export const vendors: Vendor[] = [
  {
    id: "V-01",
    name: "Mara Botanics",
    location: "Cape Town, ZA",
    speciality: "Cold-pressed scalp oils",
    listings: 14,
    rating: 4.8,
    since: "2021",
  },
  {
    id: "V-02",
    name: "Studio Nine Labs",
    location: "Atlanta, US",
    speciality: "Bond & protein treatments",
    listings: 22,
    rating: 4.6,
    since: "2019",
  },
  {
    id: "V-03",
    name: "Chebe & Co.",
    location: "Lagos, NG",
    speciality: "Heritage hair rituals",
    listings: 9,
    rating: 4.9,
    since: "2022",
  },
  {
    id: "V-04",
    name: "Verdant Formulations",
    location: "Manchester, UK",
    speciality: "Vegan salon backbar",
    listings: 17,
    rating: 4.4,
    since: "2018",
  },
];

export const seedListings: Listing[] = [
  {
    id: "L-1042",
    sku: "MB-ROS-100",
    name: "Rosemary Growth Oil 100ml",
    subcategory: "Oils",
    vendor: "Mara Botanics",
    description:
      "Cold-pressed rosemary and castor scalp oil formulated for density and edge regrowth. Salon backbar and retail ready.",
    ingredients: ["Rosemary", "Castor oil", "Peppermint", "Biotin"],
    retailPrice: 22,
    moq: 12,
    tiers: [
      { minQty: 1, maxQty: 10, unitPrice: 15 },
      { minQty: 11, maxQty: 49, unitPrice: 11.5 },
      { minQty: 50, maxQty: null, unitPrice: 8 },
    ],
    stock: 1840,
    leadTimeDays: 3,
    madeToOrder: false,
    batchNumber: "RGO-2608",
    shelfLifeMonths: 24,
    expiry: "2028-08-01",
    certified: true,
    image: "🌿",
    status: "Active",
    views: 3120,
    quotes: 48,
    buyBoxWinRate: 72,
    conversion: 4.2,
  },
  {
    id: "L-2210",
    sku: "S9-DCM-500",
    name: "Deep Conditioning Mask 500ml",
    subcategory: "Conditioners",
    vendor: "Studio Nine Labs",
    description:
      "Protein-balanced reconstructing mask for chemically treated and relaxed hair. Backbar pump included.",
    ingredients: ["Hydrolysed keratin", "Shea butter", "Panthenol"],
    retailPrice: 34,
    moq: 6,
    tiers: [
      { minQty: 1, maxQty: 10, unitPrice: 24 },
      { minQty: 11, maxQty: 49, unitPrice: 19 },
      { minQty: 50, maxQty: null, unitPrice: 14.5 },
    ],
    stock: 96,
    leadTimeDays: 7,
    madeToOrder: false,
    batchNumber: "DCM-2511",
    shelfLifeMonths: 18,
    expiry: "2027-11-15",
    certified: true,
    image: "🧴",
    status: "Active",
    views: 2410,
    quotes: 31,
    buyBoxWinRate: 58,
    conversion: 3.1,
  },
  {
    id: "L-3381",
    sku: "CC-EDG-60",
    name: "Chebe Edge Control Gel 60ml",
    subcategory: "Edge Control",
    vendor: "Chebe & Co.",
    description:
      "Flake-free, 24-hour hold edge gel with chebe powder and shea. No alcohol, safe for protective styling.",
    ingredients: ["Chebe", "Shea butter", "Aloe vera"],
    retailPrice: 14,
    moq: 24,
    tiers: [
      { minQty: 1, maxQty: 23, unitPrice: 9 },
      { minQty: 24, maxQty: 99, unitPrice: 6.75 },
      { minQty: 100, maxQty: null, unitPrice: 4.9 },
    ],
    stock: 4200,
    leadTimeDays: 2,
    madeToOrder: false,
    batchNumber: "EDG-2604",
    shelfLifeMonths: 30,
    expiry: "2029-02-10",
    certified: true,
    image: "💫",
    status: "Active",
    views: 5880,
    quotes: 74,
    buyBoxWinRate: 84,
    conversion: 6.4,
  },
  {
    id: "L-4127",
    sku: "VF-CLA-1L",
    name: "Clarifying Sulphate-Free Shampoo 1L",
    subcategory: "Shampoos",
    vendor: "Verdant Formulations",
    description: "Vegan backbar clarifier for build-up removal before colour services.",
    ingredients: ["Green tea", "Salicylic acid", "Glycerin"],
    retailPrice: 41,
    moq: 6,
    tiers: [
      { minQty: 1, maxQty: 9, unitPrice: 27 },
      { minQty: 10, maxQty: 39, unitPrice: 22 },
      { minQty: 40, maxQty: null, unitPrice: 17 },
    ],
    stock: 0,
    leadTimeDays: 21,
    madeToOrder: true,
    batchNumber: "CLA-2603",
    shelfLifeMonths: 24,
    expiry: "2028-03-30",
    certified: false,
    image: "🫧",
    status: "Out of stock",
    views: 1290,
    quotes: 12,
    buyBoxWinRate: 31,
    conversion: 1.6,
  },
  {
    id: "L-5509",
    sku: "S9-BON-250",
    name: "Bond Repair Treatment 250ml",
    subcategory: "Treatments",
    vendor: "Studio Nine Labs",
    description: "Two-step disulphide bond builder for bleach and relaxer services.",
    ingredients: ["Maleic acid", "Hydrolysed silk", "Biotin"],
    retailPrice: 58,
    moq: 4,
    tiers: [
      { minQty: 1, maxQty: 9, unitPrice: 39 },
      { minQty: 10, maxQty: 29, unitPrice: 32 },
      { minQty: 30, maxQty: null, unitPrice: 26 },
    ],
    stock: 310,
    leadTimeDays: 5,
    madeToOrder: false,
    batchNumber: "BON-2607",
    shelfLifeMonths: 24,
    expiry: "2028-07-04",
    certified: true,
    image: "🧪",
    status: "Active",
    views: 1980,
    quotes: 22,
    buyBoxWinRate: 46,
    conversion: 2.8,
  },
  {
    id: "L-6620",
    sku: "MB-STE-PRO",
    name: "Salon Hair Steamer Pro",
    subcategory: "Equipment",
    vendor: "Mara Botanics",
    description: "Rolling ozone hair steamer with digital timer. 12-month warranty.",
    ingredients: [],
    retailPrice: 480,
    moq: 1,
    tiers: [
      { minQty: 1, maxQty: 4, unitPrice: 340 },
      { minQty: 5, maxQty: null, unitPrice: 295 },
    ],
    stock: 18,
    leadTimeDays: 14,
    madeToOrder: false,
    batchNumber: "STE-2602",
    shelfLifeMonths: 0,
    expiry: "—",
    certified: true,
    image: "🛠️",
    status: "Draft",
    views: 420,
    quotes: 3,
    buyBoxWinRate: 12,
    conversion: 0.9,
  },
];

export const orders: Order[] = [
  {
    id: "ORD-8841",
    buyer: "Lumière Hair Studio",
    items: "Rosemary Growth Oil ×120",
    value: 960,
    date: "2 Aug 2026",
    status: "In transit",
  },
  {
    id: "ORD-8836",
    buyer: "The Gloss Room",
    items: "Deep Conditioning Mask ×40",
    value: 760,
    date: "1 Aug 2026",
    status: "Consignment",
  },
  {
    id: "ORD-8829",
    buyer: "Fade Theory Barbershop",
    items: "Edge Control Gel ×250",
    value: 1225,
    date: "29 Jul 2026",
    status: "Awaiting payment",
  },
  {
    id: "ORD-8814",
    buyer: "Halo Salon & Spa",
    items: "Bond Repair ×30, Mask ×12",
    value: 1008,
    date: "26 Jul 2026",
    status: "Delivered",
  },
  {
    id: "ORD-8802",
    buyer: "Atelier Coiffure",
    items: "Rosemary Growth Oil ×300",
    value: 2400,
    date: "22 Jul 2026",
    status: "Delivered",
  },
];

export const stats = [
  { label: "Gross wholesale volume (MTD)", value: "$142,880", change: "+18.4%" },
  { label: "Active listings", value: "62", change: "5 pending review" },
  { label: "Open quote requests", value: "27", change: "9 awaiting reply" },
  { label: "Buy Box win rate", value: "64%", change: "+6 pts vs. Jul" },
];

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

export const formatMoney = (value: number) => money.format(value);

export const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-US").format(value);

export const tierLabel = (tier: PriceTier) =>
  tier.maxQty === null ? `${tier.minQty}+ units` : `${tier.minQty}-${tier.maxQty} units`;

export const bestTierPrice = (listing: Listing) =>
  Math.min(...listing.tiers.map((tier) => tier.unitPrice));
