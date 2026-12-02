import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { CONFIG } from "@/data/config";
import { DATA } from "@/data/resume";
import { normalizeCanonicalUrl, stripMarkdown } from "@/lib/seo";

export const prerender = true;

export const GET: APIRoute = async () => {
  const posts = (await getCollection("blog")).filter(
    (post) => !post.data.draft
  );
  const sortedPosts = [...posts].sort(
    (a, b) =>
      new Date(b.data.publishedAt).getTime() -
      new Date(a.data.publishedAt).getTime()
  );

  const siteUrl = CONFIG.site.url.replace(/\/+$/, "");

  const lines = [
    `# ${DATA.name}`,
    "",
    `> ${CONFIG.seo.homeDescription}`,
    "",
    `Location: ${DATA.location}`,
    `Website: ${normalizeCanonicalUrl("/", siteUrl)}`,
    `GitHub: ${DATA.contact.social.GitHub.url}`,
    `LinkedIn: ${DATA.contact.social.LinkedIn.url}`,
    `Email: ${DATA.contact.email}`,
    "",
    "## Summary",
    "",
    stripMarkdown(DATA.summary),
    "",
    "## Core Skills",
    "",
    DATA.skills.map((s) => s.name).join(", "),
    "",
    "## Work Experience",
    "",
    ...DATA.work.map(
      (w) =>
        `- **${w.title}** at ${w.company} (${w.start} - ${w.end ?? DATA.sections.work.presentLabel}, ${w.location}): ${w.description}`
    ),
    "",
    "## Education",
    "",
    ...DATA.education.map(
      (e) => `- **${e.degree}** — ${e.school} (${e.start} - ${e.end})`
    ),
    "",
    "## Featured Projects",
    "",
    ...DATA.projects.map(
      (p) =>
        `- [${p.title}](${p.href}) (${p.dates}) [${p.technologies.join(", ")}]: ${p.description}`
    ),
    "",
    "## Achievements & Certifications",
    "",
    ...DATA.hackathons.map(
      (h) => `- **${h.title}** — ${h.location} (${h.dates}): ${h.description}`
    ),
    "",
    "## Technical Blog",
    "",
    `- [All Articles](${normalizeCanonicalUrl("/blog/", siteUrl)})`,
    `- [RSS Feed](${siteUrl}/rss.xml)`,
    ...sortedPosts.map(
      (post) =>
        `- [${post.data.title}](${normalizeCanonicalUrl(`/blog/${post.id}/`, siteUrl)}) (${post.data.publishedAt}): ${post.data.summary}`
    ),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
