'use client';

import * as styles from './Stories.module.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';
import strapiConfig from '@/strapiConfig';
import { useRef, useEffect } from 'react';
import AnimatedSection from '@/lib/AnimatedSection';

const Stories = ({ data }) => {
  const url = strapiConfig.api;

  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const swiperRef = useRef(null);

  useEffect(() => {
    const swiper = swiperRef.current?.swiper;
    if (swiper && prevRef.current && nextRef.current) {
      swiper.params.navigation.prevEl = prevRef.current;
      swiper.params.navigation.nextEl = nextRef.current;
      swiper.navigation.destroy();
      swiper.navigation.init();
      swiper.navigation.update();
    }
  }, []);

  return (
    <section className={styles.stories}>
      <div className="container">
        <AnimatedSection className={styles.stories__wrap}>
          <h2
            dangerouslySetInnerHTML={{ __html: data?.title }}
            className={styles.stories__title}
          />
          <div className="swiper-container">
            <Swiper
              ref={swiperRef}
              className={styles.swiper}
              modules={[Navigation, Pagination]}
              pagination={{
                el: '.swiper-pagination',
                clickable: true,
              }}
              spaceBetween={20}
              slidesPerView={'auto'}
            >
              {data?.cards?.map((slide, index) => (
                <SwiperSlide className={styles.swiper__slide} key={index}>
                  <div className={styles.stories__imgBox}>
                    <div className={styles.stories__imgBoxBefore}>
                      {data?.before}
                    </div>
                    <div className={styles.stories__imgBoxAfter}>
                      {data?.after}
                    </div>
                    <div className={styles.stories__imgWrapper}>
                      {slide?.imgBefore?.url && (
                        <Image
                          src={`${url}${slide?.imgBefore?.url}`}
                          alt={`Before ${index + 1}`}
                          width={300}
                          height={300}
                          className={styles.stories__imgBefore}
                        />
                      )}
                    </div>
                    <div className={styles.stories__imgWrapper}>
                      {slide?.imgAfter?.url && (
                        <Image
                          src={`${url}${slide?.imgAfter?.url}`}
                          alt={`After ${index + 1}`}
                          width={300}
                          height={300}
                          className={styles.stories__imgAfter}
                        />
                      )}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            <div className="swiper-controls-box">
              <div className="swiper-controls">
                <button ref={prevRef} className="swiper-button-prev">
                  <Image
                    src={'/images/arrowRight.svg'}
                    alt="arrow"
                    width={18}
                    height={18}
                  />
                </button>
                <div className="swiper-pagination"></div>
                <button ref={nextRef} className="swiper-button-next">
                  <Image
                    src={'/images/arrowRight.svg'}
                    alt="arrow"
                    width={18}
                    height={18}
                  />
                </button>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Stories;
