'use client';

import Image from 'next/image';
import * as styles from './Perfect.module.scss';
import strapiConfig from '@/strapiConfig';
import { useState } from 'react';
import AnimatedSection from '@/lib/AnimatedSection';

const Perfect = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const url = strapiConfig.api;

  return (
    <section id="perfect" className={styles.perfect}>
      <div className="container">
        <AnimatedSection className={styles.perfect__wrap}>
          <h2
            dangerouslySetInnerHTML={{ __html: data?.title }}
            className={styles.perfect__title}
          />
          <ul className="accordion">
            {data?.cards?.map((item, id) => (
              <li
                key={id}
                className={`accordion-item ${
                  activeIndex === id ? 'active' : ''
                }`}
                onClick={() => setActiveIndex(id)}
              >
                <div
                  className={`accordion-bg ${
                    activeIndex === id ? 'active' : ''
                  }`}
                >
                  <div className="accordion-blur"></div>
                  {item?.img?.url && (
                    <Image
                      src={`${url}${item?.img?.url}`}
                      alt="card"
                      width={335}
                      height={400}
                      className="bg-image"
                    />
                  )}
                </div>

                <Image
                  src={'/images/arrow-right.svg'}
                  alt="arrow"
                  width={36}
                  height={36}
                  className={`accordion-arrow ${
                    activeIndex === id ? 'active' : ''
                  }`}
                />

                <div className="accordion-content">
                  {item?.imgMini?.url && (
                    <Image
                      src={`${url}${item?.imgMini?.url}`}
                      alt="card"
                      width={150}
                      height={93}
                      className={`accordion-img-small ${
                        activeIndex === id ? 'active' : ''
                      }`}
                    />
                  )}

                  <h3
                    className={`accordion-content-h3 ${
                      activeIndex === id ? 'active' : ''
                    }`}
                  >
                    {item?.title}
                  </h3>
                  {activeIndex === id && (
                    <p dangerouslySetInnerHTML={{ __html: item?.text }} />
                  )}
                </div>
              </li>
            ))}
          </ul>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Perfect;
