'use client';
import React, { useEffect, useState } from 'react';
import {
  useStripe,
  useElements,
  PaymentElement,
} from '@stripe/react-stripe-js';
import amountConverter from '@/lib/amountConverter';
import Loader from '@/blocks/Thanks/Loader';
import * as styles from './Checkout.module.scss';

const CheckoutForm = ({ amount, data }) => {
  const stripe = useStripe();
  const elements = useElements();
  const [errorMessage, setErrorMessage] = useState(null);
  const [clientSecret, setClientSecret] = useState('');
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (amount) {
      fetch('/api/create-payment-intent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ amount: amountConverter(amount) }),
      })
        .then((res) => res.json())
        .then((data) => setClientSecret(data.clientSecret));
    }
  }, [amount]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    if (!stripe || !elements) {
      return;
    }

    const { error: submitError } = await elements.submit();

    if (submitError) {
      setErrorMessage(submitError.message);
      setLoading(false);
      return;
    }
    const encodedName = encodeURIComponent(name);
    const { error } = await stripe.confirmPayment({
      elements,
      clientSecret,
      confirmParams: {
        return_url: `${process.env.NEXT_PUBLIC_SITE_URL}/succes?amount=${amount}&name=${encodedName}&email=${email}`,
        payment_method_data: {
          billing_details: {
            name,
            email,
          },
        },
      },
    });

    if (error) {
      setErrorMessage(error.message);
    }

    setLoading(false);
  };

  if (!clientSecret || !stripe || !elements) {
    return <Loader />;
  }

  return (
    <form onSubmit={handleSubmit} className={styles.checkout__form}>
      <div>
        <label className={styles.checkout__form__label}>
          {data?.paymentName}
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className={styles.checkout__form__input}
          />
        </label>
      </div>

      <div>
        <label className={styles.checkout__form__label}>
          {data?.paymentEmail}
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className={styles.checkout__form__input}
          />
        </label>
      </div>

      {clientSecret && <PaymentElement />}

      {errorMessage && <div>{errorMessage}</div>}

      <button
        disabled={!stripe || loading}
        className={styles.checkout__form__button}
        style={{
          opacity: !stripe || loading ? 0.5 : 1,
        }}
      >
        {!loading ? `Pay $${amount}` : 'Processing...'}
      </button>
    </form>
  );
};

export default CheckoutForm;
