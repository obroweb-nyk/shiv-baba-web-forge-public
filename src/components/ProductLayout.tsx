import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/logo.asset.json";

interface ProductLayoutProps {
  title: string;
  tagline: string;
  image: string;
  intro: string;
  bullets: string[];
  sections?: Array<{
    heading: string;
    subheading?: string;
    content: string;
    items?: string[];
    image?: string;
    imagePosition?: 'left' | 'right';
  }>;
}

export default function ProductLayout({
  title,
  tagline,
  image,
  intro,
  bullets,
  sections = [],
}: ProductLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-background/75 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3">
            <img
              src={logoAsset.url}
              alt="Shiv Baba Metal logo"
              className="h-9 w-9 rounded-full object-cover ring-2 ring-accent/40"
            />
            <div className="leading-tight">
              <div className="font-display font-bold text-sm tracking-tight">
                SHIV BABA
              </div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Metal Constructions
              </div>
            </div>
          </Link>
          <Link
            to="/"
            className="text-sm font-medium hover:text-primary transition-colors"
          >
            ← Back to Home
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="relative pt-32 pb-16 px-6 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 to-background" />
        <div className="relative max-w-5xl mx-auto">
          <div className="text-xs uppercase tracking-[0.25em] text-accent font-semibold mb-3">
            Our Products
          </div>
          <h1 className="font-display text-4xl md:text-6xl font-bold tracking-tight">
            {title}
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">{tagline}</p>
        </div>
      </section>

      {/* INTRO CONTENT */}
      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <p className="text-base leading-relaxed text-foreground/90">
              {intro}
            </p>
            <Link
              to="/"
              hash="contact"
              className="mt-8 inline-flex items-center rounded-md px-5 py-2.5 text-sm font-semibold text-primary-foreground bg-primary hover:opacity-90 transition"
            >
              Request a Quote
            </Link>
          </div>
          <ul className="space-y-3">
            {bullets.map((b) => (
              <li
                key={b}
                className="flex gap-3 items-start rounded-lg border border-border bg-card/50 p-4"
              >
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                <span className="text-sm text-foreground/90">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* SECTIONS */}
      {sections.map((section, idx) => (
        <section
          key={idx}
          className={`py-16 px-6 ${idx % 2 === 1 ? 'bg-card/30' : ''}`}
        >
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              {/* Content on left, image on right (or vice versa) */}
              <div
                className={
                  section.imagePosition === 'left'
                    ? 'md:order-2'
                    : section.imagePosition === 'right'
                      ? 'md:order-1'
                      : ''
                }
              >
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-2">
                  {section.heading}
                </h2>
                {section.subheading && (
                  <p className="text-accent font-semibold mb-6">
                    {section.subheading}
                  </p>
                )}
                <p className="text-base leading-relaxed text-foreground/90 mb-6">
                  {section.content}
                </p>

                {section.items && (
                  <ul className="space-y-3">
                    {section.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 items-start text-sm text-foreground/90"
                      >
                        <span className="mt-2 h-1 w-1 rounded-full bg-accent shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Image */}
              {section.image && (
                <div
                  className={
                    section.imagePosition === 'left'
                      ? 'md:order-1'
                      : section.imagePosition === 'right'
                        ? 'md:order-2'
                        : ''
                  }
                >
                  <img
                    src={section.image}
                    alt={section.heading}
                    className="rounded-lg w-full object-cover shadow-lg"
                  />
                </div>
              )}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
