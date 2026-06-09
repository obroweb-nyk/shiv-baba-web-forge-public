import { createFileRoute } from "@tanstack/react-router";
import ProductLayout from "@/components/ProductLayout";
import heroAsset from "@/assets/hero-warehouse.asset.json";

export const Route = createFileRoute("/products/structural-steel-buildings")({
  head: () => ({
    meta: [
      { title: "Structural Steel Buildings — Shiv Baba Metal Constructions" },
      { name: "description", content: "Custom structural steel buildings — power plants, refineries, cement factories and heavy industrial infrastructure. 500 to 25,000 MT capacity." },
      { property: "og:title", content: "Structural Steel Buildings" },
      { property: "og:description", content: "Heavy industrial structural steel — design, fabrication & erection at scale." },
      { property: "og:image", content: heroAsset.url },
      { property: "twitter:image", content: heroAsset.url },
    ],
  }),
  component: () => (
    <ProductLayout
      title="Structural Steel Buildings"
      tagline="Heavy industry. Heavyweight engineering."
      image={heroAsset.url}
      intro="Custom-engineered structural steel for the most demanding industrial environments — from refineries and power plants to large-format factories and warehouses."
      bullets={[
        "Tailored designs using STAAD & Tekla",
        "Capacity from 500 to 25,000 MT per project",
        "CNC cutting & multi-drill head production lines",
        "Power plants, petrochem & cement factories",
        "Aircraft hangars, sports complexes & campuses",
      ]}
    />
  ),
});
