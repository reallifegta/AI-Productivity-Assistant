import { createFileRoute, useNavigate, useParams } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";

import { MessageSquarePlus, Trash2 } from "lucide-react";
import { ChatWindow } from "@/components/chat-window";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  createThread,
  deleteThread,
  getThread,
  isBrowser,
  loadThreads,
  newThreadId,
  type ChatThread,
} from "@/lib/chat-threads";

export const Route = createFileRoute("/assistant/$threadId")({
  head: () => ({
    meta: [
      { title: "BeautyTrade AI Assistant | BeautyTrade Connect" },
      {
        name: "description",
        content:
          "Chat with the BeautyTrade AI Assistant about wholesale strategy, consignment negotiation and using the dashboard.",
      },
      { property: "og:title", content: "BeautyTrade AI Assistant" },
      {
        property: "og:description",
        content: "Conversational AI advisor for beauty formulators and salon owners.",
      },
    ],
  }),
  component: AssistantThread,
});

function AssistantThread() {
  const { threadId } = useParams({ from: "/assistant/$threadId" });
  const navigate = useNavigate();
  const [threads, setThreads] = useState<ChatThread[]>([]);
  const [active, setActive] = useState<ChatThread | null>(null);

  useEffect(() => {
    if (!isBrowser()) return;
    const thread = getThread(threadId) ?? createThread(threadId);
    setActive(thread);
    setThreads(loadThreads());
  }, [threadId]);

  const refreshThreads = useCallback(() => setThreads(loadThreads()), []);


  const startNew = () => {
    const id = newThreadId();
    createThread(id);
    setThreads(loadThreads());
    void navigate({ to: "/assistant/$threadId", params: { threadId: id } });
  };

  const remove = (id: string) => {
    deleteThread(id);
    const remaining = loadThreads();
    setThreads(remaining);
    if (id === threadId) {
      const next = remaining[0] ?? createThread();
      void navigate({ to: "/assistant/$threadId", params: { threadId: next.id }, replace: true });
    }
  };

  return (
    <DashboardLayout
      title="BeautyTrade AI Assistant"
      description="Strategy, negotiation advice and app guidance"
    >
      <div className="grid h-[calc(100vh-11rem)] gap-4 lg:grid-cols-[240px_minmax(0,1fr)]">
        <aside className="hidden min-h-0 flex-col rounded-xl border border-border bg-card p-3 lg:flex">
          <Button size="sm" className="w-full" onClick={startNew}>
            <MessageSquarePlus className="mr-1.5 h-4 w-4" />
            New chat
          </Button>
          <div className="mt-3 min-h-0 flex-1 space-y-1 overflow-y-auto">
            {threads.map((thread) => (
              <div
                key={thread.id}
                className={cn(
                  "group flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm hover:bg-muted",
                  thread.id === threadId && "bg-muted",
                )}
              >
                <button
                  type="button"
                  className="min-w-0 flex-1 truncate text-left"
                  onClick={() =>
                    navigate({
                      to: "/assistant/$threadId",
                      params: { threadId: thread.id },
                    })
                  }
                >
                  {thread.title}
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${thread.title}`}
                  className="opacity-0 transition-opacity group-hover:opacity-100"
                  onClick={() => remove(thread.id)}
                >
                  <Trash2 className="h-3.5 w-3.5 text-muted-foreground hover:text-destructive" />
                </button>
              </div>
            ))}
          </div>
        </aside>

        <section className="flex min-h-0 flex-col rounded-xl border border-border bg-card p-3">
          <div className="mb-2 flex items-center justify-between lg:hidden">
            <p className="truncate text-sm font-medium">{active?.title ?? "Conversation"}</p>
            <Button size="sm" variant="outline" onClick={startNew}>
              <MessageSquarePlus className="mr-1.5 h-4 w-4" />
              New
            </Button>
          </div>
          {active && (
            <ChatWindow
              key={active.id}
              threadId={active.id}
              initialMessages={active.messages}
              onPersisted={refreshThreads}
            />
          )}

        </section>
      </div>
    </DashboardLayout>
  );
}
