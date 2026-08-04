import type { UIMessage } from "ai";

export type ChatThread = {
  id: string;
  title: string;
  updatedAt: number;
  messages: UIMessage[];
};

const STORAGE_KEY = "beautytrade-chat-threads";

export const isBrowser = () => typeof window !== "undefined";

export function newThreadId() {
  return isBrowser() && "randomUUID" in crypto
    ? crypto.randomUUID()
    : Math.random().toString(36).slice(2, 12);
}

export function loadThreads(): ChatThread[] {
  if (!isBrowser()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as ChatThread[]) : [];
    return Array.isArray(parsed)
      ? parsed.sort((a, b) => b.updatedAt - a.updatedAt)
      : [];
  } catch {
    return [];
  }
}

export function saveThreads(threads: ChatThread[]) {
  if (!isBrowser()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(threads));
}

export function createThread(id = newThreadId()): ChatThread {
  const thread: ChatThread = {
    id,
    title: "New conversation",
    updatedAt: Date.now(),
    messages: [],
  };
  saveThreads([thread, ...loadThreads().filter((item) => item.id !== id)]);
  return thread;
}

export function getThread(id: string): ChatThread | undefined {
  return loadThreads().find((thread) => thread.id === id);
}

export function deleteThread(id: string) {
  saveThreads(loadThreads().filter((thread) => thread.id !== id));
}

export function titleFromMessages(messages: UIMessage[]) {
  const first = messages.find((message) => message.role === "user");
  if (!first) return "New conversation";
  const text = first.parts
    .map((part) => (part.type === "text" ? part.text : ""))
    .join(" ")
    .trim();
  return text ? text.slice(0, 48) + (text.length > 48 ? "…" : "") : "New conversation";
}

export function persistMessages(id: string, messages: UIMessage[]) {
  const threads = loadThreads();
  const existing = threads.find((thread) => thread.id === id);
  const updated: ChatThread = {
    id,
    title: titleFromMessages(messages),
    updatedAt: Date.now(),
    messages,
  };
  saveThreads([
    updated,
    ...threads.filter((thread) => thread.id !== (existing?.id ?? id)),
  ]);
}
