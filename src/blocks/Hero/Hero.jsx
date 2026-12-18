'use client';

import Image from 'next/image';
import * as styles from './Hero.module.scss';
import strapiConfig from '@/strapiConfig';
import { useState } from 'react';
import Modal from '@/components/Modal/ModalVideo';

const Hero = ({ data }) => {
  const url = strapiConfig.api;
  const [modalVideoUrl, setModalVideoUrl] = useState(null);

  const openModal = (videoUrl) => {
    setModalVideoUrl(videoUrl);
    document.documentElement.classList.add('no-scroll');
  };

  const closeModal = () => {
    setModalVideoUrl(null);
    document.documentElement.classList.remove('no-scroll');
  };

  return (
    <section className={styles.hero}>
      <div className={styles.hero__decor}>
        <Image
          priority
          src={'/images/plate.png'}
          alt="decor"
          width={512}
          height={831}
        />
      </div>
      <div className={styles.hero__blur}>
        <Image src={'/images/blur.png'} alt="decor" width={1440} height={200} />
      </div>
      <div className="container">
        <div className={styles.hero__content}>
          <Image
            priority
            src={'/images/leaves.png'}
            alt="leaves"
            width={245}
            height={219}
            className={styles.hero__leaves}
          />
          <div className={styles.hero__contentPhoto}>
            {data?.coachPhoto?.url && (
              <Image
                src={`${url}${data?.coachPhoto?.url}`}
                alt="coachPhoto"
                width={data?.coachPhoto?.width}
                height={data?.coachPhoto?.height}
              />
            )}
            <p dangerouslySetInnerHTML={{ __html: data?.pretitle }} />
          </div>
          <h1
            dangerouslySetInnerHTML={{ __html: data?.title }}
            className={styles.hero__title}
          />
          <p
            dangerouslySetInnerHTML={{ __html: data?.subtitle }}
            className={styles.hero__subtitle}
          />
          <Image
            src={'/images/decor-mob.png'}
            alt="line"
            width={336}
            height={211}
            className={styles.hero__decorMob}
          />
          <ul className={styles.hero__list}>
            {data?.cards?.map((item, id) => (
              <li key={id}>
                <Image
                  src={`${url}${item?.img?.url}`}
                  alt="card"
                  width={item?.img?.width}
                  height={item?.img?.height}
                />
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
          <div className={styles.hero__buttons}>
            <div className={styles.hero__arrow}>
              <p>{data?.btnDescription}</p>
              <Image
                src={'/images/arrow.svg'}
                alt="icon"
                width={35}
                height={29}
              />
            </div>
            <a href={'#price'} className={styles.hero__button}>
              {data?.btn1?.name}
              <div className={styles.hero__buttonSpan}>
                <Image
                  src={'/images/btn1.svg'}
                  alt="icon"
                  width={24}
                  height={24}
                />
              </div>
            </a>
            <button
              onClick={() => openModal(data?.video.url)}
              className={styles.hero__button2}
            >
              {data?.btn2?.name}
              <div className={styles.hero__button2Span}>
                <Image
                  src={'/images/btn2.svg'}
                  alt="icon"
                  width={14}
                  height={14}
                />
              </div>
            </button>
          </div>
        </div>
      </div>
      <Modal videoUrl={modalVideoUrl} onClose={closeModal} />
    </section>
  );
};

export default Hero;
