import React, { CSSProperties } from 'react';

interface InputProps {
  type?: string;
  name?: string;
  value?: string;
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  id?: string;
  'aria-invalid'?: boolean;
  'aria-describedby'?: string;
}

export const Input: React.FC<InputProps> = ({
  type = 'text',
  name,
  value,
  placeholder,
  disabled = false,
  error = false,
  onChange,
  onBlur,
  onFocus,
  id,
  'aria-invalid': ariaInvalid,
  'aria-describedby': ariaDescribedBy,
}) => {
  const style: CSSProperties = {
    display: 'block',
    width: '100%',
    background: 'var(--color-bg-primary)',
    border: error ? 'var(--border-control-error)' : 'var(--border-control-default)',
    color: 'var(--color-text-primary)',
    padding: 'var(--space-md)',
    borderRadius: 'var(--radius-base)',
    fontSize: 'var(--font-size-base)',
    transition: 'var(--transition-standard)',
    boxSizing: 'border-box',
    opacity: disabled ? 0.6 : 1,
  };

  return (
    <input
      id={id}
      name={name}
      type={type}
      value={value}
      placeholder={placeholder}
      disabled={disabled}
      onChange={onChange}
      onBlur={onBlur}
      onFocus={onFocus}
      style={style}
      aria-invalid={ariaInvalid}
      aria-describedby={ariaDescribedBy}
    />
  );
};
