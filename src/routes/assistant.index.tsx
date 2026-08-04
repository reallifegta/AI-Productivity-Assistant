import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { createThread, isBrowser, loadThreads } from "@/lib/chat-threads";

export const Route = createFileRoute("/assistant/")({
  head: () => ({
    meta: [
      { title: "BeautyTrade AI Assistant | BeautyTrade Connect" },
      {
        name: "description",
        content:
          "Conversational AI assistant for salon owners and beauty product creators: business strategy, consignment negotiation and app navigation.",
      },
      { property: "og:title", content: "BeautyTrade AI Assistant" },
      {
        property: "og:description",
        content: "Chat with an AI advisor built for beauty wholesale businesses.",
      },
    ],
  }),
  component: AssistantIndex,
});

function AssistantIndex() {
  const navigate = useNavigate();

  useEffect(() => {
    if (!isBrowser()) return;
    const threads = loadThreads();
    const thread = threads[0] ?? createThread();
    void navigate({ to: "/assistant/$threadId", params: { threadId: thread.id }, replace: true });
  }, [navigate]);

  return (
    <DashboardLayout
      title="BeautyTrade AI Assistant"
      description="Opening your conversation…"
    >
      <p className="text-sm text-muted-foreground">Loading assistant…</p>
    </DashboardLayout>
  );
}
