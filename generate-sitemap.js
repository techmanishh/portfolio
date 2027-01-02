import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DOMAIN = 'https://techmanish.com';

// Unified JSON sources of truth under src/data/
const projectsData = JSON.parse(fs.readFileSync(path.join(__dirname, 'src/data/projects.json'), 'utf8'));
const servicesData = JSON.parse(fs.readFileSync(path.join(__dirname, 'src/data/services.json'), 'utf8'));
const blogData = JSON.parse(fs.readFileSync(path.join(__dirname, 'src/data/blogs.json'), 'utf8'));

const staticPages = [
  '',
  '/work',
  '/services',
  '/blogs',
  '/about',
  '/contact',
  '/terms',
  '/privacy',
];

const urls = [];

staticPages.forEach((p) => {
  urls.push(`${DOMAIN}${p}`);
});

// Published work detail pages only
(projectsData.projects || [])
  .filter((p) => p.published !== false)
  .forEach((p) => {
    urls.push(`${DOMAIN}/work/${p.slug}`);
  });

// Blog detail pages
(blogData.blogs || []).forEach((b) => {
  urls.push(`${DOMAIN}/blog/${b.id}`);
});

const today = new Date().toISOString().split('T')[0];
const xmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (url) => `  <url>
    <loc>${url}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${
      url === DOMAIN
        ? '1.0'
        : url.includes('/work/') || url.includes('/blog/')
          ? '0.7'
          : '0.8'
    }</priority>
  </url>`,
  )
  .join('\n')}
</urlset>`;

fs.writeFileSync(path.join(__dirname, 'public/sitemap.xml'), xmlContent, 'utf8');
console.log(
  `[Sitemap] Generated public/sitemap.xml with ${urls.length} URLs (${(servicesData.groups || []).length} service groups).`,
);
