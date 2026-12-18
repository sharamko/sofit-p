'use client';

import Image from 'next/image';
import * as styles from './What.module.scss';
import strapiConfig from '@/strapiConfig';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import AnimatedSection from '@/lib/AnimatedSection';

const What = ({ data }) => {
  const url = strapiConfig.api;
  const targerRef = useRef(null);

  const { scrollYProgress } = useScroll({ target: targerRef });

  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-200%']);
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className={styles.what}>
      <div className={styles.what__listBox}>
        <div className="container">
          <AnimatedSection className={styles.what__wrap}>
            <div className={styles.what__carousel} ref={targerRef}>
              <div className={styles.what__carousel__content}>
                <h2
                  dangerouslySetInnerHTML={{ __html: data?.title }}
                  className={styles.what__title}
                />

                <motion.div
                  style={{ x }}
                  className={styles.what__carousel__slides}
                >
                  {data?.cards?.map((card) => {
                    return (
                      <div
                        key={card?.id}
                        className={styles.what__carousel__slide}
                      >
                        <Image
                          alt={'photo'}
                          width={957}
                          height={518}
                          src={'/images/what-photo.png'}
                          className={styles.what__carousel__slideImg}
                        />
                        {card?.img?.url && (
                          <Image
                            alt={`image-${card?.id}`}
                            width={720}
                            height={340}
                            src={`${url}${card?.img?.url}`}
                            className={styles.what__carousel__slideImgPlate}
                          />
                        )}
                        <p
                          dangerouslySetInnerHTML={{ __html: card?.title }}
                          className={styles.what__subtitle}
                        />
                        <p
                          dangerouslySetInnerHTML={{
                            __html: card?.description,
                          }}
                          className={styles.what__text}
                        />
                      </div>
                    );
                  })}
                </motion.div>

                <div className={styles.what__progressBar}>
                  <motion.div
                    className={styles.what__progressFill}
                    style={{
                      scaleX: scaleX,
                      transformOrigin: 'left center',
                    }}
                  />
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

export default What;
