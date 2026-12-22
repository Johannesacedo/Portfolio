import { GraduationCap, MapPin, Presentation } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { education, teaching } from "@/data/resume";

export function EducationTeaching() {
  return (
    <div className="mx-auto mt-20 max-w-5xl">
      <Reveal className="mx-auto mb-8 max-w-2xl text-center">
        <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">Education &amp; teaching</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
          An IT degree and years of teaching programming — experience that sharpened how I explain technical concepts
          and mentor others.
        </p>
      </Reveal>

      <ul className="grid gap-4 md:grid-cols-3">
        <Reveal as="li" className="rounded-2xl border border-border bg-surface/70 p-6">
          <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20">
            <GraduationCap className="h-5 w-5" aria-hidden />
          </span>
          <p className="font-mono text-xs text-accent">Graduated {education.graduated}</p>
          <h4 className="mt-2 font-semibold">{education.degree}</h4>
          <p className="text-sm text-muted">{education.major}</p>
          <p className="mt-3 text-sm font-medium text-accent">{education.school}</p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
            {education.location}
          </p>
        </Reveal>

        {teaching.map((role, index) => (
          <Reveal
            as="li"
            key={`${role.institution}-${role.role}`}
            delay={(index + 1) * 0.08}
            className="rounded-2xl border border-border bg-surface/70 p-6"
          >
            <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-accent-2/10 text-accent-2 ring-1 ring-accent-2/20">
              <Presentation className="h-5 w-5" aria-hidden />
            </span>
            <p className="font-mono text-xs text-accent">{role.period}</p>
            <h4 className="mt-2 font-semibold">{role.role}</h4>
            <p className="mt-0.5 text-sm font-medium text-accent">{role.institution}</p>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-muted">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
              {role.location}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{role.description}</p>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
