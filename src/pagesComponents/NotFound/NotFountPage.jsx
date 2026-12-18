import Link from 'next/link';
import * as styles from './NotFound.module.scss';
import Image from 'next/image';
import { sheetSender } from '@/lib/sender/sheetSender';

const NotFountPage = ({ data }) => {
  return (
    <main>
      <section className={styles.notFound}>
        <div className="container">
          <div className={styles.notFound__content}>
            <div className={styles.notFound__decor}>
              <p>4</p>
              <div className={styles.notFound__decorImg}>
                <Image
                  src={'/images/404-1.png'}
                  alt="plate"
                  width={296}
                  height={346}
                  className={styles.notFound__decorImg1}
                  priority
                />
                <Image
                  src={'/images/404-2.png'}
                  alt="plate"
                  width={167}
                  height={90}
                  className={styles.notFound__decorImg2}
                  priority
                />
                <Image
                  src={'/images/404-3.png'}
                  alt="plate"
                  width={87}
                  height={47}
                  className={styles.notFound__decorImg3}
                  priority
                />
              </div>
              <p>4</p>
            </div>
            <h1
              className={styles.notFound__title}
              dangerouslySetInnerHTML={{ __html: data?.title }}
            />
            <p className={styles.notFound__subtitle}>{data?.subtitle}</p>
            <Link href="/" className={`${styles.notFound__btn} button`}>
              {data?.btn?.name}
              <div className={styles.hero__buttonSpan}>
                <Image
                  src={'/images/btn1.svg'}
                  alt="icon"
                  width={24}
                  height={24}
                />
              </div>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default NotFountPage;
