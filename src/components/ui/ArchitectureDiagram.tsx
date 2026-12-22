import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** Renders an anonymized, high-level architecture flow — safe to show for NDA projects. */
export function ArchitectureDiagram({ nodes, size = "sm" }: { nodes: string[]; size?: "sm" | "lg" }) {
  return (
    <ol
      aria-label={`Architecture overview: ${nodes.join(", then ")}`}
      className={cn("flex flex-wrap items-center justify-center", size === "lg" ? "gap-2 sm:gap-3" : "gap-1.5")}
    >
      {nodes.map((node, index) => (
        <li key={node} className="flex items-center gap-1.5 sm:gap-2">
          <span
            className={cn(
              "glass rounded-lg border font-mono whitespace-nowrap shadow-sm",
              index === 0 ? "border-accent/40 text-accent" : "border-border-strong text-foreground/90",
              size === "lg" ? "px-3 py-2 text-xs sm:text-sm" : "px-2 py-1 text-[10px] sm:text-[11px]",
            )}
          >
            {node}
          </span>
          {index < nodes.length - 1 && (
            <ChevronRight className={cn("text-accent/70", size === "lg" ? "h-4 w-4" : "h-3 w-3")} aria-hidden />
          )}
        </li>
      ))}
    </ol>
  );
}
