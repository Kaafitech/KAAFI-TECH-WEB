import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div className={cn("reveal mb-12 max-w-3xl md:mb-16", align === "center" && "mx-auto text-center")}>
      <div
        className={cn(
          "mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-primary",
          align === "center" && "justify-center",
        )}
      >
        <span className="h-px w-7 bg-primary" />
        {eyebrow}
        {align === "center" && <span className="h-px w-7 bg-primary" />}
      </div>
      <h2 className="text-balance font-display text-3xl font-bold leading-tight tracking-[-0.035em] text-foreground sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base leading-7 text-muted-foreground md:text-lg">{description}</p>
      )}
    </div>
  );
}
