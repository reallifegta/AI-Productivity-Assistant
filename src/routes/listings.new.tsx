import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Upload } from "lucide-react";
import { toast } from "sonner";
import { DashboardLayout } from "@/components/dashboard-layout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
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
import { addListing } from "@/lib/catalog-store";
import { subcategories, vendors, type PriceTier } from "@/lib/mock-data";

export const Route = createFileRoute("/listings/new")({
  head: () => ({
    meta: [
      { title: "Add New Product Listing | BeautyTrade Connect" },
      {
        name: "description",
        content:
          "Four-step listing wizard for hair care manufacturers: basic info, tiered wholesale pricing, stock and fulfillment, compliance and media.",
      },
      { property: "og:title", content: "Add New Product Listing | BeautyTrade Connect" },
      {
        property: "og:description",
        content: "List a hair care product with MoQ, bulk tiers, batch data and certificates.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ListingWizard,
});

const steps = [
  "Basic info",
  "Wholesale pricing",
  "Stock & fulfillment",
  "Compliance & media",
];

function ListingWizard() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);

  const [name, setName] = useState("");
  const [subcategory, setSubcategory] = useState<string>("Oils");
  const [sku, setSku] = useState("");
  const [vendor, setVendor] = useState(vendors[0]?.name ?? "Mara Botanics");
  const [description, setDescription] = useState("");

  const [retailPrice, setRetailPrice] = useState("22");
  const [moq, setMoq] = useState("12");
  const [tiers, setTiers] = useState<PriceTier[]>([
    { minQty: 1, maxQty: 10, unitPrice: 15 },
    { minQty: 11, maxQty: 49, unitPrice: 11.5 },
    { minQty: 50, maxQty: null, unitPrice: 8 },
  ]);

  const [stock, setStock] = useState("500");
  const [leadTime, setLeadTime] = useState("5");
  const [madeToOrder, setMadeToOrder] = useState(false);
  const [batchNumber, setBatchNumber] = useState("");
  const [shelfLife, setShelfLife] = useState("24");
  const [expiry, setExpiry] = useState("2028-12-31");

  const [ingredients, setIngredients] = useState("");
  const [certificate, setCertificate] = useState("");
  const [imageName, setImageName] = useState("");
  const [emoji, setEmoji] = useState("🌿");

  const setTier = (index: number, patch: Partial<PriceTier>) =>
    setTiers((prev) => prev.map((tier, i) => (i === index ? { ...tier, ...patch } : tier)));

  const canContinue =
    step === 0 ? name.trim().length > 2 && sku.trim().length > 1 : true;

  const publish = (status: "Active" | "Draft") => {
    addListing({
      id: `L-${Math.floor(Math.random() * 9000 + 1000)}`,
      sku: sku.trim().toUpperCase(),
      name: name.trim(),
      subcategory,
      vendor,
      description: description.trim() || "No description provided yet.",
      ingredients: ingredients
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      retailPrice: Number(retailPrice) || 0,
      moq: Number(moq) || 1,
      tiers,
      stock: Number(stock) || 0,
      leadTimeDays: Number(leadTime) || 0,
      madeToOrder,
      batchNumber: batchNumber.trim() || "TBC",
      shelfLifeMonths: Number(shelfLife) || 0,
      expiry,
      certified: Boolean(certificate),
      image: emoji || "🧴",
      status,
      views: 0,
      quotes: 0,
      buyBoxWinRate: 0,
      conversion: 0,
    });
    toast.success(`${name} saved as ${status.toLowerCase()}`);
    void navigate({ to: "/listings" });
  };

  return (
    <DashboardLayout
      title="Add new product"
      description="Four steps to a marketplace-ready wholesale listing"
    >
      <div className="mx-auto max-w-3xl space-y-5">
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {steps.map((label, index) => (
            <li
              key={label}
              className={`rounded-lg border px-3 py-2 text-xs ${
                index === step
                  ? "border-primary bg-primary/10 text-primary"
                  : index < step
                    ? "border-border text-muted-foreground"
                    : "border-border text-muted-foreground/70"
              }`}
            >
              <span className="flex items-center gap-1.5 font-medium">
                {index < step ? <Check className="h-3.5 w-3.5" /> : `${index + 1}.`} {label}
              </span>
            </li>
          ))}
        </ol>

        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-semibold">
              Step {step + 1} — {steps[step]}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {step === 0 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="name">Product name</Label>
                  <Input
                    id="name"
                    value={name}
                    maxLength={120}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Rosemary Growth Oil 100ml"
                  />
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Sub-category</Label>
                    <Select value={subcategory} onValueChange={setSubcategory}>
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
                    <Label htmlFor="sku">SKU</Label>
                    <Input
                      id="sku"
                      value={sku}
                      maxLength={32}
                      onChange={(event) => setSku(event.target.value)}
                      placeholder="MB-ROS-100"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Manufacturer profile</Label>
                  <Select value={vendor} onValueChange={setVendor}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {vendors.map((item) => (
                        <SelectItem key={item.id} value={item.name}>
                          {item.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="description">Short description</Label>
                  <Textarea
                    id="description"
                    value={description}
                    maxLength={600}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Cold-pressed rosemary scalp oil for density and edge regrowth…"
                    className="min-h-24"
                  />
                </div>
              </>
            )}

            {step === 1 && (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="retail">Recommended retail price ($/unit)</Label>
                    <Input
                      id="retail"
                      type="number"
                      min={0}
                      value={retailPrice}
                      onChange={(event) => setRetailPrice(event.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="moq">Minimum order quantity (MoQ)</Label>
                    <Input
                      id="moq"
                      type="number"
                      min={1}
                      value={moq}
                      onChange={(event) => setMoq(event.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <Label>Tiered wholesale pricing</Label>
                  {tiers.map((tier, index) => (
                    <div
                      key={index}
                      className="grid grid-cols-3 items-end gap-2 rounded-lg border border-border p-3"
                    >
                      <div className="space-y-1">
                        <span className="text-xs text-muted-foreground">Min qty</span>
                        <Input
                          type="number"
                          min={1}
                          value={tier.minQty}
                          onChange={(event) =>
                            setTier(index, { minQty: Number(event.target.value) || 1 })
                          }
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs text-muted-foreground">Max qty (blank = ∞)</span>
                        <Input
                          type="number"
                          min={1}
                          value={tier.maxQty ?? ""}
                          onChange={(event) =>
                            setTier(index, {
                              maxQty: event.target.value ? Number(event.target.value) : null,
                            })
                          }
                        />
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs text-muted-foreground">$ / unit</span>
                        <Input
                          type="number"
                          min={0}
                          step="0.5"
                          value={tier.unitPrice}
                          onChange={(event) =>
                            setTier(index, { unitPrice: Number(event.target.value) || 0 })
                          }
                        />
                      </div>
                    </div>
                  ))}
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      setTiers((prev) => [
                        ...prev,
                        { minQty: 100, maxQty: null, unitPrice: 6 },
                      ])
                    }
                  >
                    Add pricing tier
                  </Button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="stock">In-stock quantity</Label>
                    <Input
                      id="stock"
                      type="number"
                      min={0}
                      value={stock}
                      onChange={(event) => setStock(event.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lead">Lead time (days)</Label>
                    <Input
                      id="lead"
                      type="number"
                      min={0}
                      value={leadTime}
                      onChange={(event) => setLeadTime(event.target.value)}
                    />
                  </div>
                </div>
                <label className="flex items-center gap-2 text-sm">
                  <Checkbox
                    checked={madeToOrder}
                    onCheckedChange={(value) => setMadeToOrder(value === true)}
                  />
                  Made-to-order (produced per purchase order)
                </label>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="batch">Batch number</Label>
                    <Input
                      id="batch"
                      value={batchNumber}
                      onChange={(event) => setBatchNumber(event.target.value)}
                      placeholder="RGO-2608"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="shelf">Shelf life (months)</Label>
                    <Input
                      id="shelf"
                      type="number"
                      min={0}
                      value={shelfLife}
                      onChange={(event) => setShelfLife(event.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="expiry">Expiry date</Label>
                    <Input
                      id="expiry"
                      type="date"
                      value={expiry}
                      onChange={(event) => setExpiry(event.target.value)}
                    />
                  </div>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div className="space-y-2">
                  <Label htmlFor="ingredients">Formulation ingredients (comma separated)</Label>
                  <Textarea
                    id="ingredients"
                    value={ingredients}
                    maxLength={800}
                    onChange={(event) => setIngredients(event.target.value)}
                    placeholder="Rosemary, Castor oil, Peppermint, Biotin"
                    className="min-h-24"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cert">Safety certificate (CPSR / MSDS)</Label>
                  <Input
                    id="cert"
                    type="file"
                    accept=".pdf,.png,.jpg,.jpeg"
                    onChange={(event) =>
                      setCertificate(event.target.files?.[0]?.name ?? "")
                    }
                  />
                  {certificate && (
                    <Badge variant="secondary" className="bg-primary/15 text-primary">
                      <Upload className="mr-1 h-3 w-3" /> {certificate}
                    </Badge>
                  )}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="images">Product images</Label>
                    <Input
                      id="images"
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(event) =>
                        setImageName(
                          event.target.files?.length
                            ? `${event.target.files.length} image(s) attached`
                            : "",
                        )
                      }
                    />
                    {imageName && (
                      <p className="text-xs text-muted-foreground">{imageName}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="emoji">Catalog thumbnail glyph</Label>
                    <Input
                      id="emoji"
                      value={emoji}
                      maxLength={2}
                      onChange={(event) => setEmoji(event.target.value)}
                    />
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="outline"
            disabled={step === 0}
            onClick={() => setStep((value) => value - 1)}
          >
            Back
          </Button>
          {step < steps.length - 1 ? (
            <Button
              className="ml-auto"
              disabled={!canContinue}
              onClick={() => setStep((value) => value + 1)}
            >
              Continue
            </Button>
          ) : (
            <div className="ml-auto flex gap-2">
              <Button variant="outline" onClick={() => publish("Draft")}>
                Save as draft
              </Button>
              <Button onClick={() => publish("Active")}>Publish listing</Button>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
