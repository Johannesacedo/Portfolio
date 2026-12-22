import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { approachSteps } from "@/data/services";

export function Approach() {
  return (
    <Section
      id="approach"
      eyebrow="Development Approach"
      title={
        <>
          A proven process from <span className="text-gradient">idea to production</span>
        </>
      }
      description="Predictable delivery comes from a disciplined process. Here's how I take work from requirements to a reliable, continuously improving product."
      className="bg-surface/30"
    >
      <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {approachSteps.map(({ title, description, icon: Icon }, index) => (
          <Reveal
            as="li"
            key={title}
            delay={(index % 3) * 0.08}
            className="group relative overflow-hidden rounded-2xl border border-border bg-surface/70 p-6 transition-colors hover:border-accent/40"
          >
            <span
              className="pointer-events-none absolute -top-3 right-3 font-mono text-7xl font-bold text-foreground/[0.04] transition-colors group-hover:text-accent/10"
              aria-hidden
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="mb-4 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <span className="font-mono text-xs text-muted">Step {index + 1}</span>
            </div>
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>
            <span
              className="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-accent to-accent-2 transition-all duration-500 group-hover:w-full"
              aria-hidden
            />
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
