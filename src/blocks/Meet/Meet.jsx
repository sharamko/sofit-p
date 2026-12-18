import Image from 'next/image';
import * as styles from './Meet.module.scss';
import strapiConfig from '@/strapiConfig';
import AnimatedSection from '@/lib/AnimatedSection';

const Meet = ({ data }) => {
  const url = strapiConfig.api;

  return (
    <section className={styles.meet}>
      <div className="container">
        <AnimatedSection className={styles.meet__wrap}>
          <h2
            dangerouslySetInnerHTML={{ __html: data?.title }}
            className={styles.meet__titleMob}
          />
          <div className={styles.meet__content}>
            <div className={styles.meet__contentLeft}>
              <div className={styles.meet__contentLeftImage}>
                {data?.photo?.url && (
                  <Image
                    src={`${url}${data?.photo?.url}`}
                    alt="image"
                    width={data?.photo?.width}
                    height={data?.photo?.height}
                  />
                )}
                <p>{data?.photoDescription}</p>
              </div>
              <Image
                src={'/images/hello.svg'}
                alt="image"
                width={60}
                height={60}
                className={styles.meet__contentLeftHello}
              />
              <h3 className={styles.meet__contentLeftName}>{data?.name}</h3>
            </div>
            <div className={styles.meet__contentRight}>
              <h2
                dangerouslySetInnerHTML={{ __html: data?.title }}
                className={styles.meet__title}
              />
              <ul className={styles.meet__contentRightList}>
                {data?.cards?.map((item, id) => (
                  <li key={id}>
                    <Image
                      src={`${url}${item?.img?.url}`}
                      alt="card"
                      width={item?.img?.width}
                      height={item?.img?.height}
                    />
                    <p>{item?.text}</p>
                  </li>
                ))}
              </ul>
              <h3 className={styles.meet__contentRightDescription}>
                {data?.description}
              </h3>
              <p className={styles.meet__contentRightText}>{data?.text}</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Meet;
