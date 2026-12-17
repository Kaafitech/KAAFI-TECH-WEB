import { useLayoutEffect, useRef } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Boxes,
  CheckCircle2,
  ClipboardList,
  Code2,
  Database,
  FileText,
  Headphones,
  Lightbulb,
  Network,
  PenTool,
  RefreshCw,
  Rocket,
  Smartphone,
  TestTube2,
  Wrench,
  Zap,
} from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/SectionHeading";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ContactSection } from "@/components/ContactSection";

const SITE = "https://www.kaafitech.com";

const services: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: Code2, title: "Web Development", description: "Creating modern, responsive websites tailored to your business needs." },
  { icon: Boxes, title: "ERP Solutions", description: "Implementing robust ERP systems to streamline your business processes." },
  { icon: Database, title: "Database Management", description: "Efficient and secure management of your critical data assets." },
  { icon: Wrench, title: "Software Support", description: "Reliable support and maintenance for your software applications." },
  { icon: Headphones, title: "Client Support", description: "Dedicated support to ensure your clients are always satisfied." },
  { icon: Smartphone, title: "App Development", description: "Building intuitive and powerful mobile applications for iOS and Android." },
  { icon: Network, title: "Network Designs", description: "Designing and implementing secure and scalable network infrastructures." },
  { icon: BarChart3, title: "Data Analysis", description: "Turning your data into actionable insights to drive business growth." },
  { icon: Zap, title: "Automations", description: "Automating repetitive tasks to improve efficiency and reduce costs." },
];

const projects = [
  { image: "/images/projects/att.jpg", title: "Attendance Systems", tags: ["Biometrics", "React", "Node.js"], number: "01" },
  { image: "/images/projects/hrm.avif", title: "HRM Software", tags: ["SaaS", "Vue.js", "Analytics"], number: "02" },
  { image: "/images/projects/school.jpg", title: "School Management", tags: ["Education", "PHP", "MySQL"], number: "03" },
  { image: "/images/projects/payroll.jpg", title: "Payroll Management", tags: ["Finance", "Automation", "Security"], number: "04" },
  { image: "/images/projects/hotel.jpg", title: "Hotel Management", tags: ["Hospitality", "Booking", "Java"], number: "05" },
  { image: "/images/projects/restaurant.jpg", title: "Restaurant Management", tags: ["POS", "Inventory", "Angular"], number: "06" },
];

const stats = [
  { value: 950, suffix: "+", label: "Completed Projects" },
  { value: 1150, suffix: "+", label: "Happy Clients" },
  { value: 550, suffix: "+", label: "Multi Service" },
  { value: 15, suffix: "", label: "Years of Experience" },
];

const processSteps: { icon: LucideIcon; title: string; description: string }[] = [
  { icon: ClipboardList, title: "Planning", description: "Understanding your goals and requirements." },
  { icon: PenTool, title: "Designing", description: "Creating intuitive and beautiful user interfaces." },
  { icon: Code2, title: "Development", description: "Building robust and scalable solutions." },
  { icon: TestTube2, title: "Testing", description: "Ensuring quality and performance across devices." },
  { icon: Rocket, title: "Launching", description: "Deploying the project for the world to see." },
  { icon: RefreshCw, title: "Improvement", description: "Continuously improving based on feedback." },
];

const partners = [
  { name: "Somaliland", logo: "/images/partners/sllogo.png" },
  { name: "Telesom", logo: "/images/partners/telesom.png" },
  { name: "SONSAF", logo: "/images/partners/sonsaf.png" },
  { name: "Dahabshiil", logo: "/images/partners/dahabshiil.jpg" },
];

export default function Home() {
  const pageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const context = gsap.context(() => {
      const counters = gsap.utils.toArray<HTMLElement>(".stat-number");

      if (reducedMotion) {
        counters.forEach((counter) => {
          counter.textContent = `${Number(counter.dataset.target).toLocaleString()}${counter.dataset.suffix ?? ""}`;
        });
        return;
      }

      gsap.timeline({ delay: 1.15, defaults: { ease: "power3.out" } })
        .from(".hero-reveal", { y: 34, opacity: 0, duration: 0.75, stagger: 0.1 })
        .from(".hero-visual", { scale: 0.92, opacity: 0, duration: 0.9 }, "-=0.55");

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.from(element, {
          y: 36,
          opacity: 0,
          duration: 0.75,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });

      counters.forEach((counter) => {
        const target = Number(counter.dataset.target);
        const suffix = counter.dataset.suffix ?? "";
        ScrollTrigger.create({
          trigger: counter,
          start: "top 92%",
          once: true,
          onEnter: () => {
            const value = { current: 0 };
            gsap.to(value, {
              current: target,
              duration: 1.8,
              ease: "power2.out",
              onUpdate: () => {
                counter.textContent = `${Math.round(value.current).toLocaleString()}${suffix}`;
              },
            });
          },
        });
      });
    }, pageRef);

    return () => context.revert();
  }, []);

  return (
    <div ref={pageRef}>
      <section id="home" className="tech-grid relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden py-20 lg:py-24">
        <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-accent/10 blur-3xl" />
        <div className="page-container relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div className="max-w-3xl">
            <div className="hero-reveal mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-primary">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Somaliland's technology partner
            </div>
            <h1 className="hero-reveal text-balance font-display text-5xl font-bold leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
              Developers &<br />
              <span className="text-primary">IT Solutions</span><br />
              built for growth.
            </h1>
            <p className="hero-reveal mt-7 max-w-xl text-lg leading-8 text-muted-foreground">
              Kaafi Technology Services is the best IT company in Somaliland, offering a wide range of solutions that move your business forward.
            </p>
            <div className="hero-reveal mt-9 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="h-12 rounded-full px-7 font-semibold shadow-glow">
                <a href="#contact">Start your project <ArrowRight className="ml-2 h-4 w-4" /></a>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-7 font-semibold">
                <a href="#services">Explore our services <ArrowDown className="ml-2 h-4 w-4" /></a>
              </Button>
            </div>
            <div className="hero-reveal mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              {["15 years of experience", "1,150+ happy clients", "Hargeisa based"].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-accent" /> {item}
                </span>
              ))}
            </div>
          </div>

          <div className="hero-visual relative mx-auto w-full max-w-[34rem] lg:mx-0">
            <div className="absolute -inset-8 rounded-full border border-primary/10" />
            <div className="absolute -inset-20 hidden rounded-full border border-dashed border-primary/10 sm:block" />
            <div className="relative ml-auto aspect-[4/4.4] w-[88%] overflow-hidden rounded-[2rem] border border-primary/20 bg-card shadow-soft">
              <img
                src={`${SITE}/images/hero.avif`}
                alt="Kaafi Tech team delivering digital solutions and software development"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-on-image">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] opacity-80">Built in Hargeisa</p>
                  <p className="mt-1 font-display text-2xl font-bold">Made for what's next.</p>
                </div>
                <Zap className="h-7 w-7 text-primary" />
              </div>
            </div>
            <div className="hero-float absolute -left-1 top-[16%] rounded-2xl border border-border bg-card/90 p-4 shadow-soft backdrop-blur-md sm:-left-6">
              <Code2 className="mb-3 h-6 w-6 text-primary" />
              <p className="text-xs text-muted-foreground">Clean code</p>
              <p className="mt-0.5 font-display font-bold">Modern systems</p>
            </div>
            <div className="hero-float-delayed absolute -right-1 bottom-[13%] rounded-2xl border border-border bg-card/90 p-4 shadow-soft backdrop-blur-md sm:-right-6">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                  <Lightbulb className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs text-muted-foreground">Ideas into</p>
                  <p className="font-display font-bold">Real impact</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="showcase" className="section-padding bg-card">
        <div className="page-container">
          <SectionHeading
            eyebrow="Featured software"
            title={<>See Kaafi Tech <span className="text-primary">in action.</span></>}
            description="Watch our featured software showcase and discover how thoughtful technology can simplify everyday work."
          />
          <div className="reveal relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border border-border bg-background p-2 shadow-soft sm:p-3">
            <div className="relative aspect-video overflow-hidden rounded-[1.5rem] bg-secondary">
              <iframe
                src="https://www.facebook.com/plugins/video.php?height=314&href=https%3A%2F%2Fwww.facebook.com%2Fkaafitechcenter%2Fvideos%2F230906168516522%2F&show_text=false&width=560&t=0"
                className="absolute inset-0 h-full w-full border-0"
                scrolling="no"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                title="Kaafi Tech featured software video on Facebook"
              />
            </div>
          </div>
          <div className="reveal mt-6 text-center">
            <a
              href="https://www.facebook.com/kaafitechcenter"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Follow Kaafi Tech on Facebook <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section id="services" className="section-padding bg-background">
        <div className="page-container">
          <SectionHeading
            eyebrow="What we do"
            title={<>One partner. <span className="text-primary">Every digital solution.</span></>}
            description="From your first website to business-wide automation, we offer a wide range of IT solutions to power your business."
          />
          <div className="grid gap-px overflow-hidden rounded-[2rem] border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <article key={service.title} className="reveal group relative bg-card p-7 transition-colors duration-300 hover:bg-secondary/70 md:p-8">
                <div className="mb-8 flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <service.icon className="h-6 w-6" />
                  </span>
                  <span className="font-display text-sm font-bold text-muted-foreground/60">/{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="font-display text-xl font-bold tracking-tight">{service.title}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{service.description}</p>
                <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Discuss this service <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="section-padding bg-secondary/45">
        <div className="page-container">
          <SectionHeading
            eyebrow="Delivered solutions"
            title={<>Software that solves <span className="text-primary">real problems.</span></>}
            description="A glimpse into some of the attendance, management, finance, and hospitality solutions we have successfully delivered."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.title} className="reveal group overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={`${SITE}${project.image}`}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-background/85 px-3 py-1 font-display text-xs font-bold text-foreground backdrop-blur-md">
                    {project.number}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-2xl font-bold tracking-tight">{project.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PortfolioSection />

      <section id="results" className="relative overflow-hidden bg-primary py-16 text-primary-foreground md:py-20">
        <div className="pointer-events-none absolute inset-0 tech-grid-light opacity-30" />
        <div className="page-container relative">
          <div className="reveal mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] opacity-70">Our track record</p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight md:text-4xl">Results that speak for themselves.</h2>
            </div>
            <p className="max-w-md leading-7 opacity-75">Experience, consistency, and trusted relationships behind every solution.</p>
          </div>
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-primary-foreground/20 bg-primary-foreground/20 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="reveal bg-primary p-6 text-center md:p-9">
                <p className="stat-number font-display text-4xl font-bold tracking-tight md:text-5xl" data-target={stat.value} data-suffix={stat.suffix}>
                  0{stat.suffix}
                </p>
                <p className="mt-2 text-sm font-medium opacity-75">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="section-padding bg-background">
        <div className="page-container">
          <SectionHeading
            eyebrow="How we work"
            title={<>A clear path from <span className="text-primary">idea to impact.</span></>}
            description="A systematic, collaborative approach to deliver excellence from start to finish—and keep improving after launch."
          />
          <div className="relative mx-auto max-w-5xl">
            <div className="absolute bottom-6 left-[1.45rem] top-6 w-px bg-border md:left-1/2" />
            <div className="space-y-8 md:space-y-4">
              {processSteps.map((step, index) => (
                <div key={step.title} className={`relative flex md:w-1/2 ${index % 2 === 0 ? "md:pr-16" : "md:ml-auto md:pl-16"}`}>
                  <span className="absolute left-[0.45rem] top-7 z-10 flex h-8 w-8 items-center justify-center rounded-full border-4 border-background bg-primary font-display text-xs font-bold text-primary-foreground md:hidden">
                    {index + 1}
                  </span>
                  <div className="ml-16 w-full rounded-2xl border border-border bg-card p-6 shadow-soft md:ml-0">
                    <div className={`flex items-center gap-4 ${index % 2 === 0 ? "md:flex-row-reverse md:text-right" : ""}`}>
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <step.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Step {index + 1}</p>
                        <h3 className="mt-1 font-display text-xl font-bold">{step.title}</h3>
                      </div>
                    </div>
                    <p className={`mt-4 leading-7 text-muted-foreground ${index % 2 === 0 ? "md:text-right" : ""}`}>{step.description}</p>
                  </div>
                  <span className={`absolute top-8 hidden h-8 w-8 items-center justify-center rounded-full bg-primary font-display text-xs font-bold text-primary-foreground ring-4 ring-background md:flex ${index % 2 === 0 ? "-right-4" : "-left-4"}`}>
                    {index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="partners" className="section-padding bg-card">
        <div className="page-container">
          <SectionHeading
            eyebrow="Trusted collaborations"
            title={<>Our partners, <span className="text-primary">our shared success.</span></>}
            description="We are proud to collaborate with leading companies and organizations across Somaliland and beyond."
          />
          <div className="reveal grid grid-cols-2 gap-4 lg:grid-cols-4">
            {partners.map((partner) => (
              <div key={partner.name} className="flex min-h-36 flex-col items-center justify-center rounded-2xl border border-border bg-background p-6 transition-colors hover:border-primary/40">
                <img src={`${SITE}${partner.logo}`} alt={`${partner.name} logo`} className="h-14 max-w-full object-contain" loading="lazy" />
                <p className="mt-4 text-sm font-semibold">{partner.name}</p>
              </div>
            ))}
          </div>

          <div className="reveal mt-12 grid overflow-hidden rounded-[2rem] border border-primary/20 bg-primary/5 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="p-8 md:p-10">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                <FileText className="h-6 w-6" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold md:text-3xl">Partner recommendation letters</h3>
              <p className="mt-4 leading-7 text-muted-foreground">
                Recommendation letters from our partner network are available upon request. Contact us to receive the relevant document.
              </p>
            </div>
            <div className="grid gap-px bg-border sm:grid-cols-2">
              {partners.map((partner) => (
                <a
                  key={partner.name}
                  href={`mailto:info@kaafitech.com?subject=${encodeURIComponent(`Request: ${partner.name} recommendation letter`)}`}
                  className="group flex items-center justify-between gap-4 bg-background p-6 transition-colors hover:bg-secondary"
                >
                  <span>
                    <span className="block text-xs text-muted-foreground">Recommendation letter</span>
                    <span className="mt-1 block font-display font-bold">{partner.name}</span>
                  </span>
                  <span className="flex items-center gap-1 text-sm font-semibold text-primary">
                    Request <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
