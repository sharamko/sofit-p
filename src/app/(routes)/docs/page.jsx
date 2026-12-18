import { getData } from '@/lib/getData';
import Link from 'next/link';
import React from 'react';

export const metadata = {
  title: 'Docs list',
  robots: {
    index: false,
    follow: false,
  },
};

const LegalDocs = async () => {
  const document = await getData('en', 'legals');
  if (document === 'error' || !document) {
    return notFound();
  }
  return (
    <main
      style={{
        height: '80vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      {document?.data?.map((doc) => {
        return (
          <ul key={doc.documentId}>
            <li>
              <Link href={`/docs/${doc?.slug}`}>{doc?.title}</Link>
            </li>
          </ul>
        );
      })}
    </main>
  );
};

export default LegalDocs;
