import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu } from "lucide-react";
import logo from "@/assets/beautytrade-logo.png";
import { Button } from "@/components/ui/button";

export function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/90 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex min-w-0 items-center gap-2.5" aria-label="BeautyTrade Connect home">
            <img src={logo} alt="" width={36} height={36} className="h-9 w-9 shrink-0" />
            <span className="truncate text-sm font-bold tracking-tight sm:text-base">BeautyTrade Connect</span>
          </Link>
          <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex" aria-label="Main navigation">
            <Link to="/marketplace" className="transition-colors hover:text-foreground">Marketplace</Link>
            <a href="/#how-it-works" className="transition-colors hover:text-foreground">How it works</a>
            <a href="/#trust" className="transition-colors hover:text-foreground">Trust & safety</a>
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="ghost" className="hidden sm:inline-flex">
              <Link to="/listings/new">Supplier portal</Link>
            </Button>
            <Button asChild size="sm" className="rounded-full px-4">
              <Link to="/marketplace">Explore marketplace <ArrowUpRight className="ml-1 h-4 w-4" /></Link>
            </Button>
            <span className="sr-only"><Menu /></span>
          </div>
        </div>
      </header>
      {children}
      <footer className="border-t border-border/70 bg-card/60">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto] lg:px-8">
          <div className="max-w-md">
            <Link to="/" className="flex items-center gap-2.5">
              <img src={logo} alt="" width={30} height={30} className="h-[30px] w-[30px]" />
              <span className="font-semibold tracking-tight">BeautyTrade Connect</span>
            </Link>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              A South African B2B marketplace connecting beauty businesses with manufacturers and suppliers.
            </p>
            <p className="mt-4 text-xs text-muted-foreground">Created by Sisipho Mpiti</p>
          </div>
          <div className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm md:grid-cols-2">
            <Link to="/marketplace" className="text-muted-foreground transition-colors hover:text-foreground">Marketplace</Link>
            <Link to="/contact" className="text-muted-foreground transition-colors hover:text-foreground">Contact</Link>
            <Link to="/terms" className="text-muted-foreground transition-colors hover:text-foreground">Terms and Conditions</Link>
            <Link to="/privacy" className="text-muted-foreground transition-colors hover:text-foreground">Privacy Policy</Link>
            <Link to="/returns" className="text-muted-foreground transition-colors hover:text-foreground">Returns and Refunds</Link>
          </div>
        </div>
        <div className="border-t border-border/70 py-4 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} BeautyTrade Connect. Suppliers fulfil and ship their own orders.
        </div>
      </footer>
    </div>
  );
}
