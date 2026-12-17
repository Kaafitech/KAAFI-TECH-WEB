import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { SectionHeading } from "./SectionHeading";

const SITE = "https://www.kaafitech.com";

const portfolioItems = [
  { category: "Software", image: "/images/portfolio/hrm.jpg", title: "HRM Software", tags: ["SaaS", "Vue.js"] },
  { category: "Software", image: "/images/portfolio/school.jpg", title: "School Management", tags: ["Education", "PHP"] },
  { category: "Accounting", image: "/images/portfolio/odoo.jpg", title: "Odoo Integration", tags: ["ERP", "Python"] },
  { category: "Management", image: "/images/portfolio/hotel.jpg", title: "Hotel Management", tags: ["Booking", "Java"] },
  { category: "Accounting", image: "/images/portfolio/accounting.avif", title: "QuickBooks Setup", tags: ["Finance", "SMB"] },
  { category: "Management", image: "/images/portfolio/Restaurant.avif", title: "Restaurant POS", tags: ["POS", "Inventory"] },
  { category: "Web", image: "/images/portfolio/data.avif", title: "E-commerce Platform", tags: ["React", "Shopify"] },
  { category: "Web", image: "/images/portfolio/web.avif", title: "Corporate Website", tags: ["CMS", "Next.js"] },
  { category: "Software", image: "/images/portfolio/crm.avif", title: "CRM System", tags: ["Sales", "Automation"] },
];

const categories = ["All", "Web", "Software", "Management", "Accounting"];

export function PortfolioSection() {
  const [category, setCategory] = useState("All");
  const gridRef = useRef<HTMLDivElement>(null);
  const filteredItems = category === "All"
    ? portfolioItems
    : portfolioItems.filter((item) => item.category === category);

  useEffect(() => {
    if (!gridRef.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(
      gridRef.current.children,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, ease: "power2.out" },
    );
  }, [category]);

  return (
    <section id="portfolio" className="section-padding bg-card">
      <div className="page-container">
        <SectionHeading
          eyebrow="Selected work"
          title={<>A portfolio built around <span className="text-primary">real needs.</span></>}
          description="Explore Kaafi Tech's collection of successfully completed web, software, management, and accounting projects."
        />

        <div className="reveal mb-10 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter portfolio by category">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                category === item
                  ? "border-primary bg-primary text-primary-foreground shadow-glow"
                  : "border-border bg-background text-muted-foreground hover:border-primary/50 hover:text-primary"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <p className="sr-only" aria-live="polite">
          Showing {filteredItems.length} {category.toLowerCase()} projects
        </p>

        <div ref={gridRef} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.title}
              className="portfolio-card group relative min-h-[19rem] overflow-hidden rounded-3xl border border-border bg-secondary shadow-soft"
            >
              <img
                src={`${SITE}${item.image}`}
                alt={item.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 image-overlay" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-on-image">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full border border-on-image/25 bg-on-image/10 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                    {item.category}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground opacity-0 transition-all duration-300 group-hover:opacity-100">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold">{item.title}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span key={tag} className="text-xs font-medium text-on-image/75">{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
