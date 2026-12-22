import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { skillCategories, proficiencyLabels, type Proficiency } from "@/data/skills";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const levelBars: Record<Proficiency, number> = { core: 3, advanced: 2, working: 1 };

function ProficiencyIndicator({ level }: { level: Proficiency }) {
  const filled = levelBars[level];
  return (
    <span className="flex items-end gap-0.5" title={proficiencyLabels[level]} aria-hidden>
      {[1, 2, 3].map((bar) => (
        <span
          key={bar}
          className={cn(
            "w-1 rounded-full",
            bar === 1 ? "h-1.5" : bar === 2 ? "h-2.5" : "h-3.5",
            bar <= filled ? "bg-accent" : "bg-border-strong",
          )}
        />
      ))}
    </span>
  );
}

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Technical Skills"
      title={
        <>
          A toolkit built over <span className="text-gradient">{siteConfig.yearsOfExperience} years</span> of shipping
        </>
      }
      description="Grouped by discipline, with an honest signal of depth — from the technologies I use daily to those I work with comfortably."
      className="bg-surface/30"
    >
      <Reveal className="mb-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
        {(Object.keys(proficiencyLabels) as Proficiency[]).map((level) => (
          <span key={level} className="flex items-center gap-2">
            <ProficiencyIndicator level={level} />
            {proficiencyLabels[level]}
          </span>
        ))}
      </Reveal>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map(({ id, title, description, icon: CategoryIcon, skills }, index) => (
          <Reveal
            as="article"
            key={id}
            delay={(index % 3) * 0.08}
            aria-labelledby={`skills-${id}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_20px_50px_-20px_var(--glow)]"
          >
            <div
              className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-[radial-gradient(circle,var(--glow),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              aria-hidden
            />
            <header className="relative mb-5 flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-accent/15 to-accent-2/15 text-accent ring-1 ring-accent/20">
                <CategoryIcon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h3 id={`skills-${id}`} className="font-semibold">
                  {title}
                </h3>
                <p className="mt-1 text-sm leading-snug text-muted">{description}</p>
              </div>
            </header>
            <ul className="relative space-y-1">
              {skills.map(({ name, icon: Icon, level }) => (
                <li
                  key={name}
                  className="flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-surface-2/70"
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0 text-muted transition-colors group-hover:text-accent" aria-hidden />
                    {name}
                  </span>
                  <ProficiencyIndicator level={level} />
                  <span className="sr-only">— {proficiencyLabels[level]}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
