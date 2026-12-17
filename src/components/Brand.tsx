import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      className={cn("h-10 w-10 text-primary", className)}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M20 30H80L60 70H40L20 30Z"
        stroke="currentColor"
        strokeWidth="5"
        fill="transparent"
      />
      <path d="M50 20V80" stroke="currentColor" strokeWidth="5" />
    </svg>
  );
}

export function Brand({ className }: { className?: string }) {
  return (
    <a
      href="#home"
      className={cn("group inline-flex items-center gap-2.5", className)}
      aria-label="Kaafi Tech home"
    >
      <BrandMark className="h-9 w-9 transition-transform duration-300 group-hover:-rotate-6" />
      <span className="font-display text-xl font-bold tracking-tight text-foreground">
        Kaafi <span className="text-primary">Tech</span>
      </span>
    </a>
  );
}
