import React, { FC, InputHTMLAttributes, memo, TextareaHTMLAttributes } from 'react';

import { Controller, ControllerProps } from 'react-hook-form';

import classes from './HookFormInput.module.scss';
import { useHookFormInput } from './hooks/useHookFormInput';

interface InputProps {
  registerName: string;
  heading?: string;
  isTextArea?: boolean;
  areaRows?: number;
  isNumbers?: boolean;
  rules?: ControllerProps['rules'];
  validateOn?: 'blur' | 'change' | 'submit' | 'all';
  onBlur?: (e: React.FocusEvent) => void;
  tipText?: string;
  sendValueCallBack?: (registerName: string) => void;
  defaultValue?: string;
}

type HookFormInputProps = InputProps &
  Omit<InputHTMLAttributes<HTMLInputElement>, 'name' | 'onChange' | 'onBlur'> &
  Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'name' | 'onChange' | 'onBlur'>;

const HookFormInput: FC<HookFormInputProps> = memo(function HookFormInput({
  registerName,
  heading,
  isNumbers = false,
  className = '',
  rules,
  validateOn = 'blur',
  onBlur,
  sendValueCallBack,
  defaultValue,
  required,
  maxLength,
  disabled,
  ...props
}) {
  const { control, getFormattedValue, handleInputChange, handleBlur } = useHookFormInput({
    registerName,
    isNumbers,
    rules,
    validateOn,
    onBlur,
    sendValueCallBack,
    maxLength,
  });

  return (
    <Controller
      name={registerName}
      control={control}
      rules={rules}
      defaultValue={defaultValue}
      render={({ field, fieldState }) => {
        const { onChange, onBlur: onBlurField, value, ref } = field;
        const error = fieldState.error;
        const inputClass = `${className} ${error ? 'input_error' : 'input'}`.trim();

        const commonProps = {
          value: getFormattedValue(value),
          onChange: (e: React.ChangeEvent<HTMLInputElement>) => handleInputChange(e, onChange),
          onBlur: (e: React.FocusEvent) => handleBlur(e, onBlurField),
          ref,
          ...props,
          className: inputClass,
          disabled,
        };

        const headingClass = disabled ? `${classes.heading} ${classes.heading_disabled}` : classes.heading;

        return (
          <div className={classes.main_container}>
            {heading && required ? (
              <span>
                <span className={headingClass}>{heading}</span>
                <span className={headingClass} style={{ color: 'red' }}>
                  {' *'}
                </span>
              </span>
            ) : (
              <p className={headingClass}>{heading}</p>
            )}
            <input
              {...(commonProps as InputHTMLAttributes<HTMLInputElement>)}
              type={isNumbers ? 'text' : props.type}
              className={error ? classes.input_error : classes.base_input}
              maxLength={maxLength}
            />
            {error?.message && <span className={classes.error_text}>{error.message}</span>}
          </div>
        );
      }}
    />
  );
});

HookFormInput.displayName = 'HookFormInput';

export default HookFormInput;
