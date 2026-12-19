import { createFileRoute } from "@tanstack/react-router";
import { MarketingLayout } from "@/components/marketing-layout";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | BeautyTrade Connect" },
      { name: "description", content: "Draft privacy notice for BeautyTrade Connect, prepared for South African POPIA review." },
      { property: "og:title", content: "Privacy Policy | BeautyTrade Connect" },
      { property: "og:description", content: "How BeautyTrade intends to handle marketplace personal information." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <MarketingLayout>
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Legal · Draft for review</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Privacy Policy</h1>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">This draft is intended for review against the Protection of Personal Information Act (POPIA) and the actual operating practices of BeautyTrade before launch. It is not a legal compliance certification.</p>
        <div className="mt-10 space-y-8 text-sm leading-7 text-muted-foreground">
          <section><h2 className="text-lg font-semibold text-foreground">Information the marketplace may process</h2><p>Depending on account type and use, BeautyTrade may process contact and business details, account credentials, supplier verification documents, bank payout details, product listings, orders, delivery details, messages, support requests and dispute evidence. Payment card details are handled by the selected payment provider according to its checkout flow.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground">Why information is used</h2><p>Information is used to create and secure accounts, verify suppliers, display and manage listings, process marketplace orders and payouts, provide support, investigate disputes and meet applicable legal obligations.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground">Sharing and service providers</h2><p>Information may be shared as necessary with the buyer or supplier involved in a transaction, payment and delivery providers, identity verification providers and service providers that help operate the marketplace. BeautyTrade does not sell personal information as a marketplace feature.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground">Safeguards and retention</h2><p>BeautyTrade intends to use access controls and appropriate safeguards, and to retain information only for as long as needed for marketplace services, dispute resolution and legal obligations. Exact retention periods and operational security measures must be confirmed before launch.</p></section>
          <section><h2 className="text-lg font-semibold text-foreground">Your choices and requests</h2><p>Users may request access to, correction of or deletion of personal information, subject to applicable legal and transaction-record requirements. The final policy will provide the responsible contact details and procedures for these requests.</p></section>
        </div>
      </main>
    </MarketingLayout>
  );
}
