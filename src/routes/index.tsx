import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowUpRight,
  Mail,
  NotebookPen,
  CalendarClock,
  LineChart,
  MessagesSquare,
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
import { orders, products, stats } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BeautyTrade Connect — AI B2B Beauty Wholesale Dashboard" },
      {
        name: "description",
        content:
          "AI-powered B2B wholesale marketplace and productivity dashboard connecting independent beauty formulators with commercial salons.",
      },
      { property: "og:title", content: "BeautyTrade Connect — AI B2B Wholesale Hub" },
      {
        property: "og:description",
        content:
          "Generate outreach emails, summarize supplier meetings, plan restocks and research the beauty market in one dashboard.",
      },
    ],
  }),
  component: Dashboard,
});

const shortcuts = [
  { title: "Email Generator", url: "/email", icon: Mail, copy: "Draft wholesale pitches" },
  {
    title: "Meeting Summarizer",
    url: "/meetings",
    icon: NotebookPen,
    copy: "Turn notes into actions",
  },
  {
    title: "Task Planner",
    url: "/planner",
    icon: CalendarClock,
    copy: "Prioritise restocks & visits",
  },
  {
    title: "Research Assistant",
    url: "/research",
    icon: LineChart,
    copy: "Trends, pricing, compliance",
  },
  {
    title: "BeautyTrade AI",
    url: "/assistant",
    icon: MessagesSquare,
    copy: "Ask anything, anytime",
  },
];

const statusVariant = (status: string) =>
  status === "Delivered" || status === "In stock"
    ? "bg-primary/15 text-primary"
    : status === "Low stock" || status === "In transit" || status === "Consignment"
      ? "bg-warning/20 text-warning-foreground dark:text-warning"
      : "bg-destructive/15 text-destructive";

function Dashboard() {
  return (
    <DashboardLayout
      title="Dashboard overview"
      description="Wholesale performance, live stock and recent salon orders"
    >
      <div className="space-y-6">
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.label}>
              <CardContent className="pt-6">
                <p className="text-xs font-medium text-muted-foreground">{stat.label}</p>
                <p className="mt-2 text-2xl font-semibold tracking-tight">{stat.value}</p>
                <p className="mt-1 text-xs text-primary">{stat.change}</p>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
          {shortcuts.map((item) => (
            <Link key={item.url} to={item.url}>
              <Card className="h-full transition-colors hover:border-primary/60">
                <CardContent className="flex h-full flex-col gap-2 pt-6">
                  <item.icon className="h-5 w-5 text-primary" />
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.copy}</p>
                  <ArrowUpRight className="mt-auto h-4 w-4 self-end text-muted-foreground" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </section>

        <section className="grid gap-5 xl:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Product listings</CardTitle>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Formulator</TableHead>
                    <TableHead className="text-right">Wholesale</TableHead>
                    <TableHead className="text-right">Stock</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {products.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {product.id} · {product.category}
                        </p>
                      </TableCell>
                      <TableCell className="text-sm">{product.formulator}</TableCell>
                      <TableCell className="text-right text-sm">
                        R {product.wholesale}
                      </TableCell>
                      <TableCell className="text-right text-sm">{product.stock}</TableCell>
                      <TableCell>
                        <Badge className={statusVariant(product.status)} variant="secondary">
                          {product.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-semibold">Recent order activity</CardTitle>
            </CardHeader>
            <CardContent className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Salon</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead className="text-right">Value</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {orders.map((order) => (
                    <TableRow key={order.id}>
                      <TableCell>
                        <p className="font-medium">{order.salon}</p>
                        <p className="text-xs text-muted-foreground">
                          {order.id} · {order.date}
                        </p>
                      </TableCell>
                      <TableCell className="max-w-[200px] text-xs text-muted-foreground">
                        {order.items}
                      </TableCell>
                      <TableCell className="text-right text-sm">
                        R {order.value.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <Badge className={statusVariant(order.status)} variant="secondary">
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
      </div>
    </DashboardLayout>
  );
}
