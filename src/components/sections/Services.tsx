import { Check } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/data/services";

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title={
        <>
          How I can help your <span className="text-gradient">team or product</span>
        </>
      }
      description="Available for full-time roles, contracts, and project-based engagements — remote, worldwide."
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ title, description, icon: Icon, highlights }, index) => (
          <Reveal
            as="li"
            key={title}
            delay={(index % 4) * 0.06}
            className="group relative flex flex-col rounded-2xl border border-border bg-surface/60 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:bg-surface"
          >
            <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-accent to-accent-2 text-on-accent shadow-[0_10px_30px_-10px_var(--glow)] transition-transform duration-300 group-hover:scale-105">
              <Icon className="h-5 w-5" aria-hidden />
            </span>
            <h3 className="leading-snug font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
            <ul className="mt-auto space-y-1.5 pt-5">
              {highlights.map((highlight) => (
                <li key={highlight} className="flex items-center gap-2 text-xs text-foreground/80">
                  <Check className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden />
                  {highlight}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
