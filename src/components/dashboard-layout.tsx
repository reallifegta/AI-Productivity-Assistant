import type { ReactNode } from "react";
import { ShieldAlert } from "lucide-react";
import { AppSidebar } from "@/components/app-sidebar";
import { ThemeToggle } from "@/components/theme-toggle";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";

export function DisclaimerBanner() {
  return (
    <div className="flex items-start gap-2 border-t border-border bg-muted/60 px-4 py-3 text-xs text-muted-foreground md:px-6">
      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <p>
        <span className="font-medium text-foreground">
          Responsible AI &amp; Marketplace Disclaimer:
        </span>{" "}
        AI-generated listings, copy and insights are productivity aids. Manufacturers are
        responsible for the accuracy of product claims, ingredients, batch and compliance
        data. Buyers should verify certificates, wholesale agreements and supplier terms
        before ordering.
      </p>

    </div>
  );
}

export function DashboardLayout({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-10 flex h-14 items-center gap-3 border-b border-border bg-background/85 px-3 backdrop-blur md:px-6">
            <SidebarTrigger />
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-sm font-semibold md:text-base">{title}</h1>
              <p className="hidden truncate text-xs text-muted-foreground sm:block">
                {description}
              </p>
            </div>
            <ThemeToggle />
          </header>

          <main className="flex-1 px-4 py-6 md:px-8 md:py-8">{children}</main>

          <DisclaimerBanner />
          <div className="border-t border-border bg-muted/40 px-4 py-2 text-center text-[11px] text-muted-foreground md:px-6">
            Created by Sisipho Mpiti
          </div>
        </div>
      </div>
    </SidebarProvider>
  );
}
