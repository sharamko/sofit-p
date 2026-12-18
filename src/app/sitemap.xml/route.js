import { getDataNoCache } from '@/lib/getData';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export async function GET() {
  const pages = [{ slug: '', lastmod: new Date().toISOString() }];

  const legals = await getDataNoCache('en', 'legals');
  if (legals && legals !== 'error' && legals?.data?.length > 0) {
    legals?.data?.forEach((doc) => {
      pages.push({
        slug: `docs/${doc?.slug}`,
        lastmod: new Date().toISOString(),
      });
    });
  }

  const sitemap = `
    <?xml version="1.0" encoding="UTF-8"?>
    <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
      ${pages
        .map(
          (page) => `
          <url>
            <loc>${siteUrl}/${page.slug}</loc>
            <lastmod>${page.lastmod}</lastmod>
          </url>
        `
        )
        .join('')}
    </urlset>
  `.trim();

  return new Response(sitemap, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
