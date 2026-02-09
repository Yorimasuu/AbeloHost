'use client';

import { ControllerProps, useFormContext } from 'react-hook-form';

import { useCallback, useRef } from 'react';

interface UseHookFormInputProps {
  registerName: string;
  isNumbers?: boolean;
  rules?: ControllerProps['rules'];
  validateOn?: 'blur' | 'change' | 'all' | 'submit';
  onBlur?: (e: React.FocusEvent) => void;
  sendValueCallBack?: (registerName: string) => void;
  linkedFields?: string[];
  maxLength?: number;
}

export const useHookFormInput = ({
  registerName,
  isNumbers = false,
  rules,
  validateOn = 'blur',
  onBlur,
  sendValueCallBack,
  linkedFields,
  maxLength,
}: UseHookFormInputProps) => {
  const { control, trigger, setValue, getValues } = useFormContext();
  const previousValue = useRef<string | null>(null);

  const formatNumberWithSpaces = useCallback((value: string) => {
    return value.replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }, []);

  const getFormattedValue = useCallback(
    (value: string) => {
      return isNumbers ? formatNumberWithSpaces(value || '') : (value ?? '');
    },
    [isNumbers, formatNumberWithSpaces]
  );

  const handleChange = useCallback(
    (value: string) => {
      if (validateOn === 'change' || validateOn === 'all') {
        trigger(registerName);
      }
    },
    [registerName, trigger, validateOn]
  );

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>, onChange: (value: unknown) => void) => {
      if (isNumbers) {
        const rawValue = e.target.value.replace(/\s/g, '');
        if (!/^\d*$/.test(rawValue)) return;

        const limitedValue = maxLength ? rawValue.slice(0, maxLength) : rawValue;

        onChange(limitedValue);
        handleChange(limitedValue);
        setValue(registerName, limitedValue);
      } else {
        let value = e.target.value;

        if (maxLength && value.length > maxLength) {
          value = value.slice(0, maxLength);
        }

        onChange(value);
        handleChange(value);
        setValue(registerName, value);
      }
    },
    [isNumbers, handleChange, registerName, setValue, maxLength]
  );

  const handleBlur = async (e: React.FocusEvent, onBlurField: () => void) => {
    onBlurField();
    onBlur?.(e);

    const currentValue = getValues(registerName);

    if (currentValue !== previousValue.current) {
      previousValue.current = currentValue;

      if (validateOn === 'blur' || validateOn === 'all') {
        const fieldsToValidate = [registerName, ...(linkedFields || [])];
        await trigger(fieldsToValidate);
      }

      if (sendValueCallBack) {
        if (linkedFields) {
          for (const field of linkedFields) {
            sendValueCallBack(field);
          }
        }
        sendValueCallBack(registerName);
      }
    }
  };

  return {
    control,
    getFormattedValue,
    handleInputChange,
    handleBlur,
    rules,
  };
};
