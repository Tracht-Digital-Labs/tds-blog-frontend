/**
 * What the author box adds for Julian (2026-12-15, tds-blog-frontend#3 A):
 * his role, how long he has worked in software development, and the link to
 * the freelance profile that backs both. A guest author has no such data and
 * shows the bio from the CMS alone; nothing here is invented for them.
 */
import { siteConfig } from "./seo";

export interface AuthorCredentials {
  /** "Inhaber & Entwickler, Tracht Digital Solutions · Seit 2018 in der Softwareentwicklung" */
  line: string;
  profile: { href: string; label: string };
}

export function authorCredentials(authorSlug: string | undefined, lang: "de" | "en"): AuthorCredentials | null {
  const f = siteConfig.founder;
  if (authorSlug !== f.slug) return null;
  return lang === "de"
    ? {
        line: `Inhaber & Entwickler, ${siteConfig.name} · Seit ${f.careerStartYear} in der Softwareentwicklung`,
        profile: { href: f.profileUrl, label: "Projekte und Werdegang im Freelancer-Profil" },
      }
    : {
        line: `Owner & developer, ${siteConfig.name} · In software development since ${f.careerStartYear}`,
        profile: { href: f.profileUrl, label: "Projects and career on the freelance profile" },
      };
}
