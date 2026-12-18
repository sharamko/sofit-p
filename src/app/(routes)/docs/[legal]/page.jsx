import { getData } from '@/lib/getData';
import Doc from '@/pagesComponents/Docs/Doc';
import { notFound } from 'next/navigation';
import React from 'react';

const LegalDoc = async ({ params }) => {
  const { legal } = await params;
  const document = await getData('en', 'legals', legal);
  if (!document || document === 'error' || document?.data?.length === 0)
    return notFound();
  return <Doc data={document?.data[0]} />;
};

export default LegalDoc;

export async function generateMetadata({ params }) {
  const { legal } = await params;
  const document = await getData('en', 'legals', legal);

  if (
    document === 'error' ||
    document?.data?.length === 0 ||
    !document?.data[0]?.seo
  ) {
    return {
      title: '404',
      description: 'Not Found',
      keywords: null,
    };
  }

  const { seo } = document?.data[0];
  return {
    title: seo?.title || '404',
    description: seo?.description || 'Not Found',
    keywords: seo?.keywords
      ? seo.keywords?.split(',')?.map((keyword) => keyword.trim())
      : null,
  };
}
