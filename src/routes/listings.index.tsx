import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { PlusCircle, TrendingUp } from "lucide-react";
import { toast } from "sonner";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { updateListing, useListings } from "@/lib/catalog-store";
import {
  bestTierPrice,
  formatMoney,
  formatNumber,
  subcategories,
  tierLabel,
  type ListingStatus,
} from "@/lib/mock-data";

export const Route = createFileRoute("/listings/")({
  head: () => ({
    meta: [
      { title: "Product Catalog Manager | BeautyTrade Connect" },
      {
        name: "description",
        content:
          "Edit stock levels, adjust tiered wholesale pricing, toggle listing status and monitor Buy Box performance for every hair care listing.",
      },
      { property: "og:title", content: "Product Catalog Manager | BeautyTrade Connect" },
      {
        property: "og:description",
        content: "Interactive catalog table for hair care manufacturers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CatalogManager,
});

const statusTone = (status: ListingStatus) =>
  status === "Active"
    ? "bg-primary/15 text-primary"
    : status === "Draft"
      ? "bg-muted text-muted-foreground"
      : "bg-destructive/15 text-destructive";

function CatalogManager() {
  const listings = useListings();
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = listings.filter(
    (listing) =>
      (category === "All" || listing.subcategory === category) &&
      (listing.name.toLowerCase().includes(query.toLowerCase()) ||
        listing.sku.toLowerCase().includes(query.toLowerCase())),
  );

  return (
    <DashboardLayout
      title="Product catalog manager"
      description="Stock, wholesale pricing, listing status and Buy Box performance"
    >
      <div className="space-y-5">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 sm:flex sm:flex-wrap">
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search product or SKU"
            className="sm:max-w-xs"
          />
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All sub-categories</SelectItem>
              {subcategories.map((item) => (
                <SelectItem key={item} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button asChild className="sm:ml-auto">
            <Link to="/listings/new">
              <PlusCircle className="mr-1.5 h-4 w-4" />
              Add new product
            </Link>
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              {filtered.length} listing{filtered.length === 1 ? "" : "s"}
            </CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[220px]">Product</TableHead>
                  <TableHead>Tiers</TableHead>
                  <TableHead className="w-28">Stock</TableHead>
                  <TableHead className="w-32">Bulk price</TableHead>
                  <TableHead className="w-40">Status</TableHead>
                  <TableHead className="min-w-[180px]">Performance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((listing) => (
                  <TableRow key={listing.id}>
                    <TableCell>
                      <p className="font-medium">
                        {listing.image} {listing.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {listing.sku} · {listing.subcategory} · MoQ {listing.moq}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Batch {listing.batchNumber} · exp {listing.expiry}
                      </p>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {listing.tiers.map((tier) => (
                        <p key={tier.minQty}>
                          {tierLabel(tier)} @ {formatMoney(tier.unitPrice)}
                        </p>
                      ))}
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        min={0}
                        value={listing.stock}
                        onChange={(event) =>
                          updateListing(listing.id, {
                            stock: Math.max(0, Number(event.target.value) || 0),
                          })
                        }
                        className="h-8 w-24"
                      />
                    </TableCell>
                    <TableCell>
                      <Input
                        type="number"
                        min={0}
                        step="0.5"
                        value={bestTierPrice(listing)}
                        onChange={(event) => {
                          const price = Math.max(0, Number(event.target.value) || 0);
                          const tiers = [...listing.tiers];
                          const last = tiers[tiers.length - 1];
                          if (last) tiers[tiers.length - 1] = { ...last, unitPrice: price };
                          updateListing(listing.id, { tiers });
                        }}
                        className="h-8 w-28"
                      />
                    </TableCell>
                    <TableCell>
                      <Select
                        value={listing.status}
                        onValueChange={(value) => {
                          updateListing(listing.id, { status: value as ListingStatus });
                          toast.success(`${listing.name} set to ${value}`);
                        }}
                      >
                        <SelectTrigger className="h-8 w-36">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Active">Active</SelectItem>
                          <SelectItem value="Draft">Draft</SelectItem>
                          <SelectItem value="Out of stock">Out of stock</SelectItem>
                        </SelectContent>
                      </Select>
                      <Badge
                        variant="secondary"
                        className={`mt-2 ${statusTone(listing.status)}`}
                      >
                        {listing.madeToOrder
                          ? `Made to order · ${listing.leadTimeDays}d`
                          : `Ships in ${listing.leadTimeDays}d`}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1.5">
                        <p className="flex items-center gap-1 text-xs text-muted-foreground">
                          <TrendingUp className="h-3.5 w-3.5 text-primary" />
                          Buy Box {listing.buyBoxWinRate}%
                        </p>
                        <Progress value={listing.buyBoxWinRate} className="h-1.5" />
                        <p className="text-xs text-muted-foreground">
                          {formatNumber(listing.views)} views · {listing.quotes} quotes ·{" "}
                          {listing.conversion}% CVR
                        </p>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
