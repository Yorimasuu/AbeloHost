import { RegisterOptions } from 'react-hook-form';

export const usernameValidationRules: RegisterOptions = {
  required: 'Username is required',
  minLength: {
    value: 3,
    message: 'Username must be at least 3 characters',
  },
  maxLength: {
    value: 20,
    message: 'Username must be at most 20 characters',
  },
  pattern: {
    value: /^[a-zA-Z0-9_]+$/,
    message: 'Only letters, numbers and underscores',
  },
};

export const passwordValidationRules: RegisterOptions = {
  required: 'Password is required',
  minLength: {
    value: 3,
    message: 'Password must be at least 3 characters',
  },
  maxLength: {
    value: 30,
    message: 'Password must be at most 30 characters',
  },
};
