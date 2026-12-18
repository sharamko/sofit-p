import { getData } from '@/lib/getData';
import Mainpage from '@/pagesComponents/Mainpage';
import { notFound } from 'next/navigation';

export default async function Home() {
  const document = await getData('en', 'mainpage');
  if (document === 'error' || !document) {
    return notFound();
  }

  const { seo } = document?.data;
  const jsonLdWebsite = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: seo?.title,
    url: process.env.NEXT_PUBLIC_SITE_URL,
  };

  const jsonLdOrganization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: seo?.title,
    url: process.env.NEXT_PUBLIC_SITE_URL,
    logo: `${process.env.NEXT_PUBLIC_SITE_URL}/icons/android-chrome-512x512.png`,
    contactPoint: {
      '@type': 'ContactPoint',
      email: 'contact@annasofitness.com',
      contactType: 'general inquiries',
      areaServed: 'US',
      availableLanguage: ['English'],
    },
    sameAs: [
      'https://www.facebook.com/annasofitness',
      'https://www.instagram.com/annasofitness',
      'https://youtube.com/@annasofitness',
      'https://www.tiktok.com/@annasofitness',
    ],
  };

  return (
    <>
      <Mainpage data={document?.data} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdWebsite) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdOrganization) }}
      />
    </>
  );
}

export async function generateMetadata() {
  const document = await getData('en', 'mainpage');

  if (document === 'error' || !document?.data?.seo) {
    return {
      title: '404',
      description: 'Not Found',
      keywords: null,
    };
  }

  const { seo } = document?.data;
  return {
    title: seo?.title || '404',
    description: seo?.description || 'Not Found',
    keywords: seo?.keywords
      ? seo.keywords?.split(',')?.map((keyword) => keyword.trim())
      : null,
    openGraph: {
      title: seo?.title,
      description: seo?.description,
      url: process.env.NEXT_PUBLIC_SITE_URL,
      siteName: seo?.title,
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_SITE_URL}/icons/android-chrome-512x512.png`,
          width: 512,
          height: 512,
          alt: 'Logo',
        },
      ],
      type: 'website',
    },
  };
}
