import { SiGithub } from "react-icons/si";
import { TbBrandLinkedin } from "react-icons/tb";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export const GithubIcon = SiGithub;
export const LinkedinIcon = TbBrandLinkedin;

export const socialLinks = [
  { label: "GitHub", href: siteConfig.socials.github, icon: GithubIcon },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, icon: LinkedinIcon },
] as const;

export function SocialLinks({ className, itemClassName }: { className?: string; itemClassName?: string }) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      {socialLinks.map(({ label, href, icon: Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${siteConfig.name} on ${label} (opens in a new tab)`}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/50 text-muted transition-colors hover:border-accent/50 hover:text-accent",
              itemClassName,
            )}
          >
            <Icon className="h-[18px] w-[18px]" aria-hidden />
          </a>
        </li>
      ))}
    </ul>
  );
}
