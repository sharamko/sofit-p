import Loader from '@/blocks/Thanks/Loader';
import StripeElements from '@/components/payment/StripeElements';
import { getDataNoCache } from '@/lib/getData';
import { Suspense } from 'react';

export const metadata = {
  title: 'Payment',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function PaymentPage() {
  const mainDoc = await getDataNoCache('en', 'mainpage');
  const blockTariffs = mainDoc?.data?.blocks?.find(
    (block) => block?.__component === 'blocks.tariffs'
  );
  if (mainDoc === 'error' || !mainDoc || !blockTariffs) {
    return notFound();
  }
  return (
    <main>
      <Suspense fallback={<Loader />}>
        <StripeElements data={blockTariffs} />
      </Suspense>
    </main>
  );
}
