import { createFileRoute } from "@tanstack/react-router";
import { MarketingLayout } from "@/components/marketing-layout";

export const Route = createFileRoute("/returns")({
  head: () => ({
    meta: [
      { title: "Returns and Refunds | BeautyTrade Connect" },
      { name: "description", content: "Draft returns and refunds policy for orders placed through BeautyTrade Connect." },
      { property: "og:title", content: "Returns and Refunds | BeautyTrade Connect" },
      { property: "og:description", content: "How buyers and suppliers handle returns, order problems and refunds." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReturnsPage,
});

function ReturnsPage() {
  return (
    <MarketingLayout>
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Legal · Draft for review</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Returns and Refunds</h1>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">This draft policy describes the intended marketplace process. Supplier-specific return terms and applicable South African consumer law must be confirmed before launch.</p>
        <div className="mt-10 space-y-8 text-sm leading-7 text-muted-foreground">
          <section><h2 className="text-lg font-semibold text-foreground">Supplier return terms</h2><p>Each supplier is responsible for its own return and refund policy. Buyers should review the supplier&apos;s terms and delivery information on a product page before purchasing. Suppliers must honour applicable law and the terms displayed for their listing.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground">Report an order problem</h2><p>Buyers should report goods that were not received, arrived damaged, are incorrect or are materially different from the listing. Include an accurate description and relevant photographs where available. Suppliers are expected to respond within 48 hours.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground">Resolution and refund</h2><p>The supplier is responsible for arranging the return, replacement or refund. If the parties cannot resolve a reported problem, BeautyTrade may review the order information and help apply the dispute process. A payment provider processes any refund and determines provider-level timing and limitations.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground">Delivery confirmation and payout holds</h2><p>Supplier payout is intended to be released after the buyer confirms delivery or after the configured post-delivery period if no problem is reported. Reported issues pause payout review while the dispute is unresolved. New suppliers may have a longer initial payout hold.</p></section>
        </div>
      </main>
    </MarketingLayout>
  );
}
