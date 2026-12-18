import Loader from '@/blocks/Thanks/Loader';
import ThanksContent from '@/blocks/Thanks/ThanksContent';
import { getDataNoCache } from '@/lib/getData';
import { Suspense } from 'react';

export const metadata = {
  title: 'Thanks',
  robots: {
    index: false,
    follow: false,
  },
};

const ThanksPage = async () => {
  const document = await getDataNoCache('en', 'payment');
  if (document === 'error' || !document) {
    return notFound();
  }
  return (
    <main>
      <Suspense fallback={<Loader />}>
        <ThanksContent data={document?.data} />
      </Suspense>
    </main>
  );
};

export default ThanksPage;
