'use client';

import * as styles from './Header.module.scss';
import Burger from './Burger';
import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const HeaderContacts = ({ data }) => {
  const [burger, setBurger] = useState(false);

  const handleBurger = () => {
    setBurger(!burger);
    document.documentElement.classList.toggle('no-scroll');
  };

  return (
    <div className={styles.header__contacts}>
      <Link href={`mailto:${data?.email}`} className={styles.header__email}>
        <Image src={'/images/mail.svg'} alt="email" width={38} height={38} />
        {data?.email}
      </Link>
      <Link href={'/#price'} className={styles.header__button}>
        {data?.btn?.name}
      </Link>
      <button
        className={burger ? styles.header__burgerActive : styles.header__burger}
        onClick={handleBurger}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <Burger data={data} active={burger} setBurger={handleBurger} />
    </div>
  );
};

export default HeaderContacts;
