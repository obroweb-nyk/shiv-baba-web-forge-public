import { createFileRoute } from "@tanstack/react-router";
import ProductLayout from "@/components/ProductLayout";
import petrochemAsset from "@/assets/petrochem.asset.json";

export const Route = createFileRoute("/products/construction")({
  head: () => ({
    meta: [
      { title: "Construction Services — Shiv Baba Metal Constructions" },
      { name: "description", content: "End-to-end construction services: civil works, foundations, erection, project management and turnkey execution across India." },
      { property: "og:title", content: "Construction Services" },
      { property: "og:description", content: "Turnkey construction — civil, structural erection and PMC under one roof." },
      { property: "og:image", content: petrochemAsset.url },
      { property: "twitter:image", content: petrochemAsset.url },
    ],
  }),
  component: () => (
    <ProductLayout
      title="Construction"
      tagline="From foundation to handover."
      image={petrochemAsset.url}
      intro="Comprehensive construction services covering civil works, structural erection and project management — delivering complete facilities ready for operation."
      bullets={[
        "Civil works & foundations",
        "Structural steel erection",
        "Mechanical, electrical & plumbing coordination",
        "Project Management Consultancy (PMC)",
        "Turnkey execution with single-point accountability",
      ]}
    />
  ),
});
