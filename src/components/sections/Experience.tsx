"use client";

import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Briefcase, CalendarDays, ChevronDown, FolderKanban, Globe2, MapPin, Trophy } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Tag } from "@/components/ui/Tag";
import { experiences, type Experience as ExperienceItem } from "@/data/experience";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const TECH_PREVIEW_COUNT = 8;

function TimelineCard({ job, index }: { job: ExperienceItem; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = `experience-details-${index}`;
  const techId = `experience-tech-${index}`;
  const previewCount =
    job.technologies.length > TECH_PREVIEW_COUNT + 1 ? TECH_PREVIEW_COUNT : job.technologies.length;
  const hiddenTechCount = job.technologies.length - previewCount;
  const hasResponsibilities = Boolean(job.responsibilities?.length);
  const hasMore = hasResponsibilities || hiddenTechCount > 0;
  const visibleTech = expanded ? job.technologies : job.technologies.slice(0, previewCount);

  return (
    <motion.li
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative grid gap-4 pl-10 md:grid-cols-[180px_1fr] md:gap-10 md:pl-0"
    >
      <div className="md:pt-6 md:text-right">
        <p className="inline-flex items-center gap-1.5 font-mono text-xs text-accent md:text-sm">
          <CalendarDays className="h-3.5 w-3.5 md:hidden" aria-hidden />
          {job.period}
        </p>
      </div>

      <span
        className={cn(
          "absolute top-1 left-0 flex h-7 w-7 items-center justify-center rounded-full border bg-background md:top-6 md:left-[200px] md:-translate-x-1/2",
          index === 0 ? "border-accent text-accent shadow-[0_0_0_6px_var(--glow)]" : "border-border-strong text-muted",
        )}
        aria-hidden
      >
        <Briefcase className="h-3.5 w-3.5" />
      </span>

      <article className="min-w-0 rounded-2xl border border-border bg-surface/70 p-6 transition-colors hover:border-accent/30">
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold">{job.role}</h3>
            <p className="mt-0.5 font-medium text-accent">{job.company}</p>
            {job.client && (
              <p className="mt-0.5 text-sm text-muted">
                Client: <span className="text-foreground/90">{job.client}</span>
              </p>
            )}
          </div>
          {job.international && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-2/30 bg-accent-2/10 px-2.5 py-1 text-xs font-medium text-accent-2">
              <Globe2 className="h-3.5 w-3.5" aria-hidden />
              International
            </span>
          )}
        </header>
        <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
          <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
          {job.location}
        </p>

        <p className="mt-4 leading-relaxed text-muted">{job.summary}</p>

        {job.highlights && job.highlights.length > 0 && (
          <ul className="mt-4 space-y-2">
            {job.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-2.5 text-sm leading-relaxed">
                <Trophy className="mt-0.5 h-4 w-4 shrink-0 text-accent-2" aria-hidden />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        {job.projects && job.projects.length > 0 && (
          <div className="mt-5">
            <h4 className="mb-2.5 text-xs font-semibold tracking-wider text-muted uppercase">Key projects</h4>
            <ul className="grid gap-2 sm:grid-cols-2">
              {job.projects.map((project) => (
                <li key={project.name} className="rounded-xl border border-border bg-surface-2/40 p-3">
                  <p className="flex items-start gap-2 text-sm font-medium">
                    <FolderKanban className="mt-0.5 h-4 w-4 shrink-0 text-accent-2" aria-hidden />
                    {project.name}
                  </p>
                  <p className="mt-1 pl-6 text-xs leading-relaxed text-muted">{project.description}</p>
                </li>
              ))}
            </ul>
          </div>
        )}

        <AnimatePresence initial={false}>
          {expanded && hasResponsibilities && (
            <motion.div
              id={detailsId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="overflow-hidden"
            >
              <h4 className="mt-5 mb-2 text-xs font-semibold tracking-wider text-muted uppercase">
                Responsibilities
              </h4>
              <ul className="space-y-1.5">
                {job.responsibilities?.map((item) => (
                  <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <ul id={techId} className="flex flex-wrap gap-1.5" aria-label="Technologies used">
            {visibleTech.map((tech) => (
              <li key={tech}>
                <Tag>{tech}</Tag>
              </li>
            ))}
            {!expanded && hiddenTechCount > 0 && (
              <li>
                <Tag>+{hiddenTechCount} more</Tag>
              </li>
            )}
          </ul>
          {hasMore && (
            <button
              type="button"
              onClick={() => setExpanded((value) => !value)}
              aria-expanded={expanded}
              aria-controls={hasResponsibilities ? `${detailsId} ${techId}` : techId}
              className="inline-flex items-center gap-1 text-sm font-medium text-accent hover:underline"
            >
              {expanded ? "Show less" : "Show more"}
              <ChevronDown className={cn("h-4 w-4 transition-transform", expanded && "rotate-180")} aria-hidden />
            </button>
          )}
        </div>
      </article>
    </motion.li>
  );
}

export function Experience({ children }: { children?: ReactNode }) {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <Section
      id="experience"
      eyebrow="Professional Experience"
      title={
        <>
          From banking systems to <span className="text-gradient">global SaaS platforms</span>
        </>
      }
      description={`${siteConfig.yearsOfExperience} years across banking, government, healthcare, and SaaS — delivering backend services, API integrations, and full-stack features for teams and clients in the Philippines, Spain, the UK, and the US.`}
    >
      <div className="relative mx-auto max-w-4xl">
        <div
          className="absolute top-2 bottom-2 left-[13px] w-px bg-border-strong md:left-[200px]"
          aria-hidden
        >
          <motion.div
            style={{ scaleY: progress }}
            className="h-full w-full origin-top bg-linear-to-b from-accent via-accent-2 to-accent/0"
          />
        </div>
        <ol ref={listRef} className="relative space-y-10">
          {experiences.map((job, index) => (
            <TimelineCard key={job.company} job={job} index={index} />
          ))}
        </ol>
      </div>
      {children}
    </Section>
  );
}
