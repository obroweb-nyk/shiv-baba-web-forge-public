import { createFileRoute } from "@tanstack/react-router";
import ProductLayout from "@/components/ProductLayout";
import projectsAsset from "@/assets/projects-grid.asset.json";

export const Route = createFileRoute("/products/roof-and-wall-panels")({
  head: () => ({
    meta: [
      { title: "Roof & Wall Panels — Shiv Baba Metal Constructions" },
      { name: "description", content: "Bare and color-coated Galvalume sheets, standing-seam leak-proof roofing, insulated PUF sandwich panels and polycarbonate daylight sheets." },
      { property: "og:title", content: "Roof & Wall Panels" },
      { property: "og:description", content: "Premium roofing and cladding systems engineered for performance and durability." },
      { property: "og:image", content: projectsAsset.url },
      { property: "twitter:image", content: projectsAsset.url },
    ],
  }),
  component: () => (
    <ProductLayout
      title="Roof & Wall Panels"
      tagline="Weather-tight envelopes. Built to last."
      image={projectsAsset.url}
      intro="Complete roofing and cladding systems for industrial, commercial and institutional buildings — combining structural strength, thermal performance and long service life."
      bullets={[
        "Bare & color-coated Galvalume sheeting",
        "Standing-seam leak-proof roofing systems",
        "Insulated PUF sandwich panels — 30mm to 100mm",
        "Polycarbonate & FRP daylight sheets",
        "High-density glass wool insulation",
      ]}
    />
  ),
});
