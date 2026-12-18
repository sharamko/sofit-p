import strapiConfig from '../strapiConfig';

export async function getData(locale, document, slug) {
  const response = await fetch(
    slug
      ? `${strapiConfig.api}/api/${document}?pLevel=5&filters[slug][$eq]=${slug}&locale=${locale}`
      : `${strapiConfig.api}/api/${document}?pLevel=5&locale=${locale}`,
    {
      headers: {
        Authorization: `Bearer ${process.env.API_TOKEN}`,
      },
      next: { revalidate: 999999999 },
    }
  );

  if (!response.ok) {
    return 'error';
  }

  return await response.json();
}
export async function getDataNoCache(locale, document, slug) {
  const response = await fetch(
    slug
      ? `${strapiConfig.api}/api/${document}?pLevel=5&filters[slug][$eq]=${slug}&locale=${locale}`
      : `${strapiConfig.api}/api/${document}?pLevel=5&locale=${locale}`,
    {
      cache: 'no-store',
      headers: {
        Authorization: `Bearer ${process.env.API_TOKEN}`,
      },
    }
  );

  if (!response.ok) {
    return 'error';
  }

  return await response.json();
}
