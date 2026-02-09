'use client';

import { FC } from 'react';

import { useAuthStore } from '@/store/auth';

import { formatFullDate } from '@/shared/lib';

import classes from './Footer.module.scss';

const Footer: FC = () => {
  const { isAuth, user } = useAuthStore();

  return (
    <footer className={classes.footer}>
      <h4 className={classes.date}>© {formatFullDate()}</h4>
      <p className={classes.text}>
        {isAuth && user && <span className={classes.userInfo}> • Logged as {user?.email}</span>}
      </p>
    </footer>
  );
};

export default Footer;
