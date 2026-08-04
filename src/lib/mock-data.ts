export type Product = {
  id: string;
  name: string;
  category: string;
  formulator: string;
  wholesale: number;
  stock: number;
  status: "In stock" | "Low stock" | "Backorder";
};

export type Order = {
  id: string;
  salon: string;
  items: string;
  value: number;
  date: string;
  status: "Delivered" | "In transit" | "Consignment" | "Awaiting payment";
};

export const products: Product[] = [
  {
    id: "BT-1042",
    name: "Rosehip Repair Serum 30ml",
    category: "Skincare",
    formulator: "Mara Botanics",
    wholesale: 148,
    stock: 320,
    status: "In stock",
  },
  {
    id: "BT-2210",
    name: "Keratin Bond Treatment 500ml",
    category: "Haircare",
    formulator: "Studio Nine Labs",
    wholesale: 265,
    stock: 48,
    status: "Low stock",
  },
  {
    id: "BT-3381",
    name: "Cold-Pressed Cuticle Oil 15ml",
    category: "Nailcare",
    formulator: "Olea & Co.",
    wholesale: 62,
    stock: 910,
    status: "In stock",
  },
  {
    id: "BT-4127",
    name: "Marula Scalp Detox Mask 1L",
    category: "Haircare",
    formulator: "Verdant Formulations",
    wholesale: 390,
    stock: 0,
    status: "Backorder",
  },
  {
    id: "BT-5509",
    name: "Barrier Balm Pro Refill 2kg",
    category: "Skincare",
    formulator: "Mara Botanics",
    wholesale: 720,
    stock: 74,
    status: "Low stock",
  },
];

export const orders: Order[] = [
  {
    id: "ORD-8841",
    salon: "Lumière Hair Studio",
    items: "Keratin Bond ×12, Cuticle Oil ×40",
    value: 5660,
    date: "2 Aug 2026",
    status: "In transit",
  },
  {
    id: "ORD-8836",
    salon: "The Gloss Room",
    items: "Rosehip Serum ×24",
    value: 3552,
    date: "1 Aug 2026",
    status: "Consignment",
  },
  {
    id: "ORD-8829",
    salon: "Nova Beauty Bar",
    items: "Barrier Balm Refill ×6",
    value: 4320,
    date: "29 Jul 2026",
    status: "Awaiting payment",
  },
  {
    id: "ORD-8814",
    salon: "Halo Salon & Spa",
    items: "Scalp Detox Mask ×10, Serum ×15",
    value: 6120,
    date: "26 Jul 2026",
    status: "Delivered",
  },
  {
    id: "ORD-8802",
    salon: "Atelier Coiffure",
    items: "Cuticle Oil ×120",
    value: 7440,
    date: "22 Jul 2026",
    status: "Delivered",
  },
];

export const stats = [
  { label: "Wholesale revenue (MTD)", value: "R 412,880", change: "+18.4%" },
  { label: "Active salon accounts", value: "63", change: "+5 this month" },
  { label: "Consignment stock value", value: "R 96,240", change: "9 salons" },
  { label: "Reorders due this week", value: "7", change: "3 high priority" },
];

export const salesTrend = [
  { month: "Feb", revenue: 182 },
  { month: "Mar", revenue: 214 },
  { month: "Apr", revenue: 248 },
  { month: "May", revenue: 301 },
  { month: "Jun", revenue: 352 },
  { month: "Jul", revenue: 413 },
];
