import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { DashboardLayout } from "@/components/dashboard-layout";
import { ToolWorkspace, useAiTool } from "@/components/tool-workspace";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/planner")({
  head: () => ({
    meta: [
      { title: "Wholesale Inventory & Task Planner | BeautyTrade Connect" },
      {
        name: "description",
        content:
          "Generate prioritised daily and weekly schedules for stock reordering, consignment follow-ups and salon sales visits.",
      },
      { property: "og:title", content: "Wholesale Inventory & Task Planner" },
      {
        property: "og:description",
        content: "Priority-ranked operational task lists for beauty wholesale teams.",
      },
    ],
  }),
  component: Planner;
});

function Planner() {
  const { output, setOutput, loading, run } = useAiTool("planner");
  const [horizon, setHorizon] = useState("Weekly");
  const [restock, setRestock] = useState("");
  const [consignment, setConsignment] = useState("");
  const [targets, setTargets] = useState("");

  const generate = () =>
    run(
      `Planning horizon: ${horizon}
Stock restocking cycles: ${restock || "Not provided"}
Active consignment list: ${consignment || "Not provided"}
Seller targets: ${targets || "Not provided"}`,
    );

  return (
    <DashboardLayout
      title="Wholesale Inventory & Task Planner"
      description="Prioritised restock, consignment and sales-visit schedules"
    >
      <ToolWorkspace
        loading={loading}
        output={output}
        onOutputChange={setOutput}
        emptyHint="Add your restock cycles, consignment accounts and sales targets to get a High/Medium/Low priority plan and a day-by-day schedule."
        form={
          <>
            <div className="space-y-2">
              <Label>Planning horizon</Label>
              <Select value={horizon} onValueChange={setHorizon}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Daily">Daily</SelectItem>
                  <SelectItem value="Weekly">Weekly</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="restock">Stock restocking cycles</Label>
              <Textarea
                id="restock"
                value={restock}
                maxLength={3000}
                placeholder="Keratin Bond: 48 units left, 14-day lead time. Scalp Mask on backorder…"
                onChange={(event) => setRestock(event.target.value)}
                className="min-h-28"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="consignment">Active consignment list</Label>
              <Textarea
                id="consignment"
                value={consignment}
                maxLength={3000}
                placeholder="The Gloss Room — R3,552, 60-day terms, due 30 Sep…"
                onChange={(event) => setConsignment(event.target.value)}
                className="min-h-28"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="targets">Seller targets</Label>
              <Textarea
                id="targets"
                value={targets}
                maxLength={3000}
                placeholder="R450k monthly revenue, 8 new salon accounts, 12 site visits…"
                onChange={(event) => setTargets(event.target.value)}
                className="min-h-24"
              />
            </div>

            <Button onClick={generate} disabled={loading} className="w-full">
              {loading ? "Planning…" : "Generate plan"}
            </Button>
          </>
        }
      />
    </DashboardLayout>
  );
}
