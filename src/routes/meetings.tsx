import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { ToolWorkspace, useAiTool } from "@/components/tool-workspace";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/meetings")({
  head: () => ({
    meta: [
      { title: "Vendor Meeting Summarizer | BeautyTrade Connect" },
      {
        name: "description",
        content:
          "Turn raw salon visit and supplier negotiation notes into summaries, decisions, owners and payment deadlines.",
      },
      { property: "og:title", content: "Vendor Meeting Summarizer | BeautyTrade Connect" },
      {
        property: "og:description",
        content: "Executive summary, key decisions, action items and consignment deadlines.",
      },
    ],
  }),
  component: MeetingSummarizer,
});

function MeetingSummarizer() {
  const { output, setOutput, loading, run } = useAiTool("meeting");
  const [notes, setNotes] = useState("");

  return (
    <DashboardLayout
      title="B2B Vendor Meeting Summarizer"
      description="Salon visits and supplier negotiations, structured in seconds"
    >
      <ToolWorkspace
        loading={loading}
        output={output}
        onOutputChange={setOutput}
        emptyHint="Paste raw meeting notes to get an executive summary, key decisions, owned action items and payment or consignment deadlines."
        form={
          <>
            <div className="space-y-2">
              <Label htmlFor="notes">Raw meeting notes</Label>
              <Textarea
                id="notes"
                value={notes}
                maxLength={12000}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Met Thandi at Lumière Hair Studio. Wants 12 units keratin bond on 60-day consignment…"
                className="min-h-[320px] text-sm"
              />
              <p className="text-xs text-muted-foreground">{notes.length}/12000 characters</p>
            </div>
            <Button
              onClick={() => run(notes)}
              disabled={loading || notes.trim().length < 20}
              className="w-full"
            >
              {loading ? "Summarizing…" : "Summarize meeting"}
            </Button>
          </>
        }
      />
    </DashboardLayout>
  );
}
