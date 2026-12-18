import CalendlyIframe from '@/components/CalendlyIframe';
import { getDataNoCache } from '@/lib/getData';

export const metadata = {
  title: 'Calendly',
  robots: {
    index: false,
    follow: false,
  },
};

const Calendly = async () => {
  const document = await getDataNoCache('en', 'payment');

  return (
    <main>
      <div className="calendly-container">
        {document?.data?.calendly && (
          <CalendlyIframe link={document?.data?.calendly} />
        )}
      </div>
    </main>
  );
};

export default Calendly;
