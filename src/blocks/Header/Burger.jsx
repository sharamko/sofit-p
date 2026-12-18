import Link from 'next/link';
import * as styles from './Header.module.scss';
import Image from 'next/image';
import strapiConfig from '@/strapiConfig';

const Burger = ({ data, active, setBurger }) => {
  const url = strapiConfig.api;
  return (
    <div className={`${styles.burger} ${active ? styles.burgerActive : ''}`}>
      <div className={styles.burger__content}>
        <div className={styles.burger__contentBlur}></div>
        <p>{data?.menuTitle}</p>
        <ul className={styles.burger__contentNav}>
          {data?.nav?.link?.map((item, id) => (
            <li key={id}>
              <Link href={`/${item.url}`} onClick={() => setBurger()}>
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
        <p>{data?.burgerContact}</p>
        <Link href={`mailto:${data?.email}`} className={styles.burger__email}>
          {data?.email}
        </Link>
        <ul className={styles.burger__contentSocials}>
          {data?.socials.map((item, id) => (
            <li key={id}>
              <Link
                rel="nofollow noopener noreferrer"
                target="_blank"
                href={`${item.url}`}
              >
                <Image
                  src={`${url}${item.icon.url}`}
                  alt="icon"
                  width={42}
                  height={42}
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Burger;
