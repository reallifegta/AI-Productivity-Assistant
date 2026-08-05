import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Boxes,
  CalendarClock,
  Mail,
  MessagesSquare,
  NotebookPen,
  Store,
  Wand2,
} from "lucide-react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useListings } from "@/lib/catalog-store";
import {
  bestTierPrice,
  formatMoney,
  formatNumber,
  orders,
  stats,
  vendors,
} from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Seller Dashboard | BeautyTrade Connect Manufacturer Portal" },
      {
        name: "description",
        content:
          "Manufacturer self-service portal for hair care brands: list products, manage wholesale tiers, track Buy Box performance and sell to salons in bulk.",
      },
      { property: "og:title", content: "BeautyTrade Connect — Manufacturer Portal" },
      {
        property: "og:description",
        content:
          "List hair care products, set tiered wholesale pricing and reach salons, barbershops and stockists.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Dashboard,
});

const shortcuts = [
  { title: "Catalog manager", url: "/listings", icon: Boxes, copy: "Stock, price, status" },
  { title: "Buyer storefront", url: "/marketplace", icon: Store, copy: "See what buyers see" },
  { title: "Listing copywriter", url: "/copywriter", icon: Wand2, copy: "Titles, bullets, SEO" },
  { title: "Outreach emails", url: "/email", icon: Mail, copy: "Pitch new stockists" },
  { title: "Meeting notes", url: "/meetings", icon: NotebookPen, copy: "Buyer call summaries" },
  { title: "Reorder planner", url: "/planner", icon: CalendarClock, copy: "Batch run dates" },
  { title: "BeautyTrade AI", url: "/assistant", icon: MessagesSquare, copy: "Margins & advice" },
];

const statusTone = (status: string) =>
  status === "Delivered" || status === "Active"
    ? "bg-primary/15 text-primary"
    : status === "Out of stock" || status === "Awaiting payment"
      ? "bg-destructive/15 text-destructive"
      : "bg-muted text-muted-foreground";

function Dashboard() {
  const listings = useListings();

  return (
    <DashboardLayout
      title="Seller dashboard"
      description="Listing performance, live stock and recent bulk orders"
    >
      <div className="mx-auto w-full max-w-[1400px] space-y-6">
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label} className="card-elevated border-0 shadow-none">
              <CardContent className="flex h-full flex-col p-5">
                <p className="text-xs font-medium tracking-wide text-muted-foreground">
                  {stat.label}
                </p>
                <p className="mt-3 text-3xl font-bold leading-none tracking-tight tabular-nums">
                  {stat.value}
                </p>
                <span
                  className={`metric-badge mt-3 self-start ${
                    stat.change.startsWith("+")
                      ? "bg-primary/12 text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {stat.change}
                </span>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {shortcuts.map((item) => (
            <Link key={item.url} to={item.url} className="group block h-full">
              <Card className="card-elevated h-full border-0 shadow-none transition-colors group-hover:border-primary/60">
                <CardContent className="flex h-full flex-col gap-2 p-5">
                  <item.icon className="h-5 w-5 text-primary" />
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.copy}</p>
                  <ArrowUpRight className="mt-auto h-4 w-4 self-end text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </section>


        <section className="grid gap-4 xl:grid-cols-2">
          <Card className="card-elevated border-0 shadow-none">
            <CardHeader className="p-5 pb-3">
              <CardTitle className="text-sm font-semibold">Top listings</CardTitle>
            </CardHeader>
            <CardContent className="overflow-x-auto p-5 pt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead className="text-right">Best tier</TableHead>
                    <TableHead className="text-right">Views</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {listings.slice(0, 6).map((listing) => (
                    <TableRow key={listing.id}>
                      <TableCell>
                        <p className="font-medium">{listing.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {listing.sku} · {listing.subcategory}
                        </p>
                      </TableCell>
                      <TableCell className="text-right text-sm">
                        {formatMoney(bestTierPrice(listing))}
                      </TableCell>
                      <TableCell className="text-right text-sm">
                        {formatNumber(listing.views)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={statusTone(listing.status)}>
                          {listing.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card className="card-elevated border-0 shadow-none">
            <CardHeader className="p-5 pb-3">
              <CardTitle className="text-sm font-semibold">Recent bulk orders</CardTitle>
            </CardHeader>
            <CardContent className="overflow-x-auto p-5 pt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Buyer</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead className="text-right">Value</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>
                        <p className="font-medium">{order.buyer}</p>
                        <p className="text-xs text-muted-foreground">
                          {order.id} · {order.date}
                        </p>
                      </TableCell>
                      <TableCell className="max-w-[200px] text-xs text-muted-foreground">
                        {order.items}
                      </TableCell>
                      <TableCell className="text-right text-sm">
                        {formatMoney(order.value)}
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className={statusTone(order.status)}>
                          {order.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </section>

        <section>
          <Card className="card-elevated border-0 shadow-none">
            <CardHeader className="p-5 pb-3">
              <CardTitle className="text-sm font-semibold">Active vendor profiles</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 p-5 pt-0 sm:grid-cols-2 xl:grid-cols-4">
              {vendors.map((vendor) => (
                <div key={vendor.id} className="rounded-xl border border-border/70 bg-muted/25 p-4">
                  <p className="text-sm font-medium">{vendor.name}</p>
                  <p className="text-xs text-muted-foreground">{vendor.location}</p>
                  <p className="mt-2 text-xs">{vendor.speciality}</p>
                  <p className="mt-2 text-xs text-primary">
                    {vendor.listings} listings · ★ {vendor.rating} · since {vendor.since}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </section>
      </div>
    </DashboardLayout>
  );
}
