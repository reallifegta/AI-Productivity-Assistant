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

export const categories = [
  "Salon furniture and chairs",
  "Salon equipment",
  "Hair products",
  "Wigs and extensions",
  "Skincare and spa",
  "Makeup",
  "Nails",
  "Lashes and brows",
  "Barbershop supplies",
  "Disposables and consumables",
  "Packaging and branding",
] as const;

// Catalogue content is intentionally empty until real suppliers add approved listings.
export const subcategories: readonly string[] = categories;
export const vendors: Vendor[] = [];
export const seedListings: Listing[] = [];
export const orders: Order[] = [];
export const stats: { label: string; value: string; change: string }[] = [];

const money = new Intl.NumberFormat("en-ZA", {
  style: "currency",
  currency: "ZAR",
  maximumFractionDigits: 2,
});

export const formatMoney = (value: number) => money.format(value);

export const formatNumber = (value: number) => new Intl.NumberFormat("en-ZA").format(value);

export const tierLabel = (tier: PriceTier) =>
  tier.maxQty === null ? `${tier.minQty}+ units` : `${tier.minQty}-${tier.maxQty} units`;

export const bestTierPrice = (listing: Listing) =>
  Math.min(...listing.tiers.map((tier) => tier.unitPrice));
