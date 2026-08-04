import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { ToolWorkspace, useAiTool } from "@/components/tool-workspace";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/email")({
  head: () => ({
    meta: [
      { title: "Smart Email Generator | BeautyTrade Connect" },
      {
        name: "description",
        content:
          "Generate professional B2B wholesale outreach emails for salons and beauty formulators with subject line suggestions.",
      },
      { property: "og:title", content: "Smart Email Generator | BeautyTrade Connect" },
      {
        property: "og:description",
        content: "AI-written wholesale pitches, consignment terms and follow-ups.",
      },
    ],
  }),
  component: EmailGenerator,
});

function EmailGenerator() {
  const { output, setOutput, loading, run } = useAiTool("email");
  const [recipient, setRecipient] = useState("Salon Owner");
  const [category, setCategory] = useState("Haircare");
  const [objective, setObjective] = useState("Stock Request");
  const [tone, setTone] = useState("Persuasive");
  const [sender, setSender] = useState("Mara Botanics");
  const [context, setContext] = useState("");

  const generate = () =>
    run(
      `Recipient type: ${recipient}
Product category: ${category}
Pitch objective: ${objective}
Desired tone: ${tone}
Sender / brand: ${sender}
Extra context: ${context || "None provided"}`,
    );

  return (
    <DashboardLayout
      title="B2B Sales & Outreach Email Generator"
      description="Ready-to-send wholesale emails with subject line options"
    >
      <ToolWorkspace
        loading={loading}
        output={output}
        onOutputChange={setOutput}
        emptyHint="Choose a recipient, category, objective and tone — BeautyTrade AI will draft a wholesale email you can edit and copy."
        form={
          <>
            <div className="space-y-2">
              <Label>Recipient type</Label>
              <Select value={recipient} onValueChange={setRecipient}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Salon Owner">Salon Owner</SelectItem>
                  <SelectItem value="Formulator">Formulator</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Product category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {["Haircare", "Skincare", "Nailcare", "Barbering", "Spa & Body"].map(
                    (item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ),
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Pitch objective</Label>
              <Select value={objective} onValueChange={setObjective}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Stock Request">Stock Request</SelectItem>
                  <SelectItem value="Consignment Terms">Consignment Terms</SelectItem>
                  <SelectItem value="Follow-up">Follow-up</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Desired tone</Label>
              <Select value={tone} onValueChange={setTone}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Formal">Formal</SelectItem>
                  <SelectItem value="Friendly">Friendly</SelectItem>
                  <SelectItem value="Persuasive">Persuasive</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="sender">Your brand / business</Label>
              <Input
                id="sender"
                value={sender}
                maxLength={100}
                onChange={(event) => setSender(event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="context">Extra context (optional)</Label>
              <Textarea
                id="context"
                value={context}
                maxLength={1500}
                placeholder="MOQ, margins, previous conversation, launch dates…"
                onChange={(event) => setContext(event.target.value)}
                className="min-h-24"
              />
            </div>

            <Button onClick={generate} disabled={loading} className="w-full">
              {loading ? "Generating…" : "Generate email"}
            </Button>
          </>
        }
      />
    </DashboardLayout>
  );
}
