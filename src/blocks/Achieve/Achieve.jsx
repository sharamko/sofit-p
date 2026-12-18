import Image from 'next/image';
import * as styles from './Achieve.module.scss';
import AnimatedSection from '@/lib/AnimatedSection';

const Achieve = ({ data }) => {
  return (
    <section className={styles.achieve}>
      <div className="container">
        <AnimatedSection className={styles.achieve__wrap}>
          <h2
            dangerouslySetInnerHTML={{ __html: data?.title }}
            className={styles.achieve__title}
          />
          <ul className={styles.achieve__list}>
            {data?.cards?.map((item, id) => (
              <li key={id} className={styles.achieve__listItem}>
                <div className={styles.achieve__bg}></div>
                {id === 0 && (
                  <Image
                    src={'/images/ach1.png'}
                    alt="card"
                    width={330}
                    height={531}
                    className={styles.achieve__bgImg}
                  />
                )}
                {id === 2 && (
                  <Image
                    src={'/images/ach2.png'}
                    alt="card"
                    width={330}
                    height={531}
                    className={styles.achieve__bgImg}
                  />
                )}
                {id === 3 && (
                  <Image
                    src={'/images/ach3.png'}
                    alt="card"
                    width={327}
                    height={305}
                    className={styles.achieve__cardImg}
                  />
                )}
                <p className={styles.achieve__listItemNumber}>{item?.number}</p>
                <h3 className={styles.achieve__listItemTitle}>{item?.title}</h3>
                <p className={styles.achieve__listItemText}>{item?.text}</p>
                {item?.words?.length > 0 && (
                  <div className={styles.achieve__words}>
                    {item?.words?.map((word, wordId) => (
                      <p key={wordId}>{word?.text}</p>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </AnimatedSection>
      </div>
    </section>
  );
};

export default Achieve;
