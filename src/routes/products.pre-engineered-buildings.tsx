import { createFileRoute } from "@tanstack/react-router";
import ProductLayout from "@/components/ProductLayout";
import steelFrameAsset from "@/assets/steel-frame.asset.json";

export const Route = createFileRoute("/products/pre-engineered-buildings")({
  head: () => ({
    meta: [
      { title: "Pre-Engineered Buildings (PEB) — Shiv Baba Metal Constructions" },
      { name: "description", content: "Weight-optimized PEB systems with primary frames, secondary framing (Z & C sections), insulated panels and accessories. Clear spans up to 90m, shipped in weeks." },
      { property: "og:title", content: "Pre-Engineered Buildings (PEB)" },
      { property: "og:description", content: "Turnkey PEB structures engineered for speed, scale and value across India." },
      { property: "og:image", content: steelFrameAsset.url },
      { property: "twitter:image", content: steelFrameAsset.url },
    ],
  }),
  component: () => (
    <ProductLayout
      title="Pre-Engineered Buildings"
      tagline="Engineered for speed. Built for scale."
      image={steelFrameAsset.url}
      intro="Our Pre-Engineered Building (PEB) system is unmatched in speed and value. Buildings designed, engineered, manufactured and shipped in weeks — at a fraction of the cost of conventional steel construction."
      bullets={[
        "Primary framing — tapered & rigid main frames",
        "Secondary framing — Z and C cold-formed sections",
        "Roof & wall panels — single-skin and insulated sandwich",
        "Crane systems, mezzanines, canopies & fascias",
        "Clear spans up to 90m, eave heights up to 30m",
      ]}
    />
  ),
});
