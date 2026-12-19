import { createFileRoute } from "@tanstack/react-router";
import { MarketingLayout } from "@/components/marketing-layout";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms and Conditions | BeautyTrade Connect" },
      { name: "description", content: "Draft marketplace terms describing BeautyTrade, supplier responsibilities, payments and disputes." },
      { property: "og:title", content: "Terms and Conditions | BeautyTrade Connect" },
      { property: "og:description", content: "Marketplace terms for BeautyTrade buyers and suppliers." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <MarketingLayout>
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Legal · Draft for review</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Terms and Conditions</h1>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">These draft terms describe the intended marketplace relationship. They require review by a South African legal professional before being used as binding terms.</p>
        <div className="prose-marketplace mt-10 space-y-8 text-sm leading-7 text-muted-foreground">
          <section><h2 className="text-lg font-semibold text-foreground">1. BeautyTrade is a marketplace</h2><p>BeautyTrade Connect provides an online marketplace that helps beauty businesses discover suppliers and place orders. BeautyTrade is not the manufacturer or seller of supplier products, does not own or warehouse inventory, and does not handle fulfilment, delivery, returns or refunds for suppliers.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground">2. Supplier responsibilities</h2><p>Suppliers are responsible for accurate listings and product claims, required registrations and compliance, stock availability, pricing, fulfilment, shipping, delivery updates, product quality, returns and refunds. Suppliers must keep business, identity and payout details accurate and in the registered business name.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground">3. Orders and payment processing</h2><p>Buyers place and pay for orders through the marketplace checkout. Payments are processed by a payment provider; BeautyTrade does not itself hold buyer funds. Subject to provider rules and the applicable dispute process, supplier proceeds and marketplace commission are allocated through the payment provider. Supplier payout is intended to follow buyer delivery confirmation or the applicable post-delivery hold period.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground">4. Problems and disputes</h2><p>Buyers should report missing, damaged, incorrect or misdescribed goods through the order flow and provide relevant details. Suppliers are expected to respond within 48 hours and are responsible for resolving returns or refunds. If a matter remains unresolved, BeautyTrade may review the available information, pause an eligible payout, issue a refund where permitted by the payment provider, or restrict a supplier account.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground">5. Supplier approval and suspension</h2><p>Supplier access to live listings is subject to verification and an active subscription. BeautyTrade may hide listings or suspend access for unpaid subscriptions, inaccurate verification details, prohibited off-platform payment requests, repeated unresolved disputes, or other material policy breaches.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground">6. Reviews and reports</h2><p>Reviews are intended for buyers who completed the relevant order. Users may report suspicious suppliers or product listings through the available marketplace tools.</p></section>
        </div>
      </main>
    </MarketingLayout>
  );
}
