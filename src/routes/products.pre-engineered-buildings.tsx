import { createFileRoute } from "@tanstack/react-router";
import ProductLayout from "@/components/ProductLayout";
import steelFrameAsset from "@/assets/steel-frame.asset.json";
import pebSystemAsset from "@/assets/peb-system.asset.json";

export const Route = createFileRoute("/products/pre-engineered-buildings")({
  head: () => ({
    meta: [
      {
        title:
          "Pre-Engineered Buildings (PEB) — Shiv Baba Metal Constructions",
      },
      {
        name: "description",
        content:
          "Pre-Engineered Building systems designed, engineered, manufactured and shipped in under 8 weeks. Up to 93m clear spans, eave heights to 30m.",
      },
      {
        property: "og:title",
        content: "Pre-Engineered Buildings (PEB) — Shiv Baba Metal Constructions",
      },
      {
        property: "og:description",
        content:
          "Discover integrated speed, quality, and structural integrity with our PEB systems. Project costs as low as 30% of conventional steel structures.",
      },
      { property: "og:image", content: pebSystemAsset.url },
      { property: "twitter:image", content: pebSystemAsset.url },
    ],
  }),
  component: () => (
    <ProductLayout
      title="Pre-Engineered Buildings"
      tagline="Engineered for speed. Built for scale."
      image={pebSystemAsset.url}
      intro="Discover the ultimate integration of speed, quality, and structural integrity. The Shiv Baba Metal Constructions Pre-Engineered Building System is designed, engineered, manufactured, and shipped in less than 8 weeks. By optimizing space usability and accelerating occupancy timelines, our PEB systems deliver exceptional efficiency, bringing project costs as low as 30% of conventional steel structures."
      bullets={[
        "Design, engineering, manufacturing & delivery in under 8 weeks",
        "Project costs as low as 30% of conventional structures",
        "Clear spans up to 93 meters wide",
        "Eave heights up to 30 meters high",
        "Fully integrated, high-performance systems",
      ]}
      sections={[
        {
          heading: "The Shiv Baba Advantage",
          content:
            "From initial planning to final occupancy, our building systems deliver unmatched versatility, flexibility, and comprehensive value-engineering. As one of the fastest-growing construction methods globally, it offers clear advantages for every stakeholder involved in a project:",
          items: [
            "Rapid Execution: Streamlined manufacturing and delivery in under 8 weeks.",
            "Maximum Value: Drastic reductions in labor and time, allowing for faster return on investment through early occupancy.",
            "Versatile Applications: An ideal, highly adaptable solution for any non-residential, low-rise structure.",
          ],
          image: pebSystemAsset.url,
          imagePosition: "right",
        },
        {
          heading: "Exceptional Structural Capabilities",
          content:
            "Engineered to accommodate massive architectural and industrial demands, our systems achieve impressive scale without compromising stability:",
          items: [
            "Clear Spans: Up to 93 meters wide for completely unobstructed interior space.",
            "Eave Heights: Up to 30 meters high to support large-scale operations and equipment.",
          ],
          image: pebSystemAsset.url,
          imagePosition: "left",
        },
        {
          heading: "Comprehensive Structural Components",
          subheading:
            "Every Shiv Baba Metal Constructions PEB is delivered as a fully integrated, high-performance system consisting of:",
          content:
            "Our complete system includes everything needed for a turnkey solution, from primary structural elements to finishing accessories.",
          items: [
            "Primary Framing: Heavy-duty main structural steel frames.",
            "Secondary Framing: Precision-formed Z and C structural sections.",
            "Roof & Wall Panels: High-quality single-skin or advanced insulated sandwich panels.",
            "Structural Subsystems: Integrated architectural elements including canopies, fascias, and partitions.",
            "Floor Systems: Industrial mezzanines, catwalks, and operational platforms.",
            "Building Accessories: Functional finishing pieces such as sliding doors, roll-up doors, windows, and louvers.",
          ],
          image: pebSystemAsset.url,
          imagePosition: "right",
        },
      ]}
    />
  ),
});
