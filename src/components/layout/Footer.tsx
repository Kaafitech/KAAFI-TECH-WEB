import { ArrowUp, Facebook, Mail, MapPin, Phone } from "lucide-react";
import { Brand } from "@/components/Brand";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Our process", href: "#process" },
  { label: "Partners", href: "#partners" },
];

const services = ["Web Development", "ERP Solutions", "App Development", "Database Management", "Network Designs", "Automations"];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-card">
      <div className="page-container pb-8 pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.3fr_0.7fr_0.9fr_1.1fr]">
          <div>
            <Brand />
            <p className="mt-5 max-w-xs leading-7 text-muted-foreground">
              The best IT company in Somaliland, offering a wide range of technology solutions for growing organizations.
            </p>
            <a
              href="https://www.facebook.com/kaafitechcenter"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              aria-label="Kaafi Tech on Facebook"
            >
              <Facebook className="h-4 w-4" />
            </a>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em]">Navigation</h2>
            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em]">Expertise</h2>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a href="#services" className="text-sm text-muted-foreground transition-colors hover:text-primary">{service}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em]">Find us</h2>
            <div className="mt-5 space-y-5 text-sm text-muted-foreground">
              <a href="https://maps.google.com/?q=Omar+Hashi+Building+Hargeisa+Somaliland" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 transition-colors hover:text-primary">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="leading-6">Omar Hashi Building<br />Hargeisa, Somaliland</span>
              </a>
              <a href="mailto:info@kaafitech.com" className="flex items-center gap-3 transition-colors hover:text-primary">
                <Mail className="h-4 w-4 shrink-0 text-primary" /> info@kaafitech.com
              </a>
              <a href="tel:+252658886667" className="flex items-center gap-3 transition-colors hover:text-primary">
                <Phone className="h-4 w-4 shrink-0 text-primary" /> +252 65 888 6667
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-border pt-7 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {currentYear} Kaafi Tech. All rights reserved.</p>
          <a href="#home" className="inline-flex items-center gap-2 font-semibold text-foreground transition-colors hover:text-primary">
            Back to top <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border"><ArrowUp className="h-4 w-4" /></span>
          </a>
        </div>
      </div>
    </footer>
  );
}
