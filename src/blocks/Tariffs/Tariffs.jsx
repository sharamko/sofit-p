'use client';

import Image from 'next/image';
import * as styles from './Tariffs.module.scss';
import Check from './Check';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import AnimatedSection from '@/lib/AnimatedSection';

const Tariffs = ({ data }) => {
  const router = useRouter();

  const handlePlanSelect = (amount) => {
    router.push(`/payment?amount=${amount}`);
  };
  return (
    <section id="price" className={styles.tariffs}>
      <div className="container">
        <AnimatedSection className={styles.tariffs__wrap}>
          <Image
            src={'/images/tariff-blur.png'}
            alt="tariffs"
            width={1073}
            height={481}
            className={styles.tariffs__decor}
          />

          <motion.div
            className={styles.tariffs__runText}
            initial={{ x: '0' }}
            animate={{ x: '-100%' }}
            transition={{
              repeat: Infinity,
              repeatType: 'reverse',
              ease: 'easeInOut',
              duration: 80,
            }}
          >
            <h2
              dangerouslySetInnerHTML={{ __html: data?.title }}
              className={styles.tariffs__title}
            />
            <Image
              src={'/images/rect.svg'}
              alt="tariffs"
              width={14}
              height={14}
            />
            <h2
              dangerouslySetInnerHTML={{ __html: data?.title }}
              className={styles.tariffs__title}
            />
            <Image
              src={'/images/rect.svg'}
              alt="tariffs"
              width={14}
              height={14}
            />
            <h2
              dangerouslySetInnerHTML={{ __html: data?.title }}
              className={styles.tariffs__title}
            />
            <Image
              src={'/images/rect.svg'}
              alt="tariffs"
              width={14}
              height={14}
            />
          </motion.div>
          <p
            dangerouslySetInnerHTML={{ __html: data?.subtitle }}
            className={styles.tariffs__subtitle}
          />
          <div className={styles.tariffs__list}>
            {data?.cards?.map((item, id) => (
              <div key={id} className={styles.tariffs__card}>
                <div className={styles.tariffs__cardTitle}>
                  <h3>{item?.title}</h3>
                  <div dangerouslySetInnerHTML={{ __html: item?.subtitle }} />
                </div>
                <ul className={styles.tariffs__cardDesc}>
                  {item?.items?.map((item, id) => (
                    <li
                      key={id}
                      className={`${styles.tariffs__cardDescItem} ${
                        item?.inactive
                          ? styles.tariffs__cardDescItemInactive
                          : ''
                      }`}
                    >
                      <Check />
                      {item?.text}
                    </li>
                  ))}
                </ul>
                <div className={styles.tariffs__cardPrice}>
                  <p className={styles.tariffs__cardPriceSave}>
                    <Image
                      src={'/images/save.svg'}
                      alt="save"
                      width={30}
                      height={30}
                    />
                    {item?.save}
                  </p>
                  <div className={styles.tariffs__cardPriceBox}>
                    <div className={styles.tariffs__cardPriceBoxDesc}>
                      {item.priceDescription}{' '}
                      <span>
                        {' '}
                        {item?.currency}
                        {item?.oldPrice}
                      </span>
                    </div>
                    <p>
                      {item?.currency}
                      {item?.price}
                    </p>
                  </div>
                  <button
                    onClick={() => handlePlanSelect(item?.price)}
                    className={styles.tariffs__cardPriceBtn}
                  >
                    {' '}
                    {item?.btn?.name}
                  </button>
                  <p className={styles.tariffs__cardPriceSpots}>
                    {item?.spots}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Tariffs;
