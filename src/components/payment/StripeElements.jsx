'use client';
import amountConverter from '@/lib/amountConverter';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import { notFound, useSearchParams } from 'next/navigation';
import CheckoutForm from '@/components/payment/CheckoutForm';
import * as styles from './Checkout.module.scss';

if (process.env.NEXT_PUBLIC_PUBLISHABLE_KEY === undefined) {
  throw new Error('NEXT_PUBLIC_STRIPE_PUBLIC_KEY is not defined');
}
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_PUBLISHABLE_KEY);

const StripeElements = ({ data }) => {
  const searchParams = useSearchParams();
  const amount = searchParams.get('amount');

  if (
    !amount ||
    (amount !== data?.cards[0]?.price && amount !== data?.cards[1]?.price)
  ) {
    return notFound();
  }
  return (
    <section className={styles.checkout}>
      <div className={styles.checkout__wrapper}>
        <h1
          className={styles.checkout__title}
        >{`$${amount} ${data?.paymentTitle}`}</h1>
        <Elements
          stripe={stripePromise}
          options={{
            mode: 'payment',
            amount: amountConverter(amount),
            currency: 'usd',
          }}
        >
          <CheckoutForm data={data} amount={amount} />
        </Elements>
      </div>
    </section>
  );
};

export default StripeElements;
