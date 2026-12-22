import { Clock, Mail, MapPin, Wifi } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialLinks";
import { siteConfig } from "@/data/site";
import { ContactForm } from "./ContactForm";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: siteConfig.socials.linkedin.replace(/^https?:\/\/(www\.)?/, ""),
    href: siteConfig.socials.linkedin,
    external: true,
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: siteConfig.socials.github.replace(/^https?:\/\/(www\.)?/, ""),
    href: siteConfig.socials.github,
    external: true,
  },
  { icon: MapPin, label: "Location", value: siteConfig.location },
  { icon: Clock, label: "Time zone", value: `${siteConfig.timezone} · flexible overlap with EU, US & AU` },
];

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        <>
          Have a project in mind? <span className="text-gradient">Let&apos;s build something great together.</span>
        </>
      }
      description="Whether you're hiring for a senior role or need help shipping a product, I'd love to hear from you. I usually reply within 1–2 business days."
    >
      <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div
          className="pointer-events-none absolute inset-x-0 -top-10 -z-10 h-72 bg-[radial-gradient(ellipse_at_center,var(--glow),transparent_70%)] opacity-60"
          aria-hidden
        />
        <Reveal className="flex flex-col gap-6">
          <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/5 p-5">
            <p className="flex items-center gap-2 font-semibold text-emerald-600 dark:text-emerald-300">
              <Wifi className="h-4 w-4" aria-hidden />
              Available for remote opportunities
            </p>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Open to full-time senior roles, contracts, and freelance projects with teams worldwide.
            </p>
          </div>

          <address className="not-italic">
            <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface/60">
              {contactItems.map(({ icon: Icon, label, value, href, external }) => {
                const content = (
                  <>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon className="h-[18px] w-[18px]" aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs text-muted">{label}</span>
                      <span className="block truncate text-sm font-medium">{value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a
                        href={href}
                        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="flex items-center gap-4 p-4 transition-colors hover:bg-surface hover:text-accent"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 p-4">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </address>
        </Reveal>

        <Reveal delay={0.1} className="glass rounded-2xl border border-border p-6 shadow-xl sm:p-8">
          <h3 className="mb-6 text-lg font-semibold">Send a message</h3>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
