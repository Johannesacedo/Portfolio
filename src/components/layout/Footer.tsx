import { cacheLife } from "next/cache";
import { ArrowUp } from "lucide-react";
import { navLinks, siteConfig } from "@/data/site";
import { SocialLinks } from "@/components/ui/SocialLinks";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="relative border-t border-border bg-surface/40">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_auto]">
          <div>
            <a href="#top" className="inline-flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-accent to-accent-2 font-mono text-sm font-bold text-on-accent">
                {siteConfig.shortName}
              </span>
              <span className="font-semibold">{siteConfig.name}</span>
            </a>
            <p className="mt-3 text-sm text-muted">{siteConfig.title}</p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
              Building scalable, secure, and high-performance applications for teams around the world.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="mb-4 text-xs font-semibold tracking-wider text-muted uppercase">Quick links</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-foreground/80 transition-colors hover:text-accent">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-xs font-semibold tracking-wider text-muted uppercase">Connect</h2>
            <SocialLinks />
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-xs font-medium text-muted transition-colors hover:text-accent"
          >
            Back to top
            <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border transition-transform group-hover:-translate-y-0.5">
              <ArrowUp className="h-3.5 w-3.5" aria-hidden />
            </span>
          </a>
        </div>
      </div>
    </footer>
  );
}
