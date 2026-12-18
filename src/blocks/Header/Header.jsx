import { getData } from '@/lib/getData';
import * as styles from './Header.module.scss';
import Link from 'next/link';
import Image from 'next/image';
import Burger from './Burger';
import HeaderContacts from './HeaderContacts';

const Header = async () => {
  const document = await getData('en', 'header');
  if (!document) {
    return null;
  }

  return (
    <header className={styles.header}>
      <div className={styles.header__content}>
        <Link href={'/'} className={styles.header__logo}>
          <Image src={'/images/logo.svg'} alt="logo" width={59} height={49} />
        </Link>

        <nav className={styles.header__nav}>
          <ul className={styles.header__navList}>
            {document?.data?.nav?.link?.map((item, id) => (
              <li key={id}>
                <Link href={`/${item.url}`}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <HeaderContacts data={document.data} />
      </div>
    </header>
  );
};

export default Header;
