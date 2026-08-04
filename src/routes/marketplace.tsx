import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BadgeCheck, PackageCheck, Search, TrendingDown } from "lucide-react";
import { toast } from "sonner";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useListings } from "@/lib/catalog-store";
import {
  bestTierPrice,
  formatMoney,
  subcategories,
  tierLabel,
  vendors,
  type Listing,
} from "@/lib/mock-data";

export const Route = createFileRoute("/marketplace")({
  head: () => ({
    meta: [
      { title: "Wholesale Hair Care Storefront | BeautyTrade Connect" },
      {
        name: "description",
        content:
          "Browse manufacturer-direct hair care products, filter by ingredient and price tier, and request bulk wholesale quotes for your salon or barbershop.",
      },
      { property: "og:title", content: "Wholesale Hair Care Storefront" },
      {
        property: "og:description",
        content: "Manufacturer-direct oils, shampoos, conditioners and edge control in bulk.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Storefront;
});

const priceTiers = ["All", "Under $10", "$10 – $25", "$25+"] as const;

function Storefront() {
  const listings = useListings().filter((listing) => listing.status !== "Draft");
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [vendor, setVendor] = useState("All");
  const [tier, setTier] = useState<string>("All");
  const [active, setActive] = useState<Listing | null>(null);

  const matchTier = (price: number) =>
    tier === "All"
      ? true
      : tier === "Under $10"
        ? price < 10
        : tier === "$10 – $25"
          ? price >= 10 && price <= 25
          : price > 25;

  const results = listings.filter((listing) => {
    const q = query.toLowerCase().trim();
    const matchesQuery =
      !q ||
      listing.name.toLowerCase().includes(q) ||
      listing.ingredients.some((item) => item.toLowerCase().includes(q));
    return (
      matchesQuery &&
      (category === "All" || listing.subcategory === category) &&
      (vendor === "All" || listing.vendor === vendor) &&
      matchTier(bestTierPrice(listing))
    );
  });

  return (
    <DashboardLayout
      title="Buyer storefront"
      description="Manufacturer-direct hair care, ready for bulk ordering"
    >
      <div className="space-y-5">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search product or ingredient (rosemary, chebe…)"
              className="pl-9"
            />
          </div>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All categories</SelectItem>
              {subcategories.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={vendor} onValueChange={setVendor}>
            <SelectTrigger>
              <SelectValue placeholder="Manufacturer" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All manufacturers</SelectItem>
              {vendors.map((item) => (
                <SelectItem key={item.id} value={item.name}>
                  {item.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={tier} onValueChange={setTier}>
            <SelectTrigger>
              <SelectValue placeholder="Price tier" />
            </SelectTrigger>
            <SelectContent>
              {priceTiers.map((item) => (
                <SelectItem key={item} value={item}>
                  {item === "All" ? "All price tiers" : item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((listing) => (
            <Card
              key={listing.id}
              className="cursor-pointer transition-colors hover:border-primary/60"
              onClick={() => setActive(listing)}
            >
              <CardContent className="space-y-3 pt-6">
                <div className="grid h-28 place-items-center rounded-lg bg-muted text-5xl">
                  {listing.image}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{listing.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {listing.vendor} · {listing.subcategory}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <Badge variant="secondary" className="bg-primary/15 text-primary">
                    <BadgeCheck className="mr-1 h-3 w-3" /> Manufacturer Direct
                  </Badge>
                  {listing.stock > 0 ? (
                    <Badge variant="secondary" className="bg-primary/10 text-primary">
                      <PackageCheck className="mr-1 h-3 w-3" /> In Stock
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="bg-destructive/15 text-destructive">
                      Made to order
                    </Badge>
                  )}
                  {listing.tiers.length > 1 && (
                    <Badge variant="secondary" className="bg-muted text-muted-foreground">
                      <TrendingDown className="mr-1 h-3 w-3" /> Bulk Tier Discount
                    </Badge>
                  )}
                </div>
                <p className="text-sm">
                  From{" "}
                  <span className="font-semibold text-primary">
                    {formatMoney(bestTierPrice(listing))}
                  </span>{" "}
                  <span className="text-xs text-muted-foreground">
                    /unit · MoQ {listing.moq}
                  </span>
                </p>
              </CardContent>
            </Card>
          ))}
          {results.length === 0 && (
            <p className="text-sm text-muted-foreground">
              No products match those filters yet.
            </p>
          )}
        </div>
      </div>

      <Dialog open={Boolean(active)} onOpenChange={(open) => !open && setActive(null)}>
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          {active && (
            <>
              <DialogHeader>
                <DialogTitle>{active.name}</DialogTitle>
                <DialogDescription>
                  {active.vendor} · {active.subcategory} · SKU {active.sku}
                </DialogDescription>
              </DialogHeader>

              <div className="grid h-40 place-items-center rounded-lg bg-muted text-7xl">
                {active.image}
              </div>

              <p className="text-sm text-muted-foreground">{active.description}</p>

              <div>
                <p className="mb-2 text-sm font-semibold">Tiered wholesale pricing</p>
                <div className="overflow-hidden rounded-lg border border-border">
                  {active.tiers.map((t) => (
                    <div
                      key={t.minQty}
                      className="flex justify-between border-b border-border px-3 py-2 text-sm last:border-0"
                    >
                      <span>{tierLabel(t)}</span>
                      <span className="font-medium">{formatMoney(t.unitPrice)} / unit</span>
                    </div>
                  ))}
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  RRP {formatMoney(active.retailPrice)} · MoQ {active.moq} units ·{" "}
                  {active.madeToOrder ? "Made to order" : `${active.stock} in stock`} · lead
                  time {active.leadTimeDays} days
                </p>
              </div>

              {active.ingredients.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {active.ingredients.map((item) => (
                    <Badge key={item} variant="secondary">
                      {item}
                    </Badge>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-2">
                <Button
                  className="flex-1"
                  onClick={() => toast.success(`Quote request sent to ${active.vendor}`)}
                >
                  Request wholesale quote
                </Button>
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => toast.success(`${active.name} added to bulk cart`)}
                >
                  Add to cart
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
