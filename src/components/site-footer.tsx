import { Link } from "@tanstack/react-router";
import { site } from "@/data/site";
import { Wordmark } from "@/components/wordmark";

const links = [
  { to: "/", hash: "work", label: "Work" },
  { to: "/about", hash: undefined, label: "About" },
  { to: "/contact", hash: undefined, label: "Contact" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="page-wrap py-10 md:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Wordmark />
            <p className="mt-3 max-w-xs text-sm text-muted">Thomas Voelker, founder of Orilo and Cozzo, Greater Pittsburgh.</p>
          </div>
          <nav className="flex flex-col gap-3 text-sm text-muted">
            {links.map((link) => (
              <Link key={link.label} to={link.to} hash={link.hash} className="hover:text-fg">
                {link.label}
              </Link>
            ))}
          </nav>
          <ul className="flex flex-col gap-3 text-sm text-muted">
            {site.socials.map((s) => (
              <li key={s.id}>
                <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-fg">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} {site.fullName} · {site.location} ·{" "}
            <a href={`mailto:${site.email}`} className="text-fg hover:text-muted">
              {site.email}
            </a>
            {" · "}
            <a href={`tel:${site.agent.phone}`} className="text-fg hover:text-muted">
              Sara {site.agent.display}
            </a>
          </p>
          <a
            href="https://orilo.io/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 text-sm text-muted no-underline hover:text-fg"
          >
            <img
              src="/images/brand/orilo-mark.png"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 shrink-0 object-contain"
            />
            Website by Orilo
          </a>
        </div>
      </div>
    </footer>
  );
}
