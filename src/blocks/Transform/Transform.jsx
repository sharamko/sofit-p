'use client';

import Image from 'next/image';
import * as styles from './Transform.module.scss';
import strapiConfig from '@/strapiConfig';
import IconDown from './IconDown';
import { useState } from 'react';
import AnimatedSection from '@/lib/AnimatedSection';

const Transform = ({ data }) => {
  const [activeTab, setActiveTab] = useState(0);

  const url = strapiConfig.api;

  const handleTabClick = (index) => {
    setActiveTab(index);
  };

  return (
    <section id="transform" className={styles.transform}>
      <div className="container">
        <AnimatedSection className={styles.transform__wrap}>
          <h2
            dangerouslySetInnerHTML={{ __html: data?.title }}
            className={styles.transform__title}
          />
          <div className={styles.transform__tabsHeader}>
            {data?.tabs?.map((item, id) => (
              <div
                key={id}
                onClick={() => handleTabClick(id)}
                className={`${styles.transform__tabsHeaderBtn} ${
                  activeTab === id ? styles.transform__tabsHeaderBtnActive : ''
                }`}
              >
                <div className={styles.transform__tabsHeaderBtnText}>
                  <p>{item?.week}</p>
                  <h3>{item?.title}</h3>
                </div>
                <IconDown />
              </div>
            ))}
          </div>

          <div className={`${styles.transform__cards}`}>
            {data?.tabs?.map((item, id) => (
              <div
                key={id}
                className={`${styles.transform__card} ${
                  id === activeTab ? styles.active : ''
                }`}
              >
                <div className={styles.transform__cardLeft}>
                  <div className={styles.transform__cardLeftDecor}></div>
                  <div className={styles.transform__cardLeftTitleBox}>
                    <h3>{item?.title}</h3>
                    <p>
                      <Image
                        src={'/images/lessons.svg'}
                        alt="arrow"
                        width={20}
                        height={20}
                      />
                      {item?.lessonsCount}
                    </p>
                  </div>
                  <ul className={styles.transform__cardLeftList}>
                    {item?.items?.map((item, id) => (
                      <li key={id}>
                        <Image
                          src={'/images/listIcon.svg'}
                          alt="arrow"
                          width={16}
                          height={16}
                        />
                        {item?.text}
                      </li>
                    ))}
                  </ul>
                  <a href={'#price'} className={styles.transform__button}>
                    {item?.btn?.name}
                    <div className={styles.transform__buttonSpan}>
                      <Image
                        src={'/images/btn1.svg'}
                        alt="icon"
                        width={24}
                        height={24}
                      />
                    </div>
                  </a>
                </div>
                <div className={styles.transform__cardRight}>
                  <div>
                    <h3>{item?.titleRight}</h3>
                    <p
                      dangerouslySetInnerHTML={{ __html: item?.text }}
                      className={styles.transform__cardRightText}
                    />
                  </div>
                  <div className={styles.transform__cardRightListBox}>
                    {item?.rightBottom?.text1 && (
                      <p className={styles.transform__cardRightListTextItem}>
                        {item?.rightBottom?.text1}
                      </p>
                    )}
                    <div className={styles.transform__cardRightList}>
                      <Image
                        src={`${url}${item?.rightBottom?.icon?.url}`}
                        alt="icon"
                        width={item?.rightBottom?.icon?.width}
                        height={item?.rightBottom?.icon?.height}
                      />
                      <p className={styles.transform__cardRightListTextItem}>
                        {item?.rightBottom?.text2}
                      </p>
                    </div>
                  </div>
                  <div className={styles.transform__cardRightDecor}>
                    <Image
                      src={`${url}${item.imgWeek.url}`}
                      alt="decor"
                      width={item?.imgWeek?.width}
                      height={item?.imgWeek?.height}
                    />
                  </div>
                </div>
                <a
                  href="#price"
                  className={`${styles.transform__buttonMob} button`}
                >
                  {item?.btn?.name}
                  <div className={styles.transform__buttonSpan}>
                    <Image
                      src={'/images/btn1.svg'}
                      alt="icon"
                      width={24}
                      height={24}
                    />
                  </div>
                </a>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Transform;
