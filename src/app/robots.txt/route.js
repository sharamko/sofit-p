export async function GET() {
  const robotsTxt = `
      User-agent: *
      Disallow: /
      
      Sitemap: ${
        process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
      }/sitemap.xml

       
    `.trim();

  return new Response(robotsTxt, {
    headers: {
      'Content-Type': 'text/plain',
    },
  });
}
