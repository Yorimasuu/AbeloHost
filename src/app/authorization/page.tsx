'use client';

import { passwordValidationRules, usernameValidationRules } from '@/features/auth/constants/validationRules';
import { useLoginForm } from '@/features/auth/model/useLoginForm';
import { FormProvider } from 'react-hook-form';

import { BaseButtonVariants } from '@/shared/constants/buttons';
import BaseButton from '@/shared/ui/BaseButton/BaseButton';
import HookFormInput from '@/shared/ui/HookFormInput/HookFormInput';

import classes from './page.module.scss';

const LoginPage = () => {
  const { methods, onSubmit, isSubmitting, errors } = useLoginForm();

  return (
    <div className={classes.loginPage}>
      <div className={classes.container}>
        <div className={classes.card}>
          <div className={classes.header}>
            <h1 className={classes.title}>Login</h1>
            <p className={classes.subtitle}>Enter your credentials to access your account</p>
          </div>

          <FormProvider {...methods}>
            <form onSubmit={onSubmit} className={classes.content}>
              {errors.root?.serverError && <div className={classes.serverError}>{errors.root.serverError.message}</div>}

              <HookFormInput
                registerName="username"
                heading="Username"
                placeholder="Enter your username"
                required
                rules={usernameValidationRules}
                validateOn="all"
                disabled={isSubmitting}
              />

              <HookFormInput
                registerName="password"
                heading="Password"
                type="password"
                placeholder="Enter your password"
                required
                rules={passwordValidationRules}
                validateOn="all"
                disabled={isSubmitting}
              />

              <BaseButton
                type="submit"
                variant={BaseButtonVariants.Grey}
                className={classes.submitButton}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Logging in...' : 'Login'}
              </BaseButton>
            </form>
          </FormProvider>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
