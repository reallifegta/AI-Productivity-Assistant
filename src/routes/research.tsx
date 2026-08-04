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

const presets = [
  "Pricing strategy for premium salon-only haircare",
  "Bakuchiol vs retinol in professional skincare",
  "Compliance checklist for cosmetic labelling",
  "2026 nailcare trends for commercial salons",
];

export const Route = createFileRoute("/research")({
  head: () => ({
    meta: [
      { title: "Market & Product Research Assistant | BeautyTrade Connect" },
      {
        name: "description",
        content:
          "Analyse beauty industry trends, formulation ingredients, compliance requirements and wholesale pricing strategies.",
      },
      { property: "og:title", content: "Market & Product Research Assistant" },
      {
        property: "og:description",
        content: "Structured market insights, competitor summaries and recommendations.",
      },
    ],
  }),
  component: Research,
});

function Research() {
  const { output, setOutput, loading, run } = useAiTool("research");
  const [query, setQuery] = useState("");
  const [focus, setFocus] = useState("Market trends");
  const [region, setRegion] = useState("South Africa");

  const generate = (value?: string) => {
    const q = value ?? query;
    if (!q.trim()) return;
    run(`Research focus: ${focus}\nMarket / region: ${region}\nQuery: ${q}`);
  };

  return (
    <DashboardLayout
      title="Market & Product Research Assistant"
      description="Trends, ingredients, compliance and pricing intelligence"
    >
      <ToolWorkspace
        loading={loading}
        output={output}
        onOutputChange={setOutput}
        emptyHint="Ask about a trend, ingredient, competitor or pricing question to get structured market insights and recommendations."
        form={
          <>
            <div className="space-y-2">
              <Label htmlFor="query">Research query</Label>
              <Input
                id="query"
                value={query}
                maxLength={500}
                placeholder="Wholesale margins for salon-exclusive serums"
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => event.key === "Enter" && generate()}
              />
            </div>

            <div className="space-y-2">
              <Label>Focus area</Label>
              <Select value={focus} onValueChange={setFocus}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {[
                    "Market trends",
                    "Formulation ingredients",
                    "Compliance check",
                    "Pricing strategy",
                    "Competitor analysis",
                  ].map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="region">Market / region</Label>
              <Input
                id="region"
                value={region}
                maxLength={80}
                onChange={(event) => setRegion(event.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Quick starts</Label>
              <div className="flex flex-wrap gap-2">
                {presets.map((preset) => (
                  <Button
                    key={preset}
                    variant="outline"
                    size="sm"
                    className="h-auto whitespace-normal py-1.5 text-left text-xs"
                    onClick={() => {
                      setQuery(preset);
                      generate(preset);
                    }}
                  >
                    {preset}
                  </Button>
                ))}
              </div>
            </div>

            <Button
              onClick={() => generate()}
              disabled={loading || !query.trim()}
              className="w-full"
            >
              {loading ? "Researching…" : "Run research"}
            </Button>
          </>
        }
      />
    </DashboardLayout>
  );
}
