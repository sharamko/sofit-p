'use client';

import * as styles from './Reviews.module.scss';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import Image from 'next/image';
import strapiConfig from '@/strapiConfig';
import { useRef, useEffect } from 'react';
import AnimatedSection from '@/lib/AnimatedSection';

const Reviews = ({ data }) => {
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
    <section id="reviews" className={styles.reviews}>
      <div className="container">
        <AnimatedSection className={styles.reviews__wrap}>
          <h2
            dangerouslySetInnerHTML={{ __html: data?.title }}
            className={styles.reviews__title}
          />
          <div className="swiper-container">
            <Swiper
              ref={swiperRef}
              modules={[Navigation, Pagination]}
              pagination={{
                el: '.swiper-pagination-2',
                clickable: true,
              }}
              spaceBetween={0}
              slidesPerView={'auto'}
            >
              {data?.cards?.map((slide, index) => (
                <SwiperSlide key={index} className="review-slide">
                  <div className={styles.reviews__text}>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="43"
                      height="35"
                      viewBox="0 0 43 35"
                      fill="none"
                    >
                      <path
                        d="M0 35V15.0883C0 10.5948 1.62929 7.11131 4.88786 4.63781C8.14644 2.12309 12.7921 0.57715 18.8249 0V9.70848C15.3021 10.162 12.594 11.0071 10.7005 12.2438C8.80696 13.4806 7.55197 15.212 6.93548 17.4382H18.8249V35H0ZM24.1751 35V15.0883C24.1751 10.5948 25.8044 7.11131 29.063 4.63781C32.3216 2.12309 36.9672 0.57715 43 0V9.70848C39.4772 10.162 36.7691 11.0071 34.8756 12.2438C32.9821 13.4806 31.7271 15.212 31.1106 17.4382H43V35H24.1751Z"
                        fill="#836659"
                      />
                    </svg>
                    <p className={styles.reviews__text}>{slide?.text}</p>
                  </div>
                  <div className={styles.reviews__person}>
                    {slide?.photo?.url && (
                      <Image
                        src={`${url}${slide?.photo?.url}`}
                        alt={`photo-${index}`}
                        width={30}
                        height={30}
                        className={styles.reviews__img}
                      />
                    )}
                    <div className={styles.reviews__info}>
                      <p className={styles.reviews__infoName}>{slide?.name}</p>
                      <p className={styles.reviews__infoPosition}>
                        {slide?.age}
                      </p>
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
                <div className="swiper-pagination-2"></div>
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

export default Reviews;
