import { getData } from '@/lib/getData';
import React from 'react';
import * as styles from './Footer.module.scss';
import Link from 'next/link';
import Image from 'next/image';
import strapiConfig from '@/strapiConfig';

const Footer = async () => {
  const document = await getData('en', 'footer');
  if (!document || document === 'error') {
    return null;
  }

  const url = strapiConfig.api;

  return (
    <footer className={styles.footer}>
      <div className="container footer">
        <div className={styles.footer__wrap}>
          <div className={styles.footer__wrapTop}>
            <Link href={'/'} className={styles.footer__logo}>
              <Image
                src={'/images/footer-logo.svg'}
                alt="logo"
                width={92}
                height={77}
              />
            </Link>
            <div className={styles.footer__wrapTopCenter}>
              <ul className={styles.footer__wrapTopNav}>
                {document?.data?.nav?.link?.map((item, id) => (
                  <li key={id}>
                    <Link href={`/${item?.url}`}>{item?.name}</Link>
                  </li>
                ))}
              </ul>
              <Link
                className={styles.footer__wrapTopEmail}
                href={`mailto:${document?.data?.email}`}
              >
                {document?.data?.email}
              </Link>
            </div>
            <ul className={styles.footer__wrapTopSocials}>
              {document?.data?.socials?.map((item, id) => (
                <li key={id}>
                  <Link
                    target="_blank"
                    rel="nofollow noopener noreferrer"
                    href={`${item?.url}`}
                  >
                    <Image
                      src={`${url}${item?.icon?.url}`}
                      alt="icon"
                      width={36}
                      height={30}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className={styles.footer__wrapBottom}>
          <ul className={styles.footer__wrapBottomLinks}>
            {document?.data?.bottomLinks?.map((item, id) => (
              <li key={id}>
                <Link href={`/docs/${item?.url}`}>{item?.name}</Link>
              </li>
            ))}
          </ul>
          <a
            href={document?.data?.develop?.url}
            className={styles.footer__powered}
            target="_blank"
          >
            {document?.data?.develop?.name}{' '}
            {document?.data?.develop?.icon?.url && (
              <Image
                width={64}
                height={20}
                alt="Design & code by Web&Tori"
                src={`${url}${document?.data?.develop?.icon?.url}`}
              />
            )}
          </a>
          <p className={styles.footer__wrapBottomCopy}>
            {document?.data?.copy}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
