import { createFileRoute, Link } from "@tanstack/react-router";
import heroAsset from "@/assets/hero-warehouse.asset.json";
import steelFrameAsset from "@/assets/steel-frame.asset.json";
import petrochemAsset from "@/assets/petrochem.asset.json";
import cleanroomAsset from "@/assets/cleanroom.asset.json";
import projectsAsset from "@/assets/projects-grid.asset.json";
import logoAsset from "@/assets/logo.asset.json";
import SocialLinks from "@/components/SocialLinks";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shiv Baba Metal Constructions — Structural Steel & PEB Specialists" },
      { name: "description", content: "Turnkey structural steel, Pre-Engineered Buildings (PEB), heavy industrial infrastructure and cleanroom systems across India. Design, fabrication, erection & PMC." },
      { property: "og:title", content: "Shiv Baba Metal Constructions" },
      { property: "og:description", content: "Engineering Excellence. Delivering Scale. Turnkey PEB, structural steel fabrication & erection across India." },
      { property: "og:image", content: heroAsset.url },
      { property: "twitter:image", content: heroAsset.url },
    ],
  }),
  component: Index,
});

const services = [
  { title: "Pre-Engineered Buildings", desc: "Weight-optimized rigid frames, purlins, girts and insulated cover sheeting for rapid build-outs.", img: steelFrameAsset.url },
  { title: "Structural Steel Fabrication & Erection", desc: "Scalable capacity from 500 to 25,000 MT with CNC cutting and multi-drill head production lines.", img: projectsAsset.url },
  { title: "Heavy Industrial Infrastructure", desc: "Robust frameworks for Power Plants, Petrochemical Refineries and Cement Factories.", img: petrochemAsset.url },
  { title: "Cleanroom Modular Systems", desc: "Turnkey containment using GI, HPL and GRP technology for pharma & food-grade facilities.", img: cleanroomAsset.url },
];

const sectors = [
  "High-Capacity Factories", "Rice Mills", "Commercial Warehouses",
  "Pharmaceutical Facilities", "Food Processing Plants", "Aircraft Hangars",
  "Educational Campuses", "Sports Complexes", "Commercial Showrooms",
];

const productGroups = [
  { title: "Structural Additions", items: ["Cold-Formed C & Z Purlins (GI & Painted)", "Top-Running & Underhung Crane Systems", "Vertical & Curved Architectural Fascias", "Customized Sidewall Canopies & Framed Openings"] },
  { title: "Roof & Cladding Systems", items: ["Bare & Color-Coated Galvalume Sheets", "Standing Seam Leak-Proof Roofing", "Polycarbonate & FRP Daylight Sheets", "Insulated PUF Panels (30mm to 100mm)"] },
  { title: "Industrial Accessories", items: ["Heavy-Duty Aluminum & SS Turbo Ventilators", "High-Density Glass Wool Insulation (50mm)", "High-Security Rolling Shutters & Steel Doors", "Heavy Anchor Bolts & High-Tensile Fasteners"] },
];

const clients = [
  "Arfin India Pvt. Ltd.", "Sakar Industries", "Sundram Fasteners Ltd.", "Suzlon Energy Ltd.",
  "JBF Petrochemicals Ltd.", "Chemfab Alkalis Ltd.", "Shasun Pharmaceuticals Ltd.",
  "Venkatramana Food Specialties", "CP Aquaculture India", "Shandong Tiejun Electric Power",
  "Cryolor Asia Pacific", "Airmaster Technologies", "Velammal International School", "Aadukalam Sports Complex",
];

const stats = [
  { value: "25,000 MT", label: "Annual fabrication capacity" },
  { value: "10+ Years", label: "Engineering experience" },
  { value: "PAN-India", label: "Project footprint" },
  { value: "STAAD · Tekla", label: "Engineering tech stack" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/75 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-3">
            <img src={logoAsset.url} alt="Shiv Baba Metal logo" className="h-9 w-9 rounded-full object-cover ring-2 ring-accent/40" />
            <div className="leading-tight">
              <div className="font-display font-bold text-sm tracking-tight">SHIV BABA</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Metal Constructions</div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#expertise" className="hover:text-primary transition-colors">Expertise</a>
            <a href="#peb" className="hover:text-primary transition-colors">PEB</a>
            <div className="relative group">
              <a href="#products" className="hover:text-primary transition-colors inline-flex items-center gap-1">
                Products
                <svg className="h-3 w-3 opacity-60" viewBox="0 0 12 12" fill="none"><path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </a>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all absolute left-1/2 -translate-x-1/2 top-full pt-3 w-64 z-50">
                <div className="rounded-lg border border-border bg-background/95 backdrop-blur-md shadow-lg overflow-hidden">
                  <Link to="/products/pre-engineered-buildings" className="block px-4 py-2.5 text-sm hover:bg-accent/10 hover:text-accent transition-colors">Pre-Engineered Buildings</Link>
                  <Link to="/products/roof-and-wall-panels" className="block px-4 py-2.5 text-sm hover:bg-accent/10 hover:text-accent transition-colors">Roof & Wall Panels</Link>
                  <Link to="/products/construction" className="block px-4 py-2.5 text-sm hover:bg-accent/10 hover:text-accent transition-colors">Construction</Link>
                  <Link to="/products/structural-steel-buildings" className="block px-4 py-2.5 text-sm hover:bg-accent/10 hover:text-accent transition-colors">Structural Steel Buildings</Link>
                </div>
              </div>
            </div>
            <a href="#clients" className="hover:text-primary transition-colors">Clients</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </nav>
          <a href="#contact" className="inline-flex items-center rounded-md px-4 py-2 text-sm font-semibold text-primary-foreground bg-primary hover:opacity-90 transition">
            Get a Quote
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative min-h-[92vh] flex items-center pt-16 overflow-hidden">
        <img src={heroAsset.url} alt="Industrial PEB warehouse complex" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8 text-primary-foreground">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs uppercase tracking-[0.2em]">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> Design · Fabrication · Erection · PMC
            </div>
            <h1 className="mt-6 text-5xl md:text-7xl font-bold leading-[1.02]">
              Engineering Excellence.<br />
              <span className="text-accent">Delivering Scale.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg md:text-xl text-white/85">
              Turnkey structural steel and Pre-Engineered Building solutions for India's heaviest industrial demands — from conceptual 3D BIM design to precision fabrication and rapid on-site erection.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a href="#expertise" className="inline-flex items-center rounded-md px-6 py-3 text-sm font-semibold bg-accent text-accent-foreground hover:opacity-90 transition shadow-lg">
                Explore Capabilities
              </a>
              <a href="#contact" className="inline-flex items-center rounded-md px-6 py-3 text-sm font-semibold bg-white/10 border border-white/30 text-white hover:bg-white/20 transition">
                Talk to Engineering
              </a>
            </div>
          </div>
          <div className="lg:col-span-4 grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl bg-white/10 backdrop-blur border border-white/20 p-4 text-primary-foreground">
                <div className="font-display font-bold text-2xl text-accent">{s.value}</div>
                <div className="mt-1 text-xs text-white/80 leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <div className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">Who We Are</div>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold">Shifting the paradigm in structural steel.</h2>
          </div>
          <div className="lg:col-span-7 space-y-5 text-muted-foreground text-lg leading-relaxed">
            <p>
              For over a decade, Shiv Baba Metal Constructions has pioneered turnkey structural engineering solutions across India. As a premier full-service contractor, we manage the complete lifecycle of heavy infrastructure — from conceptual 3D design to precision fabrication and rapid on-site erection.
            </p>
            <p>
              Our reputation is anchored on rigid commitment to flawless workmanship, strict safety compliance and accelerated project delivery — backed by an elite team of structural designers, detailers and field engineers with the scalable workforce to execute complex multi-site developments simultaneously.
            </p>
            <div className="mt-8 rounded-xl border border-border bg-card p-6">
              <div className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">Early Release of Steel</div>
              <p className="mt-2 text-foreground">
                Integrated design + detailing teams generate accurate 3D BIM models and shop drawings up-front — eliminating field errors, reducing waste and shortening project schedules.
              </p>
              <div className="mt-4 flex flex-wrap gap-2 text-xs font-mono">
                {["STAAD.Pro", "Tekla Structures", "AutoCAD", "Custom Connection Algorithms"].map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded bg-secondary text-secondary-foreground">{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERTISE */}
      <section id="expertise" className="py-24 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">Core Expertise</div>
              <h2 className="mt-3 text-4xl md:text-5xl font-bold max-w-2xl">Comprehensive structural ecosystems.</h2>
            </div>
            <p className="text-muted-foreground max-w-md">Specialized capabilities providing tailored infrastructure for India's rapidly growing industrial landscape.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((s, i) => (
              <article key={s.title} className="group relative overflow-hidden rounded-2xl bg-card border border-border" style={{ boxShadow: "var(--shadow-elevated)" }}>
                <div className="aspect-[16/10] overflow-hidden">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                </div>
                <div className="p-7">
                  <div className="text-xs font-mono text-accent">0{i + 1}</div>
                  <h3 className="mt-2 text-2xl font-bold">{s.title}</h3>
                  <p className="mt-3 text-muted-foreground">{s.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PEB */}
      <section id="peb" className="relative py-28 px-6 overflow-hidden" style={{ backgroundColor: "var(--steel)" }}>
        <div className="absolute inset-0 opacity-10">
          <img src={steelFrameAsset.url} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative max-w-7xl mx-auto text-steel-foreground">
          <div className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">Pre-Engineered Steel Buildings</div>
          <h2 className="mt-3 text-4xl md:text-6xl font-bold max-w-3xl">The future of architectural flexibility and structural integrity.</h2>
          <p className="mt-6 max-w-3xl text-white/80 text-lg">
            Shiv Baba PEB systems deploy high-strength built-up sections over conventional hot-rolled steel — dynamic frameworks of rigid frames, cold-formed purlins and girts, and premium insulated cover sheeting. Effortlessly support heavy overhead cranes, mezzanines, fascias, canopies and specialized ventilation networks.
          </p>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {sectors.map((sec) => (
              <div key={sec} className="px-5 py-4 rounded-lg bg-white/5 border border-white/10 backdrop-blur text-white/90 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-accent flex-shrink-0" />
                <span className="font-medium">{sec}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">Core Products & Accessories</div>
          <h2 className="mt-3 text-4xl md:text-5xl font-bold max-w-3xl">High-performance structural components.</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground text-lg">Industrial-grade accessories engineered to withstand extreme environmental loads.</p>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {productGroups.map((g) => (
              <div key={g.title} className="rounded-2xl border border-border bg-card p-7 hover:border-primary/40 transition">
                <h3 className="text-xl font-bold">{g.title}</h3>
                <div className="my-4 h-px bg-gradient-to-r from-accent to-transparent" />
                <ul className="space-y-3 text-sm">
                  {g.items.map((it) => (
                    <li key={it} className="flex gap-3 text-muted-foreground">
                      <span className="text-accent font-bold">+</span>
                      <span>{it}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section id="clients" className="py-24 px-6 bg-secondary">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5">
              <div className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">Proven Footprint</div>
              <h2 className="mt-3 text-4xl md:text-5xl font-bold">Elite client portfolio.</h2>
              <p className="mt-4 text-muted-foreground text-lg">Execution capability validated by an extensive list of successfully delivered projects across the Indian subcontinent — partnering with industry giants, prestigious institutions, and public infrastructure developments.</p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-2 gap-3">
              {clients.map((c) => (
                <div key={c} className="px-4 py-4 rounded-lg bg-card border border-border text-sm font-medium hover:border-accent transition">{c}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="rounded-3xl overflow-hidden bg-primary text-primary-foreground p-10 md:p-16 relative" style={{ boxShadow: "var(--shadow-elevated)" }}>
            <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full" style={{ background: "var(--gradient-accent)", opacity: 0.5, filter: "blur(60px)" }} />
            <div className="relative grid lg:grid-cols-12 gap-10">
              <div className="lg:col-span-6">
                <div className="text-xs uppercase tracking-[0.25em] text-accent font-semibold">Connect</div>
                <h2 className="mt-3 text-4xl md:text-5xl font-bold">Partner with our engineering team.</h2>
                <p className="mt-5 text-white/80 text-lg max-w-md">Let us transform your complex architectural concepts into high-performing, physical realities.</p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href="tel:+918526617175" className="inline-flex items-center rounded-md px-6 py-3 font-semibold bg-accent text-accent-foreground hover:opacity-90 transition">
                    Call +91 85266 17175
                  </a>
                  <a href="mailto:sbabametal@gmail.com" className="inline-flex items-center rounded-md px-6 py-3 font-semibold bg-white/10 border border-white/30 hover:bg-white/20 transition">
                    sbabametal@gmail.com
                  </a>
                </div>
              </div>
              <div className="lg:col-span-6 grid sm:grid-cols-2 gap-5 text-sm">
                <div className="rounded-xl bg-white/5 border border-white/15 p-5">
                  <div className="text-accent text-xs uppercase tracking-widest font-semibold">Headquarters · South</div>
                  <p className="mt-3 text-white/90 leading-relaxed">No.139 & 140, VOC Street, Thirukuralar Nagar, Arumparthapuram, Puducherry — 605110</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/15 p-5">
                  <div className="text-accent text-xs uppercase tracking-widest font-semibold">Regional Office · West</div>
                  <p className="mt-3 text-white/90 leading-relaxed">No.37, Dholidhar, Kailash Nagar, Dhrangadhra, Dist: Surendranagar, Gujarat — 363310</p>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/15 p-5 sm:col-span-2">
                  <div className="text-accent text-xs uppercase tracking-widest font-semibold">Digital</div>
                  <p className="mt-3 text-white/90">www.shivbabametal.com · sbabametal@gmail.com</p>
                  <div className="mt-3">
                    <SocialLinks iconSize={20} linkClassName="text-white/90 hover:text-accent transition-colors" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border py-10 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-3">
            <img src={logoAsset.url} alt="" className="h-7 w-7 rounded-full object-cover" />
            <span>© {new Date().getFullYear()} Shiv Baba Metal Constructions. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-6">
            <div>Design · Fabrication · Erection · Project Management Consultancy</div>
          </div>
        </div>
      </footer>
    </div>
  );
}
