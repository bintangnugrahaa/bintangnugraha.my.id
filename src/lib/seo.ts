import { CONFIG } from "@/data/config";
import { DATA } from "@/data/resume";

/**
 * Strip inline markdown syntax for clean meta descriptions and JSON-LD strings.
 */
export function stripMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(\*|_)(.*?)\1/g, "$2")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Build a canonical URL whose trailing slash matches Astro static directory output
 * and @astrojs/sitemap (`/` and `/blog/<slug>/`), avoiding canonical/sitemap conflicts.
 */
export function normalizeCanonicalUrl(
  pathOrUrl: string,
  siteUrl: string = CONFIG.site.url
): string {
  const base = siteUrl.replace(/\/+$/, "");
  const resolved = pathOrUrl.startsWith("http")
    ? new URL(pathOrUrl)
    : new URL(pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`, base);

  // Preserve file paths like /rss.xml or /og_image.webp without adding trailing slash
  const lastSegment = resolved.pathname.split("/").pop() ?? "";
  const hasFileExtension =
    /\.(xml|txt|json|webmanifest|ico|svg|png|webp|jpg|jpeg|avif|gif|pdf|html|css|js)$/i.test(
      lastSegment
    );
  if (!hasFileExtension && !resolved.pathname.endsWith("/")) {
    resolved.pathname = `${resolved.pathname}/`;
  }

  // Normalize origin to production siteUrl
  return `${base}${resolved.pathname}${resolved.search}`;
}

/**
 * Resolve a relative asset path or external URL to an absolute HTTPS URL.
 */
export function resolveAbsoluteUrl(
  pathOrUrl: string,
  siteUrl: string = CONFIG.site.url
): string {
  if (pathOrUrl.startsWith("http://") || pathOrUrl.startsWith("https://")) {
    return pathOrUrl;
  }
  const base = siteUrl.replace(/\/+$/, "");
  const path = pathOrUrl.startsWith("/") ? pathOrUrl : `/${pathOrUrl}`;
  return `${base}${path}`;
}

/**
 * Convert a date string like "2026-05-01" to ISO-8601 with WIB (+07:00) timezone.
 */
export function toIsoDate(dateStr: string): string {
  if (dateStr.includes("T")) return dateStr;
  return `${dateStr}T00:00:00+07:00`;
}

/**
 * Compute word count and estimated reading time from raw MDX/Markdown body text.
 */
export function estimateReadingTime(rawBody: string): {
  wordCount: number;
  minutes: number;
  isoDuration: string;
} {
  const plainText = rawBody
    .replace(/^import\s+.*$/gm, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/```[\s\S]*?```/g, (block) =>
      block.replace(/```[^\n]*\n?/, "").replace(/```$/, "")
    )
    .replace(/[#*_~>`|\[\]()]/g, " ")
    .trim();

  const words = plainText ? plainText.split(/\s+/).filter(Boolean).length : 0;
  const minutes = Math.max(1, Math.ceil(words / 200));

  return {
    wordCount: words,
    minutes,
    isoDuration: `PT${minutes}M`,
  };
}

/**
 * Safely serialize JSON-LD for inline <script type="application/ld+json">.
 */
export function serializeJsonLd(schema: Record<string, unknown>): string {
  return JSON.stringify(schema).replace(/</g, "\\u003c");
}

function getIds() {
  const baseUrl = normalizeCanonicalUrl("/", CONFIG.site.url);
  return {
    baseUrl,
    websiteId: `${baseUrl}#website`,
    personId: `${baseUrl}#person`,
    avatarId: `${baseUrl}#avatar`,
  };
}

function buildWebsiteNode() {
  const { baseUrl, websiteId, personId } = getIds();
  return {
    "@type": "WebSite",
    "@id": websiteId,
    url: baseUrl,
    name: DATA.name,
    alternateName: ["Bintang Nugraha", "bintangnugraha.my.id"],
    description: CONFIG.seo.homeDescription,
    inLanguage: CONFIG.site.language,
    publisher: { "@id": personId },
  };
}

function buildPersonNode(fullProfile = false) {
  const { baseUrl, personId, avatarId } = getIds();
  const socialUrls = Object.values(DATA.contact.social)
    .map((item) => item.url)
    .filter((url) => url.startsWith("http"));

  const basePerson: Record<string, unknown> = {
    "@type": "Person",
    "@id": personId,
    name: DATA.name,
    givenName: "Muhammad Bintang",
    familyName: "Nugraha",
    alternateName: ["Bintang Nugraha", "Muhammad Bintang"],
    url: baseUrl,
    sameAs: socialUrls,
    jobTitle: "Full-Stack Web Developer",
    image: {
      "@type": "ImageObject",
      "@id": avatarId,
      url: resolveAbsoluteUrl(DATA.avatarUrl),
      width: 1254,
      height: 1254,
      caption: DATA.name,
    },
  };

  if (!fullProfile) {
    return basePerson;
  }

  return {
    ...basePerson,
    description: stripMarkdown(DATA.summary),
    email: `mailto:${DATA.contact.email}`,
    homeLocation: {
      "@type": "Place",
      name: DATA.location,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bogor",
        addressRegion: "West Java",
        addressCountry: "ID",
      },
    },
    alumniOf: DATA.education.map((edu) => ({
      "@type": "EducationalOrganization",
      name: edu.school,
      url: edu.href,
    })),
    worksFor: DATA.work
      .filter((w) => w.href && w.href !== "#")
      .map((w) => ({
        "@type": "Organization",
        name: w.company,
        url: w.href,
      })),
    hasOccupation: DATA.work.map((w) => ({
      "@type": "Occupation",
      name: w.title,
      description: w.description,
      occupationLocation: {
        "@type": "City",
        name: w.location,
      },
    })),
    knowsAbout: [
      ...DATA.skills.map((s) => s.name),
      "Software Engineering",
      "Full-Stack Web Development",
      "System Analysis",
      "RESTful APIs",
      "Relational Databases",
    ],
    hasCredential: DATA.hackathons
      .filter((h) => !("win" in h && h.win))
      .map((cert) => ({
        "@type": "EducationalOccupationalCredential",
        name: cert.title,
        description: cert.description,
        recognizedBy: {
          "@type": "Organization",
          name: cert.location,
        },
      })),
    award: DATA.hackathons
      .filter((h) => "win" in h && Boolean(h.win))
      .map((h) => h.title),
  };
}

/**
 * Connected Schema.org @graph for the homepage (WebSite + Person + ProfilePage + SoftwareApplication list + BreadcrumbList).
 */
export function buildHomeJsonLd(): Record<string, unknown> {
  const { baseUrl, websiteId, personId, avatarId } = getIds();
  const webpageId = `${baseUrl}#webpage`;
  const breadcrumbId = `${baseUrl}#breadcrumb`;
  const projectsId = `${baseUrl}#projects`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebsiteNode(),
      buildPersonNode(true),
      {
        "@type": "ProfilePage",
        "@id": webpageId,
        url: baseUrl,
        name: CONFIG.seo.homeTitle,
        description: CONFIG.seo.homeDescription,
        inLanguage: CONFIG.site.language,
        isPartOf: { "@id": websiteId },
        about: { "@id": personId },
        mainEntity: { "@id": personId },
        primaryImageOfPage: { "@id": avatarId },
        breadcrumb: { "@id": breadcrumbId },
        dateModified: new Date().toISOString(),
      },
      {
        "@type": "ItemList",
        "@id": projectsId,
        name: `${DATA.name} — Featured Software Projects`,
        numberOfItems: DATA.projects.length,
        itemListElement: DATA.projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: project.title,
            description: project.description,
            url: project.href,
            image: project.image ? resolveAbsoluteUrl(project.image) : undefined,
            applicationCategory: "WebApplication",
            operatingSystem: "Web",
            author: { "@id": personId },
            datePublished: project.dates,
            keywords: project.technologies.join(", "),
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: baseUrl,
          },
        ],
      },
    ],
  };
}

export interface BlogIndexPostMeta {
  id: string;
  title: string;
  summary: string;
  publishedAt: string;
  updatedAt?: string;
}

/**
 * Connected Schema.org @graph for the blog index (/blog/).
 */
export function buildBlogIndexJsonLd(
  posts: BlogIndexPostMeta[]
): Record<string, unknown> {
  const { baseUrl, websiteId, personId } = getIds();
  const blogUrl = normalizeCanonicalUrl("/blog/", CONFIG.site.url);
  const webpageId = `${blogUrl}#webpage`;
  const breadcrumbId = `${blogUrl}#breadcrumb`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebsiteNode(),
      buildPersonNode(false),
      {
        "@type": ["CollectionPage", "Blog"],
        "@id": webpageId,
        url: blogUrl,
        name: `${CONFIG.seo.blogTitle} | ${DATA.name}`,
        description: CONFIG.seo.blogDescription,
        inLanguage: CONFIG.site.language,
        isPartOf: { "@id": websiteId },
        author: { "@id": personId },
        breadcrumb: { "@id": breadcrumbId },
        blogPost: posts.map((post) => ({
          "@type": "BlogPosting",
          headline: post.title,
          description: post.summary,
          url: normalizeCanonicalUrl(`/blog/${post.id}/`, CONFIG.site.url),
          datePublished: toIsoDate(post.publishedAt),
          dateModified: toIsoDate(post.updatedAt ?? post.publishedAt),
          author: { "@id": personId },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: baseUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: blogUrl,
          },
        ],
      },
    ],
  };
}

export interface BlogPostSchemaInput {
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  updatedAt?: string;
  author?: string;
  image?: string;
  tags?: string[];
  wordCount: number;
  isoDuration: string;
}

/**
 * Connected Schema.org @graph for individual blog articles (/blog/<slug>/).
 */
export function buildBlogPostJsonLd(
  post: BlogPostSchemaInput
): Record<string, unknown> {
  const { baseUrl, websiteId, personId } = getIds();
  const blogUrl = normalizeCanonicalUrl("/blog/", CONFIG.site.url);
  const postUrl = normalizeCanonicalUrl(`/blog/${post.slug}/`, CONFIG.site.url);
  const webpageId = `${postUrl}#webpage`;
  const articleId = `${postUrl}#article`;
  const breadcrumbId = `${postUrl}#breadcrumb`;
  const imageUrl = resolveAbsoluteUrl(post.image || DATA.ogImage);

  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebsiteNode(),
      buildPersonNode(false),
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: postUrl,
        name: `${post.title} | ${DATA.name}`,
        description: post.summary,
        inLanguage: CONFIG.site.language,
        isPartOf: { "@id": websiteId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: imageUrl,
        },
        breadcrumb: { "@id": breadcrumbId },
        mainEntity: { "@id": articleId },
      },
      {
        "@type": "BlogPosting",
        "@id": articleId,
        mainEntityOfPage: { "@id": webpageId },
        url: postUrl,
        headline: post.title,
        description: post.summary,
        datePublished: toIsoDate(post.publishedAt),
        dateModified: toIsoDate(post.updatedAt ?? post.publishedAt),
        inLanguage: CONFIG.site.language,
        isAccessibleForFree: true,
        wordCount: post.wordCount,
        timeRequired: post.isoDuration,
        keywords: post.tags && post.tags.length > 0 ? post.tags.join(", ") : undefined,
        image: {
          "@type": "ImageObject",
          url: imageUrl,
        },
        author:
          !post.author || post.author === DATA.name
            ? { "@id": personId }
            : {
                "@type": "Person",
                name: post.author,
              },
        publisher: { "@id": personId },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: baseUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Blog",
            item: blogUrl,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: postUrl,
          },
        ],
      },
    ],
  };
}
