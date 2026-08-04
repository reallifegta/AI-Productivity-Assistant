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
import { subcategories } from "@/lib/mock-data";

export const Route = createFileRoute("/copywriter")({
  head: () => ({
    meta: [
      { title: "AI Listing Copywriter & SEO Builder | BeautyTrade Connect" },
      {
        name: "description",
        content:
          "Turn raw ingredients and benefits into high-converting hair care product titles, feature bullets and SEO search tags for your wholesale listing.",
      },
      { property: "og:title", content: "AI Listing Copywriter & SEO Builder" },
      {
        property: "og:description",
        content: "Auto-generate titles, bullets and search tags for hair care listings.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Copywriter,
});

function Copywriter() {
  const { output, setOutput, loading, run } = useAiTool("listing");
  const [name, setName] = useState("");
  const [category, setCategory] = useState<string>("Oils");
  const [ingredients, setIngredients] = useState("");
  const [benefits, setBenefits] = useState("");
  const [audience, setAudience] = useState("Salons");

  const generate = () =>
    run(
      `Product name: ${name || "Not provided"}
Sub-category: ${category}
Key raw ingredients: ${ingredients || "Not provided"}
Product benefits: ${benefits || "Not provided"}
Primary buyer: ${audience}`,
    );

  return (
    <DashboardLayout
      title="AI Listing Copywriter & SEO Builder"
      description="High-converting titles, bullets and search tags for your listings"
    >
      <ToolWorkspace
        loading={loading}
        output={output}
        onOutputChange={setOutput}
        emptyHint="Enter your raw ingredients and benefits to generate product titles, feature bullets, a long description and SEO search tags."
        form={
          <>
            <div className="space-y-2">
              <Label htmlFor="pname">Product name (optional)</Label>
              <Input
                id="pname"
                value={name}
                maxLength={120}
                onChange={(event) => setName(event.target.value)}
                placeholder="Rosemary Growth Oil 100ml"
              />
            </div>

            <div className="space-y-2">
              <Label>Sub-category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {subcategories.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ingredients">Key raw ingredients</Label>
              <Textarea
                id="ingredients"
                value={ingredients}
                maxLength={1500}
                onChange={(event) => setIngredients(event.target.value)}
                placeholder="Rosemary extract, castor oil, chebe powder, biotin…"
                className="min-h-28"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="benefits">Product benefits</Label>
              <Textarea
                id="benefits"
                value={benefits}
                maxLength={1500}
                onChange={(event) => setBenefits(event.target.value)}
                placeholder="Supports edge regrowth, reduces breakage, non-greasy finish…"
                className="min-h-28"
              />
            </div>

            <div className="space-y-2">
              <Label>Primary buyer</Label>
              <Select value={audience} onValueChange={setAudience}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Salons">Salons</SelectItem>
                  <SelectItem value="Barbershops">Barbershops</SelectItem>
                  <SelectItem value="Stockists / retailers">Stockists / retailers</SelectItem>
                  <SelectItem value="Distributors">Distributors</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={generate}
              disabled={loading || ingredients.trim().length < 3}
              className="w-full"
            >
              {loading ? "Writing…" : "Generate listing copy"}
            </Button>
          </>
        }
      />
    </DashboardLayout>
  );
}
