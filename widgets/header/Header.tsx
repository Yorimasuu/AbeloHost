'use client';

import { FC } from 'react';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

import { paths } from '@/config/paths';

import { useAuthStore } from '@/store/auth';

import BaseButton from '@/shared/ui/BaseButton/BaseButton';

import classes from './Header.module.scss';

const Header: FC = () => {
  const router = useRouter();
  const { isAuth, clearAuth, user } = useAuthStore();

  return (
    <header className={classes.header}>
      <div className={classes.content}>
        <Link href="/" className={classes.logoLink}>
          Abelohost Shop
        </Link>

        <div className={classes.nav}>
          {isAuth ? (
            <>
              <div className={classes.userInfo}>
                <p className={classes.userName}>
                  {user?.firstName} {user?.lastName}
                </p>
              </div>
              <BaseButton
                onClick={() => {
                  clearAuth();
                  router.push('/');
                }}
                aria-label="Logout"
              >
                Logout
              </BaseButton>
            </>
          ) : (
            <BaseButton onClick={() => router.push(paths.Authorization)}>Login</BaseButton>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
