import { useState, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import { Check, Copy, Loader2, Sparkle } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { runAiTool } from "@/lib/ai.functions";

type ToolName = "listing" | "email" | "meeting" | "planner" | "research";

export function useAiTool(tool: ToolName) {
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);

  const run = async (prompt: string) => {
    setLoading(true);
    try {
      const result = await runAiTool({ data: { tool, prompt } });
      setOutput(result.text);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong";
      toast.error(
        message.includes("429")
          ? "Rate limit reached. Please try again shortly."
          : message.includes("402")
            ? "AI credits exhausted. Add credits to continue."
            : `Generation failed: ${message}`,
      );
    } finally {
      setLoading(false);
    }
  };

  return { output, setOutput, loading, run };
}

export function ToolWorkspace({
  form,
  output,
  onOutputChange,
  loading,
  emptyHint,
}: {
  form: ReactNode;
  output: string;
  onOutputChange: (value: string) => void;
  loading: boolean;
  emptyHint: string;
}) {
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
      <Card className="h-fit">
        <CardHeader>
          <CardTitle className="text-sm font-semibold">Inputs</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">{form}</CardContent>
      </Card>

      <Card className="min-h-[420px]">
        <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0">
          <CardTitle className="text-sm font-semibold">AI output</CardTitle>
          {output && !loading && (
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={() => setEditing((v) => !v)}>
                {editing ? "Preview" : "Edit"}
              </Button>
              <Button variant="secondary" size="sm" onClick={copy}>
                {copied ? (
                  <Check className="mr-1.5 h-3.5 w-3.5" />
                ) : (
                  <Copy className="mr-1.5 h-3.5 w-3.5" />
                )}
                Copy
              </Button>
            </div>
          )}
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="flex h-64 flex-col items-center justify-center gap-3 text-muted-foreground">
              <Loader2 className="h-5 w-5 animate-spin text-primary" />
              <p className="text-sm">Generating with BeautyTrade AI…</p>
            </div>
          ) : !output ? (
            <div className="flex h-64 flex-col items-center justify-center gap-3 px-6 text-center text-muted-foreground">
              <Sparkle className="h-5 w-5 text-primary" />
              <p className="max-w-sm text-sm">{emptyHint}</p>
            </div>
          ) : editing ? (
            <Textarea
              value={output}
              onChange={(event) => onOutputChange(event.target.value)}
              className="min-h-[420px] font-mono text-xs"
            />
          ) : (
            <div className="prose prose-sm dark:prose-invert max-w-none text-sm leading-relaxed [&_h2]:mb-2 [&_h2]:mt-5 [&_h2]:text-base [&_h2]:font-semibold [&_li]:my-1 [&_p]:my-2 [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:border-border [&_td]:p-2 [&_th]:border [&_th]:border-border [&_th]:bg-muted [&_th]:p-2 [&_th]:text-left [&_ul]:list-disc [&_ul]:pl-5">
              <ReactMarkdown>{output}</ReactMarkdown>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
