import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { CONFIG } from "@/data/config";
import { DATA } from "@/data/resume";
import { normalizeCanonicalUrl, toIsoDate } from "@/lib/seo";

export const prerender = true;

function escapeXml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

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
  const feedUrl = `${siteUrl}/rss.xml`;
  const blogUrl = normalizeCanonicalUrl("/blog/", siteUrl);
  const latestDate = sortedPosts[0]
    ? new Date(
        toIsoDate(sortedPosts[0].data.updatedAt ?? sortedPosts[0].data.publishedAt)
      ).toUTCString()
    : new Date().toUTCString();

  const itemsXml = sortedPosts
    .map((post) => {
      const postUrl = normalizeCanonicalUrl(`/blog/${post.id}/`, siteUrl);
      const pubDate = new Date(toIsoDate(post.data.publishedAt)).toUTCString();
      const authorName = post.data.author ?? DATA.name;

      return [
        "    <item>",
        `      <title>${escapeXml(post.data.title)}</title>`,
        `      <link>${escapeXml(postUrl)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(postUrl)}</guid>`,
        `      <pubDate>${escapeXml(pubDate)}</pubDate>`,
        `      <author>${escapeXml(DATA.contact.email)} (${escapeXml(authorName)})</author>`,
        `      <description>${escapeXml(post.data.summary)}</description>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  const rssXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    `    <title>${escapeXml(`${DATA.name} — ${CONFIG.seo.blogTitle}`)}</title>`,
    `    <link>${escapeXml(blogUrl)}</link>`,
    `    <description>${escapeXml(CONFIG.seo.blogDescription)}</description>`,
    `    <language>${escapeXml(CONFIG.site.language.toLowerCase())}</language>`,
    `    <lastBuildDate>${escapeXml(latestDate)}</lastBuildDate>`,
    `    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />`,
    itemsXml,
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");

  return new Response(rssXml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
};
