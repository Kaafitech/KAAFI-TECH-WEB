import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/252658886667"
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:bottom-7 md:right-7"
      aria-label="Chat with Kaafi Tech on WhatsApp"
    >
      <span className="pointer-events-none hidden translate-x-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-card-foreground opacity-0 shadow-soft transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Chat with us
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-glow transition-transform duration-300 group-hover:scale-105">
        <span className="absolute inset-0 animate-ping-slow rounded-full border border-whatsapp/40" />
        <MessageCircle className="relative h-7 w-7" fill="currentColor" />
        <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-background bg-accent" />
      </span>
    </a>
  );
}
