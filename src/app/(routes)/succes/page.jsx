import Loader from '@/blocks/Thanks/Loader';
import SuccessSender from '@/components/SuccessSender';
import { getDataNoCache } from '@/lib/getData';
import { Suspense } from 'react';

export const metadata = {
  title: 'Success',
  robots: {
    index: false,
    follow: false,
  },
};

const SuccesPayment = async () => {
  const document = await getDataNoCache('en', 'payment');
  const mainDoc = await getDataNoCache('en', 'mainpage');
  const blockTariffs = mainDoc?.data?.blocks?.find(
    (block) => block?.__component === 'blocks.tariffs'
  );
  if (
    document === 'error' ||
    !document ||
    mainDoc === 'error' ||
    !mainDoc ||
    !blockTariffs
  ) {
    return notFound();
  }

  return (
    <div style={{ marginTop: '70px' }}>
      <Suspense fallback={<Loader />}>
        <SuccessSender data={document?.data} plans={blockTariffs} />
      </Suspense>
    </div>
  );
};

export default SuccesPayment;
