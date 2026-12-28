import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  Armchair,
  BadgeCheck,
  Banknote,
  Boxes,
  Brush,
  Check,
  ChevronDown,
  Crown,
  Droplets,
  Eye,
  Flower2,
  Hand,
  HeartHandshake,
  Mail,
  MessageCircleMore,
  MapPin,
  PackageCheck,
  PackageOpen,
  Palette,
  Scissors,
  ShieldCheck,
  Sparkles,
  Store,
  Tag,
  Truck,
  Wrench,
} from "lucide-react";
import { MarketingLayout } from "@/components/marketing-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { categories } from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "BeautyTrade Connect | South African Beauty Business Marketplace" },
      { name: "description", content: "BeautyTrade connects beauty business owners with trusted manufacturers, all in one place." },
      { property: "og:title", content: "BeautyTrade Connect" },
      { property: "og:description", content: "A South African B2B marketplace for beauty businesses, manufacturers and suppliers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HomePage,
});

const categoryIcons = {
  "Salon furniture and chairs": Armchair,
  "Salon equipment": Wrench,
  "Hair products": Droplets,
  "Wigs and extensions": Crown,
  "Skincare and spa": Flower2,
  Makeup: Palette,
  Nails: Hand,
  "Lashes and brows": Eye,
  "Barbershop supplies": Scissors,
  "Disposables and consumables": PackageOpen,
  "Packaging and branding": Tag,
} satisfies Record<(typeof categories)[number], typeof Armchair>;
const steps = [
  { number: "01", title: "Browse", text: "Find the products and equipment your beauty business needs, across the whole industry." },
  { number: "02", title: "Order securely", text: "Place your order and pay through the marketplace. Keep order details and supplier messages together." },
  { number: "03", title: "Receive and confirm", text: "Your supplier ships directly to you. Confirm delivery or raise a problem from your order." },
];
const trustItems = [
  { icon: BadgeCheck, title: "Verified suppliers", text: "Supplier details are checked before approved businesses can publish live listings." },
  { icon: ShieldCheck, title: "Protected payments", text: "Checkout is designed to stay in the app, with supplier payouts tied to delivery confirmation." },
  { icon: HeartHandshake, title: "Dispute support", text: "If an order has a problem, buyers and suppliers have a clear process to resolve it." },
];
const sellerBenefits = [
  {
    icon: MapPin,
    title: "Reach salon owners across South Africa",
    text: "Showcase your products to salons, barbershops and stockists across the country.",
  },
  {
    icon: ShieldCheck,
    title: "Secure payments",
    text: "Keep orders and payments together through the marketplace.",
  },
  {
    icon: PackageCheck,
    title: "No warehouse or middleman",
    text: "You keep control of your stock and ship orders directly to buyers.",
  },
];
const faqs = [
  { question: "Who can buy on BeautyTrade?", answer: "Salon owners, barbershops, stockists, and people building a beauty business in South Africa can shop across marketplace categories." },
  { question: "Who delivers my order?", answer: "The supplier fulfils and ships their own orders. BeautyTrade does not operate a warehouse or handle stock." },
  { question: "What if something goes wrong with an order?", answer: "Buyers can report a problem from their order. The supplier is responsible for handling returns and refunds, with marketplace dispute support available." },
];

function HomePage() {
  return (
    <MarketingLayout>
      <main>
        <section className="relative isolate overflow-hidden border-b border-border/60">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_25%,color-mix(in_oklab,var(--color-primary)_16%,transparent),transparent_44%),linear-gradient(180deg,var(--color-background),color-mix(in_oklab,var(--color-primary)_4%,var(--color-background)))]" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/8 px-3 py-1.5 text-xs font-semibold tracking-wide text-primary">
                <Sparkles className="h-3.5 w-3.5" /> THE BEAUTY BUSINESS MARKETPLACE
              </div>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Buy direct from beauty manufacturers. Everything your business needs, in one place.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                Discover the products, tools and supplies behind your next great service—from independent South African manufacturers and suppliers.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-12 rounded-full px-6 text-sm">
                  <Link to="/marketplace">I&apos;m a Salon Owner <ArrowRight className="ml-1 h-4 w-4" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-6 text-sm">
                  <Link to="/listings/new">I&apos;m a Supplier <ArrowDownRight className="ml-1 h-4 w-4" /></Link>
                </Button>
              </div>
              <div className="mt-7 flex flex-wrap gap-2 text-xs font-medium">
                <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card px-3 py-2 text-foreground shadow-sm">
                  <Check className="h-4 w-4 text-primary" /> Direct from the supplier
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card px-3 py-2 text-foreground shadow-sm">
                  <Check className="h-4 w-4 text-primary" /> One place to source
                </span>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-[540px]">
              <div className="absolute -left-7 top-16 h-28 w-28 rounded-full bg-primary/15 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/60 bg-card/90 p-5 shadow-[0_32px_90px_-40px_color-mix(in_oklab,var(--color-foreground)_35%,transparent)] backdrop-blur sm:p-7">
                <div className="flex items-center justify-between gap-4 border-b border-border/70 pb-5">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">One marketplace</p>
                    <p className="mt-1 text-xl font-semibold tracking-tight">Every kind of beauty business</p>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary"><Store className="h-5 w-5" /></span>
                </div>
                <div className="mt-5 grid grid-cols-2 gap-3">
                  {categories.slice(0, 6).map((category, index) => {
                    const Icon = categoryIcons[category];
                    return (
                      <div key={category} className="flex min-h-[92px] flex-col justify-between rounded-2xl border border-border/70 bg-background/80 p-4 transition-transform duration-200 hover:-translate-y-0.5">
                        <Icon className="h-5 w-5 text-primary" />
                        <span className="text-xs font-semibold leading-4">{category}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-4 flex items-center gap-3 rounded-2xl bg-secondary/70 p-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-card text-primary"><Truck className="h-5 w-5" /></span>
                  <p className="text-xs leading-5 text-muted-foreground"><span className="font-semibold text-foreground">Direct from the supplier.</span> No BeautyTrade warehouse—businesses fulfil and ship their own orders.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Simple from start to finish</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">A better way to stock your business.</h2>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">Find what you need, order in one place, and stay connected with the supplier who fulfils it.</p>
          </div>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {steps.map((step) => (
              <Card key={step.number} className="rounded-2xl border-border/70 bg-card shadow-sm">
                <CardContent className="p-6 sm:p-7">
                  <span className="font-mono text-sm font-semibold text-primary">{step.number}</span>
                  <h3 className="mt-6 text-xl font-semibold tracking-tight">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">{step.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="categories" className="border-y border-border/60 bg-secondary/35">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Shop the whole industry</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Everything beauty businesses need.</h2>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">From salon furniture and barber tools to nail, skin, lash and branding supplies.</p>
              </div>
              <Button asChild variant="outline" className="w-fit rounded-full">
                <Link to="/marketplace">Browse categories <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            </div>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((category) => {
                const Icon = categoryIcons[category];
                return (
                  <Link key={category} to="/marketplace" className="group flex items-center gap-3 rounded-2xl border border-border/70 bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-md">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/8 text-primary transition-colors group-hover:bg-primary/15"><Icon className="h-5 w-5" /></span>
                    <span className="min-w-0 flex-1 text-sm font-semibold leading-5">{category}</span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="border-y border-border/60 bg-secondary/30">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">For manufacturers and suppliers</p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Why sell on BeautyTrade</h2>
                <p className="mt-4 text-sm leading-6 text-muted-foreground">Reach professional beauty buyers and manage fulfilment on your terms.</p>
              </div>
              <Button asChild className="w-fit rounded-full px-5">
                <Link to="/listings/new">Become a supplier <ArrowRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {sellerBenefits.map(({ icon: Icon, title, text }) => (
                <Card key={title} className="rounded-2xl border-border/70 bg-card shadow-sm">
                  <CardContent className="p-6">
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
                    <h3 className="mt-5 text-base font-semibold leading-6">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="trust" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Trust built into the journey</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Confidence for both sides of the order.</h2>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">BeautyTrade is being built around transparent supplier checks, in-app transactions and a fair path to resolve order issues.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {trustItems.map(({ icon: Icon, title, text }) => (
                <div key={title} className="rounded-2xl border border-border/70 bg-card p-5">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary"><Icon className="h-5 w-5" /></span>
                  <h3 className="mt-5 text-sm font-semibold">{title}</h3>
                  <p className="mt-2 text-xs leading-5 text-muted-foreground">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="border-t border-border/60 bg-secondary/30">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Contact</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">Let&apos;s connect.</h2>
              <p className="mt-4 max-w-md text-sm leading-6 text-muted-foreground">Questions about buying or selling? Reach the BeautyTrade team using the contact details below.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Card className="rounded-2xl border-border/70 bg-card shadow-sm">
                <CardContent className="flex items-start gap-3 p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Mail className="h-5 w-5" /></span>
                  <div className="min-w-0"><h3 className="text-sm font-semibold">Email</h3><p className="mt-2 text-sm text-muted-foreground">[Email address to be added]</p></div>
                </CardContent>
              </Card>
              <Card className="rounded-2xl border-border/70 bg-card shadow-sm">
                <CardContent className="flex items-start gap-3 p-5">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><MessageCircleMore className="h-5 w-5" /></span>
                  <div className="min-w-0"><h3 className="text-sm font-semibold">WhatsApp</h3><p className="mt-2 text-sm text-muted-foreground">[WhatsApp number to be added]</p></div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="border-t border-border/60 bg-secondary/30">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8 lg:py-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Good to know</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight">Frequently asked questions.</h2>
            </div>
            <div className="divide-y divide-border rounded-2xl border border-border/70 bg-card px-5 sm:px-7">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                    {faq.question}<ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
    </MarketingLayout>
  );
}
