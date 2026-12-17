import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { SectionHeading } from "./SectionHeading";

const contactItems = [
  {
    icon: MapPin,
    label: "Visit our office",
    value: "Omar Hashi Building, Hargeisa, Somaliland",
    href: "https://maps.google.com/?q=Omar+Hashi+Building+Hargeisa+Somaliland",
  },
  {
    icon: Mail,
    label: "Email us",
    value: "info@kaafitech.com",
    href: "mailto:info@kaafitech.com",
  },
  {
    icon: Phone,
    label: "Call us",
    value: "+252 65 888 6667",
    href: "tel:+252658886667",
  },
];

export function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", service: "", message: "" });

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      "Hello Kaafi Tech, I would like to discuss a project.",
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      formData.service && `Service: ${formData.service}`,
      `Project details: ${formData.message}`,
    ].filter(Boolean).join("\n");

    const whatsappWindow = window.open(
      `https://wa.me/252658886667?text=${encodeURIComponent(message)}`,
      "_blank",
    );
    if (whatsappWindow) whatsappWindow.opener = null;

    toast({
      title: "Your message is ready",
      description: "WhatsApp has opened with your project details. Tap send to contact Kaafi Tech.",
    });
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-background">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="page-container relative">
        <SectionHeading
          eyebrow="Start a conversation"
          title={<>Have an idea? <span className="text-primary">Let's build it.</span></>}
          description="Tell us what you want to achieve. Our team in Hargeisa is ready to help with your next technology project."
        />

        <div className="grid overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft lg:grid-cols-[0.85fr_1.15fr]">
          <div className="reveal flex flex-col justify-between bg-primary p-7 text-primary-foreground sm:p-10 lg:p-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.24em] opacity-75">Contact Kaafi Tech</p>
              <h3 className="mt-4 font-display text-3xl font-bold leading-tight">Technology starts with a conversation.</h3>
              <p className="mt-4 leading-7 opacity-80">
                Reach out directly or send your project brief through WhatsApp. We will take it from there.
              </p>
              <div className="mt-10 space-y-7">
                {contactItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="group flex items-start gap-4 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-foreground"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-foreground/10">
                      <item.icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm opacity-70">{item.label}</span>
                      <span className="mt-1 block font-semibold leading-6">{item.value}</span>
                    </span>
                    <ArrowUpRight className="ml-auto h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
                  </a>
                ))}
              </div>
            </div>
            <div className="mt-12 flex items-center gap-3 border-t border-primary-foreground/20 pt-6 text-sm">
              <MessageCircle className="h-5 w-5" />
              <span>Fast, direct project enquiries on WhatsApp</span>
            </div>
          </div>

          <div className="reveal p-7 sm:p-10 lg:p-12">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-semibold">Your name</label>
                  <Input
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    required
                    className="h-12 rounded-xl bg-background"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-semibold">Email address</label>
                  <Input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                    placeholder="you@company.com"
                    autoComplete="email"
                    required
                    className="h-12 rounded-xl bg-background"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-service" className="mb-2 block text-sm font-semibold">What do you need?</label>
                <select
                  id="contact-service"
                  name="service"
                  value={formData.service}
                  onChange={(event) => setFormData({ ...formData, service: event.target.value })}
                  className="flex h-12 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <option value="">Select a service</option>
                  <option>Web Development</option>
                  <option>ERP Solutions</option>
                  <option>Database Management</option>
                  <option>Software Support</option>
                  <option>App Development</option>
                  <option>Network Design</option>
                  <option>Data Analysis</option>
                  <option>Automation</option>
                </select>
              </div>
              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold">Project details</label>
                <Textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                  placeholder="Tell us about your goals, timeline, and the solution you need..."
                  rows={5}
                  required
                  className="resize-none rounded-xl bg-background"
                />
              </div>
              <Button type="submit" size="lg" className="h-12 w-full rounded-xl font-semibold">
                Continue on WhatsApp <Send className="ml-2 h-4 w-4" />
              </Button>
              <p className="text-center text-xs leading-5 text-muted-foreground">
                Your details open in WhatsApp as a prepared message. Nothing is sent until you tap send.
              </p>
            </form>
          </div>
        </div>

        <div className="reveal mt-8 h-80 overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3901.985666701198!2d44.0558983148128!3d9.55946999313262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1628bface2345555%3A0x1c2100455a8286a0!2sHargeisa!5e0!3m2!1sen!2sso!4v1672526845000"
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Kaafi Tech location in Hargeisa"
          />
        </div>
      </div>
    </section>
  );
}
