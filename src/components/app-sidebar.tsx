import { Link, useRouterState } from "@tanstack/react-router";
import {
  Boxes,
  CalendarClock,
  LayoutDashboard,
  LineChart,
  Mail,
  MessagesSquare,
  NotebookPen,
  PlusCircle,
  Store,
  Wand2,
} from "lucide-react";
import logo from "@/assets/beautytrade-logo.png";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

type NavItem = { title: string; url: string; icon: typeof Boxes };

const overview: NavItem[] = [{ title: "Dashboard", url: "/", icon: LayoutDashboard }];

const seller: NavItem[] = [
  { title: "Product Catalog", url: "/listings", icon: Boxes },
  { title: "Add New Product", url: "/listings/new", icon: PlusCircle },
];

const marketplace: NavItem[] = [
  { title: "Buyer Storefront", url: "/marketplace", icon: Store },
];

const aiTools: NavItem[] = [
  { title: "Listing Copywriter", url: "/copywriter", icon: Wand2 },
  { title: "Email Generator", url: "/email", icon: Mail },
  { title: "Meeting Summarizer", url: "/meetings", icon: NotebookPen },
  { title: "Reorder Planner", url: "/planner", icon: CalendarClock },
  { title: "Research Assistant", url: "/research", icon: LineChart },
  { title: "BeautyTrade AI", url: "/assistant", icon: MessagesSquare },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const pathname = useRouterState({ select: (router) => router.location.pathname });

  const isActive = (url: string) =>
    url === "/"
      ? pathname === "/"
      : url === "/listings"
        ? pathname === "/listings"
        : pathname.startsWith(url);

  const renderItems = (items: NavItem[]) =>
    items.map((item) => (
      <SidebarMenuItem key={item.title}>
        <SidebarMenuButton
          asChild
          isActive={isActive(item.url)}
          tooltip={item.title}
          className="h-9 rounded-lg px-2 transition-colors duration-200 hover:bg-sidebar-accent/80 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[active=true]:shadow-[inset_2px_0_0_0_var(--color-sidebar-primary)]"
        >
          <Link to={item.url} className="flex items-center gap-2.5">
            <item.icon className="h-4 w-4 shrink-0" />
            {!collapsed && <span className="truncate leading-none">{item.title}</span>}
          </Link>
        </SidebarMenuButton>
      </SidebarMenuItem>
    ));


  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <div className="flex items-center gap-2 px-1 py-2">
          <img
            src={logo}
            alt="BeautyTrade Connect logo"
            width={32}
            height={32}
            className="h-8 w-8 shrink-0"
          />
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">BeautyTrade Connect</p>
              <p className="truncate text-xs text-sidebar-foreground/60">
                Manufacturer portal
              </p>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Overview</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{renderItems(overview)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Sell</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{renderItems(seller)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Marketplace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{renderItems(marketplace)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>AI Tools</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>{renderItems(aiTools)}</SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        {!collapsed && (
          <p className="px-2 pb-2 text-[11px] leading-snug text-sidebar-foreground/50">
            Verify all supplier terms before execution.
          </p>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
