// @ts-check
import fs from 'node:fs';
import path from 'node:path';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap, { ChangeFreqEnum } from '@astrojs/sitemap';
import remarkGfm from 'remark-gfm';
import rehypePrettyCode from 'rehype-pretty-code';
import { remarkCodeMeta } from './src/lib/remark-code-meta.ts';
import { CONFIG } from './src/data/config.ts';

/**
 * Extract blog frontmatter dates and draft flags for accurate sitemap <lastmod> and filtering.
 * @returns {Map<string, { lastmod: string; draft: boolean }>}
 */
function getBlogSitemapMetadata() {
  const blogDir = path.resolve('./src/content/blog');
  const metadata = new Map();
  if (!fs.existsSync(blogDir)) return metadata;

  for (const file of fs.readdirSync(blogDir)) {
    if (!file.endsWith('.mdx')) continue;
    const slug = file.replace(/\.mdx$/, '');
    const content = fs.readFileSync(path.join(blogDir, file), 'utf8');
    const frontmatterMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    if (!frontmatterMatch) continue;

    const fm = frontmatterMatch[1];
    const updatedMatch = fm.match(/^updatedAt:\s*["']?([^"'\r\n]+)["']?/m);
    const publishedMatch = fm.match(/^publishedAt:\s*["']?([^"'\r\n]+)["']?/m);
    const draftMatch = fm.match(/^draft:\s*(true|false)/m);

    const dateRaw = (updatedMatch?.[1] ?? publishedMatch?.[1] ?? '').trim();
    const lastmod = dateRaw
      ? `${dateRaw.includes('T') ? dateRaw : `${dateRaw}T00:00:00+07:00`}`
      : new Date().toISOString();

    metadata.set(`/blog/${slug}/`, {
      lastmod,
      draft: draftMatch?.[1] === 'true',
    });
  }

  return metadata;
}

const blogMetadata = getBlogSitemapMetadata();
const latestBlogLastmod =
  [...blogMetadata.values()]
    .filter((entry) => !entry.draft)
    .map((entry) => entry.lastmod)
    .sort()
    .pop() ?? new Date().toISOString();

/** @type {import('rehype-pretty-code').Options} */
const prettyCodeOptions = {
  theme: {
    light: 'github-light',
    dark: 'github-dark',
  },
  keepBackground: false,
};

// https://astro.build/config
export default defineConfig({
  site: CONFIG.site.url,
  output: 'static',
  build: {
    inlineStylesheets: 'always',
  },

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    react(),
    mdx({
      remarkPlugins: [remarkGfm, remarkCodeMeta],
      rehypePlugins: [[rehypePrettyCode, prettyCodeOptions]],
      syntaxHighlight: false,
    }),
    sitemap({
      namespaces: {
        news: false,
        xhtml: false,
        image: false,
        video: false,
      },
      filter: (page) => {
        const pathname = new URL(page).pathname;
        if (pathname === '/404' || pathname === '/404/') return false;
        const postMeta = blogMetadata.get(pathname);
        if (postMeta?.draft) return false;
        return true;
      },
      serialize: (item) => {
        const pathname = new URL(item.url).pathname;
        if (pathname === '/') {
          return {
            ...item,
            lastmod: new Date().toISOString(),
            changefreq: ChangeFreqEnum.WEEKLY,
            priority: 1.0,
          };
        }
        if (pathname === '/blog/') {
          return {
            ...item,
            lastmod: latestBlogLastmod,
            changefreq: ChangeFreqEnum.WEEKLY,
            priority: 0.9,
          };
        }
        const postMeta = blogMetadata.get(pathname);
        if (postMeta) {
          return {
            ...item,
            lastmod: postMeta.lastmod,
            changefreq: ChangeFreqEnum.MONTHLY,
            priority: 0.8,
          };
        }
        return item;
      },
    }),
  ],

  markdown: {
    syntaxHighlight: false,
    remarkPlugins: [remarkGfm, remarkCodeMeta],
    rehypePlugins: [[rehypePrettyCode, prettyCodeOptions]],
  },
});
