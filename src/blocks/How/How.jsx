'use client';

import Image from 'next/image';
import * as styles from './How.module.scss';
import { useState } from 'react';
import strapiConfig from '@/strapiConfig';
import AnimatedSection from '@/lib/AnimatedSection';

const How = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const url = strapiConfig.api;

  return (
    <section className={styles.how}>
      <div className="container">
        <AnimatedSection className={styles.how__wrap}>
          <h2
            dangerouslySetInnerHTML={{ __html: data.title }}
            className={styles.how__title}
          />
          <ul className="accordion2">
            {data?.cards?.map((item, id) => (
              <li
                key={id}
                className={`accordion-item2 ${
                  activeIndex === id ? 'active' : ''
                }`}
                onClick={() => setActiveIndex(id)}
              >
                <Image
                  src={'/images/arrow-right.svg'}
                  alt="arrow"
                  width={36}
                  height={36}
                  className={`accordion-arrow ${
                    activeIndex === id ? 'active' : ''
                  }`}
                />

                <div className="accordion-content2">
                  <Image
                    src={`${url}${item.icon.url}`}
                    alt="card"
                    width={55}
                    height={55}
                    className="accordion-icon"
                  />
                  <h3
                    className={`accordion-content2-h3-2 ${
                      activeIndex === id ? 'active' : ''
                    }`}
                  >
                    {item.title}
                  </h3>
                  {activeIndex === id && (
                    <>
                      <p
                        dangerouslySetInnerHTML={{ __html: item?.text }}
                        className={styles.how__text}
                      />
                      {item?.btn && (
                        <a
                          href={'#price'}
                          className={`${styles.how__btn} button`}
                        >
                          {item?.btn?.name}
                        </a>
                      )}

                      <div
                        className={`${styles.how__planPlus} ${
                          item?.planPlus ? '' : styles.hide
                        }`}
                      >
                        <Image
                          src={'/images/arrow-how.svg'}
                          alt="arrow"
                          width={49}
                          height={31}
                          className={styles.how__planPlusArrow}
                        />
                        <div
                          dangerouslySetInnerHTML={{ __html: item?.planPlus }}
                          className={styles.how__planPlusText}
                        />
                      </div>
                    </>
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

export default How;
