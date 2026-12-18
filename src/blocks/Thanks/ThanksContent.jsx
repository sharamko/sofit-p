'use client';

import Link from 'next/link';
import { notFound, useSearchParams } from 'next/navigation';
import { useState, useEffect } from 'react';
import Loader from './Loader';
import styles from './Thanks.module.scss';
import Image from 'next/image';
import strapiConfig from '@/strapiConfig';

const ThanksContent = ({ data }) => {
  const searchParams = useSearchParams();
  const [thanksData, setThanksData] = useState(null);

  const url = strapiConfig.api;

  useEffect(() => {
    const plan = searchParams.get('plan');
    if (!plan) notFound();

    switch (plan) {
      case 'basic':
        setThanksData(data?.thanks);
        break;
      case 'plus':
        setThanksData(data?.thanksPlus);
        break;
      case 'inquiry':
        setThanksData(data?.inquiry);
        break;

      default:
        break;
    }
  }, [searchParams, data]);

  if (!thanksData) {
    return <Loader />;
  }

  return (
    <div className={styles.thanks}>
      <div className="container">
        <div className={styles.thanks__content}>
          <Image
            src={'/images/CheckCircle.svg'}
            alt="plate"
            width={100}
            height={100}
          />
          <h1 className={styles.thanks__title}>{thanksData?.title}</h1>
          <div className={styles.thanks__box}>
            <div dangerouslySetInnerHTML={{ __html: thanksData?.text || '' }} />
            <p className={styles.thanks__box__bottom}>
              {thanksData?.bottomText}
              {thanksData?.icon ? (
                <Image
                  src={`${url}${thanksData?.icon?.url}`}
                  alt="plate"
                  width={20}
                  height={20}
                />
              ) : null}
            </p>
          </div>
          <div className={styles.thanks__btnBox}>
            {thanksData?.btn ? (
              <Link href="/calendly" className={`${styles.thanks__btn} button`}>
                {thanksData?.btn?.name}
              </Link>
            ) : (
              <Link href="/" className={`${styles.thanks__btn} button`}>
                Go to main
              </Link>
            )}
            {thanksData?.btn && (
              <Image
                src={'/images/arrow.svg'}
                alt="icon"
                width={35}
                height={29}
                className={styles.thanks__btnIcon}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThanksContent;
