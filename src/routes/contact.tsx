import { createFileRoute } from "@tanstack/react-router";
import { Headphones, MessageCircleMore } from "lucide-react";
import { MarketingLayout } from "@/components/marketing-layout";
import { Card, CardContent } from "@/components/ui/card";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact BeautyTrade Connect" },
      { name: "description", content: "Contact BeautyTrade Connect for marketplace and account support." },
      { property: "og:title", content: "Contact BeautyTrade Connect" },
      { property: "og:description", content: "Get in touch with the BeautyTrade Connect team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <MarketingLayout>
      <main className="mx-auto min-h-[60vh] max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Contact</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">We&apos;re here to help.</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted-foreground">BeautyTrade support will help with marketplace access, orders, supplier onboarding and disputes.</p>
        <Card className="mt-8 rounded-2xl border-border/70">
          <CardContent className="flex gap-4 p-6">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><MessageCircleMore className="h-5 w-5" /></span>
            <div><h2 className="font-semibold">WhatsApp support</h2><p className="mt-1 text-sm leading-6 text-muted-foreground">The support number will be added before launch.</p></div>
          </CardContent>
        </Card>
        <div className="mt-5 flex items-start gap-3 text-sm text-muted-foreground"><Headphones className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><p>For issues with an order, use the order&apos;s “Report a problem” option once your account is available.</p></div>
      </main>
    </MarketingLayout>
  );
}
