"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BrainCircuit,
  Building2,
  CheckCircle2,
  ExternalLink,
  HeartPulse,
  Lightbulb,
  Lock,
  Plug,
  Target,
  TrendingUp,
  UserRound,
  X,
} from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { ArchitectureDiagram } from "@/components/ui/ArchitectureDiagram";
import { GithubIcon } from "@/components/ui/SocialLinks";
import { buttonClasses } from "@/components/ui/button";
import { projectCategories, projects, type Project, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";

const categoryMeta: Record<ProjectCategory, { label: string; icon: typeof Building2 }> = {
  enterprise: { label: "Enterprise Application", icon: Building2 },
  healthcare: { label: "Healthcare Technology", icon: HeartPulse },
  ai: { label: "AI-Powered Solution", icon: BrainCircuit },
  integration: { label: "API & Integration", icon: Plug },
};

function ProjectVisual({ project, size = "sm" }: { project: Project; size?: "sm" | "lg" }) {
  const { icon: Icon } = categoryMeta[project.category];
  return (
    <div
      className={cn(
        "relative overflow-hidden border-b border-border bg-surface-2/60",
        size === "lg" ? "aspect-[16/7] rounded-t-2xl" : "aspect-[16/9]",
      )}
    >
      {project.image ? (
        <Image
          src={project.image}
          alt={`Anonymized screenshot of ${project.title}`}
          fill
          sizes={size === "lg" ? "(min-width: 768px) 720px, 100vw" : "(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"}
          className="object-cover"
        />
      ) : (
        <>
          <div className="bg-grid absolute inset-0" aria-hidden />
          <div
            className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,var(--glow),transparent_55%),radial-gradient(circle_at_85%_90%,var(--glow-2),transparent_55%)]"
            aria-hidden
          />
          <Icon
            className="absolute -right-4 -bottom-4 h-28 w-28 text-accent/10 transition-transform duration-500 group-hover:scale-110"
            aria-hidden
          />
          <div className="absolute inset-0 flex items-center justify-center p-4">
            <ArchitectureDiagram nodes={project.architecture} size={size} />
          </div>
        </>
      )}
      {project.confidentiality !== "public" && (
        <span className="glass absolute top-3 left-3 inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-[10px] font-medium text-muted">
          <Lock className="h-3 w-3" aria-hidden />
          {project.confidentiality === "anonymized" ? "NDA · Anonymized" : "Private codebase"}
        </span>
      )}
    </div>
  );
}

function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
    if (!project && dialog.open) dialog.close();
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => event.target === dialogRef.current && onClose()}
      aria-labelledby="project-dialog-title"
      className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-2xl border border-border-strong bg-surface p-0 text-foreground shadow-2xl"
    >
      {project && (
        <div>
          <div className="sticky top-0 z-10 flex h-0 justify-end">
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="glass mt-3 mr-3 flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground shadow-lg hover:text-accent"
            >
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <ProjectVisual project={project} size="lg" />

          <div className="space-y-8 p-6 sm:p-8">
            <header>
              <p className="font-mono text-xs tracking-wider text-accent uppercase">
                {categoryMeta[project.category].label}
              </p>
              <h3 id="project-dialog-title" className="mt-2 text-2xl font-semibold tracking-tight">
                {project.title}
              </h3>
              {project.context && <p className="mt-1.5 text-sm text-muted">{project.context}</p>}
              <p className="mt-3 leading-relaxed text-muted">{project.summary}</p>
            </header>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-surface-2/50 p-5">
                <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <Target className="h-4 w-4 text-accent" aria-hidden /> The challenge
                </h4>
                <p className="text-sm leading-relaxed text-muted">{project.problem}</p>
              </div>
              <div className="rounded-xl border border-border bg-surface-2/50 p-5">
                <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
                  <Lightbulb className="h-4 w-4 text-accent-2" aria-hidden /> The solution
                </h4>
                <p className="text-sm leading-relaxed text-muted">{project.solution}</p>
              </div>
            </div>

            <div>
              <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <TrendingUp className="h-4 w-4 text-emerald-500" aria-hidden /> Impact
              </h4>
              <ul className="grid gap-2 sm:grid-cols-3">
                {project.impact.map((item) => (
                  <li key={item} className="rounded-lg border border-emerald-500/20 bg-emerald-500/5 p-3 text-sm leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <h4 className="mb-3 text-sm font-semibold">Key features</h4>
                <ul className="space-y-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-2 text-sm text-muted">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                  <UserRound className="h-4 w-4 text-accent" aria-hidden /> My role: {project.role}
                </h4>
                <ul className="space-y-2">
                  {project.contributions.map((contribution) => (
                    <li key={contribution} className="flex gap-2 text-sm text-muted">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-2" aria-hidden />
                      {contribution}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <h4 className="mb-3 text-sm font-semibold">Technology stack</h4>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li key={tech}>
                    <Tag className="text-xs">{tech}</Tag>
                  </li>
                ))}
              </ul>
            </div>

            <footer className="flex flex-wrap items-center gap-3 border-t border-border pt-6">
              {project.links?.github && (
                <a href={project.links.github} target="_blank" rel="noopener noreferrer" className={buttonClasses("secondary", "md")}>
                  <GithubIcon className="h-4 w-4" aria-hidden /> Source code
                </a>
              )}
              {project.links?.live && (
                <a href={project.links.live} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "md")}>
                  <ExternalLink className="h-4 w-4" aria-hidden /> Live demo
                </a>
              )}
              {project.confidentiality !== "public" && (
                <p className="flex flex-1 items-start gap-2 text-xs leading-relaxed text-muted">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                  {project.confidentiality === "anonymized"
                    ? "This project is under NDA. Client details and source code are confidential — I'm happy to walk through the architecture and my approach in a call."
                    : "The source code is proprietary, so it isn't public — I'm happy to walk through the architecture and my contributions in a call."}
                </p>
              )}
              <a href="#contact" onClick={() => dialogRef.current?.close()} className={buttonClasses("primary", "md")}>
                Discuss a similar project
              </a>
            </footer>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const visible = filter === "all" ? projects : projects.filter((project) => project.category === filter);

  return (
    <Section
      id="projects"
      eyebrow="Featured Projects"
      title={
        <>
          Real problems, <span className="text-gradient">reliable solutions</span>
        </>
      }
      description="Selected work across SaaS, banking, healthcare, government, and AI. Client code is proprietary, so each case study focuses on the problem, the architecture, and the outcome."
      className="bg-surface/30"
    >
      <Reveal className="mb-10 flex justify-center">
        <div role="group" aria-label="Filter projects by category" className="flex max-w-full gap-1 overflow-x-auto rounded-full border border-border bg-surface/70 p-1">
          {projectCategories.map((category) => (
            <button
              key={category.id}
              type="button"
              aria-pressed={filter === category.id}
              aria-controls="projects-grid"
              onClick={() => setFilter(category.id)}
              className={cn(
                "relative shrink-0 rounded-full px-4 py-2 text-sm whitespace-nowrap transition-colors",
                filter === category.id ? "text-on-accent" : "text-muted hover:text-foreground",
              )}
            >
              {filter === category.id && (
                <motion.span
                  layoutId="project-filter"
                  className="absolute inset-0 -z-0 rounded-full bg-linear-to-r from-accent to-accent-2"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span className="relative">{category.label}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <motion.ul id="projects-grid" layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project) => {
            const { label, icon: Icon } = categoryMeta[project.category];
            return (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/80 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 hover:shadow-[0_24px_60px_-24px_var(--glow)]">
                  <ProjectVisual project={project} />
                  <div className="flex flex-1 flex-col p-6">
                    <p className="flex items-center gap-1.5 text-xs font-medium text-accent">
                      <Icon className="h-3.5 w-3.5" aria-hidden />
                      {label}
                    </p>
                    <h3 className="mt-2 text-lg leading-snug font-semibold">{project.title}</h3>
                    {project.context && <p className="mt-1 text-xs text-muted">{project.context}</p>}
                    <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
                    <p className="mt-4 text-xs text-muted">
                      <span className="font-semibold text-foreground">Role:</span> {project.role}
                    </p>
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technology stack">
                      {project.stack.slice(0, 4).map((tech) => (
                        <li key={tech}>
                          <Tag>{tech}</Tag>
                        </li>
                      ))}
                      {project.stack.length > 4 && (
                        <li>
                          <Tag>+{project.stack.length - 4}</Tag>
                        </li>
                      )}
                    </ul>
                    <div className="mt-auto pt-6">
                      <button
                        type="button"
                        onClick={() => setSelected(project)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                        aria-label={`View case study: ${project.title}`}
                      >
                        View case study
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
                      </button>
                    </div>
                  </div>
                </article>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>

      <ProjectDialog project={selected} onClose={() => setSelected(null)} />
    </Section>
  );
}
