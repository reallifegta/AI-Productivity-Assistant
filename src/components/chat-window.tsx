import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import { useEffect, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import logo from "@/assets/beautytrade-logo.png";
import {
  Conversation,
  ConversationContent,
  ConversationEmptyState,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputTextarea,
  PromptInputFooter,
  PromptInputSubmit,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import { Button } from "@/components/ui/button";
import { persistMessages } from "@/lib/chat-threads";

const suggestions = [
  "How do I negotiate 60-day consignment terms with a salon?",
  "Draft a pricing ladder for wholesale vs retail serums",
  "What should I check before signing a salon supply agreement?",
];

export function ChatWindow({
  threadId,
  initialMessages,
  onPersisted,
}: {
  threadId: string;
  initialMessages: UIMessage[];
  onPersisted?: () => void;
}) {

  const transport = useMemo(() => new DefaultChatTransport({ api: "/api/chat" }), []);
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const { messages, sendMessage, status } = useChat({
    id: threadId,
    messages: initialMessages,
    transport,
    onError: (error) =>
      toast.error(
        error.message.includes("429")
          ? "Rate limit reached. Try again shortly."
          : error.message.includes("402")
            ? "AI credits exhausted. Add credits to continue."
            : "The assistant could not respond. Please try again.",
      ),
  });

  const busy = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (messages.length > 0) {
      persistMessages(threadId, messages);
      onPersisted?.();
    }
  }, [messages, threadId, onPersisted]);


  useEffect(() => {
    if (!busy) textareaRef.current?.focus();
  }, [busy, threadId]);

  const submit = (text: string) => {
    const value = text.trim();
    if (!value || busy) return;
    void sendMessage({ text: value });
    setInput("");
  };

  return (
    <div className="flex h-full min-h-0 flex-col">
      <Conversation className="min-h-0 flex-1">
        <ConversationContent className="mx-auto w-full max-w-3xl space-y-5">
          {messages.length === 0 ? (
            <ConversationEmptyState
              icon={
                <img
                  src={logo}
                  alt="BeautyTrade AI"
                  width={48}
                  height={48}
                  className="h-12 w-12"
                />
              }
              title="BeautyTrade AI Assistant"
              description="Business strategy, consignment negotiation advice and app guidance for formulators and salon owners."
            >
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {suggestions.map((suggestion) => (
                  <Button
                    key={suggestion}
                    variant="outline"
                    size="sm"
                    className="h-auto whitespace-normal py-1.5 text-xs"
                    onClick={() => submit(suggestion)}
                  >
                    {suggestion}
                  </Button>
                ))}
              </div>
            </ConversationEmptyState>
          ) : (
            messages.map((message) => (
              <Message key={message.id} from={message.role}>
                <MessageContent>
                  {message.parts.map((part, index) =>
                    part.type === "text" ? (
                      <MessageResponse key={index}>{part.text}</MessageResponse>
                    ) : null,
                  )}
                </MessageContent>
              </Message>
            ))
          )}

          {status === "submitted" && (
            <Message from="assistant">
              <MessageContent>
                <Shimmer>Thinking…</Shimmer>
              </MessageContent>
            </Message>
          )}
        </ConversationContent>
        <ConversationScrollButton />
      </Conversation>

      <div className="mx-auto w-full max-w-3xl pt-3">
        <PromptInput
          onSubmit={(_message, event) => {
            event.preventDefault();
            submit(input);
          }}
        >
          <PromptInputTextarea
            ref={textareaRef}
            autoFocus
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ask about pricing, consignment terms, salon outreach…"
          />
          <PromptInputFooter className="justify-end">
            <PromptInputSubmit status={status} disabled={!input.trim() && !busy} />
          </PromptInputFooter>
        </PromptInput>
      </div>
    </div>
  );
}
