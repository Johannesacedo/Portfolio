import { Building2, Globe2, Layers3, Sparkles, Quote } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { siteConfig } from "@/data/site";

const highlights = [
  {
    icon: Building2,
    title: "Enterprise-grade delivery",
    text: "Banking, healthcare, SaaS, and government systems where reliability, security, and auditability matter.",
  },
  {
    icon: Layers3,
    title: "True full-stack ownership",
    text: "C#, ASP.NET, and REST APIs on the backend; React, Next.js, TypeScript, Angular, and Blazor on the front end.",
  },
  {
    icon: Globe2,
    title: "International collaboration",
    text: "Remote work with a software company in Spain, a US staffing partner, and a leading UK healthcare client — across time zones.",
  },
  {
    icon: Sparkles,
    title: "AI-first engineering",
    text: "Shipping faster with GitHub Copilot, Claude Code, and Cursor — and building with OpenAI and Microsoft Agent Framework.",
  },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About Me"
      title={
        <>
          An engineer who owns products <span className="text-gradient">end to end</span>
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
          <p>
            I&apos;m a <strong className="font-semibold text-foreground">Senior Full-Stack .NET Developer</strong> based
            in the {siteConfig.location} with{" "}
            <strong className="font-semibold text-foreground">
              {siteConfig.yearsOfExperience} years of professional experience
            </strong>{" "}
            building scalable, secure software across banking, SaaS, healthcare, and government.
          </p>
          <p>
            My core strength is the Microsoft stack — <span className="text-foreground">C#, .NET, ASP.NET Core</span>,
            and <span className="text-foreground">RESTful APIs</span> — paired with modern front-end development in{" "}
            <span className="text-foreground">React, Next.js, TypeScript, and Blazor</span>. I design databases, tune
            queries, and build the integrations, microservices, and third-party connections that tie systems together.
          </p>
          <p>
            Since 2023 I&apos;ve worked remotely with international teams — for a software company in Spain on the
            UK&apos;s leading outpatient mental health platform, and through a US staffing partner on the CLUB MS
            membership platform — communicating clearly, working asynchronously, and owning work from requirements to
            production. Before that, I built banking systems, government platforms, and medical imaging tools, and
            taught programming to college students.
          </p>
          <p>
            I&apos;m constantly learning, and I treat AI as a force multiplier: I use AI-assisted development daily and
            bring LLM-powered features into real applications.
          </p>

          <figure className="relative mt-8 overflow-hidden rounded-2xl border border-border bg-surface/60 p-6">
            <div className="absolute inset-y-0 left-0 w-1 bg-linear-to-b from-accent to-accent-2" aria-hidden />
            <Quote className="mb-3 h-6 w-6 text-accent" aria-hidden />
            <blockquote className="text-base text-foreground sm:text-lg">
              Good software is clean, maintainable, and scalable — but above all, it delivers real business value. I
              write code for the next developer, design systems for the next order of magnitude, and measure success by
              the outcomes it creates.
            </blockquote>
            <figcaption className="mt-3 font-mono text-xs tracking-wider text-muted uppercase">
              My engineering philosophy
            </figcaption>
          </figure>
        </Reveal>

        <ul className="grid gap-4 self-start sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {highlights.map(({ icon: Icon, title, text }, index) => (
            <Reveal
              as="li"
              key={title}
              delay={index * 0.08}
              className="group h-full rounded-2xl border border-border bg-surface/60 p-6 transition-colors hover:border-accent/40"
            >
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent ring-1 ring-accent/20 transition-transform group-hover:-translate-y-0.5">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  );
}
