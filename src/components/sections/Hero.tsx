"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Download, MessageSquare, MapPin, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site";
import { buttonClasses } from "@/components/ui/button";
import { SocialLinks } from "@/components/ui/SocialLinks";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

const glyphs = [
  { text: "</>", className: "top-[18%] left-[6%]" },
  { text: "{ }", className: "top-[70%] left-[3%]" },
  { text: "=>", className: "top-[12%] right-[44%]" },
  { text: "async", className: "bottom-[12%] left-[38%]" },
  { text: "C#", className: "top-[30%] right-[4%]" },
  { text: "[ ]", className: "bottom-[20%] right-[8%]" },
];

const stats = [
  { value: siteConfig.yearsOfExperience, label: "Years of experience" },
  { value: "10+", label: "Projects delivered" },
  { value: "Global", label: "Clients across regions" },
  { value: "E2E", label: "Product ownership" },
];

function HeroBackground() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="bg-grid mask-radial absolute inset-0" />
      <div className="animate-drift absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--glow),transparent_65%)] blur-2xl" />
      <div
        className="animate-drift absolute top-1/3 -right-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,var(--glow-2),transparent_65%)] blur-2xl"
        style={{ animationDelay: "-6s" }}
      />
      {glyphs.map((glyph, index) => (
        <span
          key={glyph.text}
          className={`animate-float-slow absolute hidden font-mono text-sm text-accent/25 md:block ${glyph.className}`}
          style={{ animationDelay: `${index * -1.2}s` }}
        >
          {glyph.text}
        </span>
      ))}
    </div>
  );
}

function ProfileVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[400px]">
      <div className="absolute -inset-4 rounded-[2.5rem] bg-linear-to-br from-accent/30 via-transparent to-accent-2/30 blur-2xl" aria-hidden />
      <div className="relative rounded-[2rem] bg-linear-to-br from-accent/60 via-border-strong to-accent-2/60 p-px">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[calc(2rem-1px)] bg-surface">
          {siteConfig.profileImage ? (
            <Image
              src={siteConfig.profileImage}
              alt={`Portrait of ${siteConfig.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 400px, 80vw"
              className="object-cover"
            />
          ) : (
            <div
              role="img"
              aria-label={`Profile photo placeholder for ${siteConfig.name}`}
              className="bg-grid flex h-full w-full flex-col items-center justify-center"
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,var(--glow),transparent_60%)]" />
              <span className="text-gradient relative font-mono text-8xl font-bold tracking-tighter">
                {siteConfig.shortName}
              </span>
              <span className="relative mt-4 font-mono text-xs tracking-[0.3em] text-muted uppercase">
                Full-Stack · .NET
              </span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-surface/90 to-transparent" aria-hidden />
          <div className="absolute inset-x-4 bottom-4 flex items-center gap-2 text-sm text-muted">
            <MapPin className="h-4 w-4 text-accent" aria-hidden />
            {siteConfig.location} · Remote worldwide
          </div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="glass animate-float-slow absolute -left-6 top-10 hidden rounded-2xl border border-border px-4 py-3 shadow-xl sm:block"
      >
        <p className="text-2xl font-semibold">{siteConfig.yearsOfExperience}</p>
        <p className="text-xs text-muted">Years shipping software</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="glass animate-float-slow absolute -right-8 bottom-20 hidden rounded-2xl border border-border p-4 font-mono text-[11px] leading-relaxed shadow-xl sm:block"
        style={{ animationDelay: "-3s" }}
        aria-hidden
      >
        <p>
          <span className="text-accent-2">public class</span> <span className="text-accent">Engineer</span>
        </p>
        <p className="pl-3 text-muted">
          Stack = <span className="text-foreground">[&quot;.NET&quot;, &quot;React&quot;]</span>;
        </p>
        <p className="pl-3 text-muted">
          Focus = <span className="text-foreground">&quot;Clean Code&quot;</span>;
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="glass absolute -top-4 right-6 flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-xs font-medium shadow-lg"
      >
        <Sparkles className="h-3.5 w-3.5 text-accent-2" aria-hidden />
        AI-Driven Developer
      </motion.div>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-heading" className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      <HeroBackground />
      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={item}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-600 dark:text-emerald-300"
          >
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="animate-ping-soft absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            {siteConfig.availability}
          </motion.p>

          <motion.h1
            id="hero-heading"
            variants={item}
            className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Hi, I&apos;m <span className="text-gradient">{siteConfig.name}</span>
          </motion.h1>

          <motion.p variants={item} className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-sm text-foreground/90 sm:text-base">
            {siteConfig.roles.map((role, index) => (
              <span key={role} className="flex items-center gap-3">
                {role}
                {index < siteConfig.roles.length - 1 && <span className="text-accent" aria-hidden>|</span>}
              </span>
            ))}
          </motion.p>

          <motion.p variants={item} className="mt-6 max-w-xl border-l-2 border-accent/60 pl-4 text-lg leading-relaxed text-foreground/90">
            {siteConfig.tagline}
          </motion.p>

          <motion.p variants={item} className="mt-5 max-w-xl leading-relaxed text-muted">
            I design and build enterprise-grade web applications end to end — from C# and ASP.NET Core APIs to
            React and Next.js front ends — for international teams and clients. I care about clean architecture,
            maintainable code, and shipping software that moves the business forward.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
            <a href="#projects" className={buttonClasses("primary")}>
              View My Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <a href={siteConfig.resume.href} download={siteConfig.resume.fileName} className={buttonClasses("secondary")}>
              <Download className="h-4 w-4" aria-hidden />
              Download Resume
            </a>
            <a href="#contact" className={buttonClasses("ghost", "lg")}>
              <MessageSquare className="h-4 w-4" aria-hidden />
              Let&apos;s Talk
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-9 flex items-center gap-4">
            <span className="text-xs font-medium tracking-wider text-muted uppercase">Find me on</span>
            <span className="h-px w-8 bg-border-strong" aria-hidden />
            <SocialLinks />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <ProfileVisual />
        </motion.div>
      </div>

      <div className="mx-auto mt-20 max-w-6xl px-5 sm:px-8">
        <motion.dl
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse bg-background/80 px-4 py-5 text-center backdrop-blur sm:px-6">
              <dt className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</dt>
              <dd className="text-gradient text-2xl font-semibold sm:text-3xl">{stat.value}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
