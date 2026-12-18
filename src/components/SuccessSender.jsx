'use client';
import Loader from '@/blocks/Thanks/Loader';
import { notFound, useRouter, useSearchParams } from 'next/navigation';
import React, { useEffect, useRef } from 'react';

const SuccessSender = ({ data, plans }) => {
  const searchParams = useSearchParams();
  const name = searchParams.get('name');
  const email = searchParams.get('email');
  const amount = searchParams.get('amount');
  const paymentIntent = searchParams.get('payment_intent');

  if (!data || !plans || !name || !email || !amount || !paymentIntent) {
    notFound();
  }
  const router = useRouter();

  const hasProcessed = useRef(false);
  const adminEmail = data?.adminEmail;
  const minPrice = Math.min(
    ...(plans?.cards?.map((card) => card?.price) || [])
  );
  const isBasic = Number(amount) === Number(minPrice);

  const handleProcess = async () => {
    if (hasProcessed.current) return;
    hasProcessed.current = true;

    try {
      const text = isBasic ? data?.email : data?.emailPlus;
      const subject = isBasic ? data?.emailSubject : data?.emailPlusSubject;

      const sender = await fetch('/api/sender', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          name,
          amount,
          text,
          subject,
          adminEmail,
          isBasic,
        }),
      });

      if (sender.ok) {
        console.log('sender ok');
      }
    } catch (error) {
      console.error(error);
    } finally {
      router.replace(`/thanks?plan=${isBasic ? 'basic' : 'plus'}`);
    }
  };

  useEffect(() => {
    handleProcess();
  }, []);

  return <Loader />;
};

export default SuccessSender;
