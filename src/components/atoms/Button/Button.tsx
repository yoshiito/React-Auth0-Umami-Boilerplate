import React, { CSSProperties } from 'react';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
  'aria-label'?: string;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  disabled = false,
  onClick,
  children,
  type = 'button',
  'aria-label': ariaLabel,
}) => {
  const getBackgroundColor = (): string => {
    if (variant === 'primary') return 'var(--color-interactive-primary)';
    if (variant === 'secondary') return 'var(--color-bg-secondary)';
    return 'transparent';
  };

  const getTextColor = (): string => {
    return variant === 'primary' ? 'var(--color-text-inverse)' : 'var(--color-text-primary)';
  };

  const getPadding = (): string => {
    if (size === 'sm') return 'var(--space-sm) var(--space-md)';
    if (size === 'lg') return 'var(--space-lg) var(--space-xl)';
    return 'var(--space-md) var(--space-lg)';
  };

  const getFontSize = (): string => {
    if (size === 'sm') return 'var(--font-size-sm)';
    if (size === 'lg') return 'var(--font-size-lg)';
    return 'var(--font-size-base)';
  };

  const style: CSSProperties = {
    padding: getPadding(),
    background: getBackgroundColor(),
    color: getTextColor(),
    border: variant === 'secondary' ? 'var(--border-control-default)' : 'none',
    borderRadius: 'var(--radius-base)',
    fontSize: getFontSize(),
    fontWeight: 'var(--font-weight-medium)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'all var(--transition-standard)',
  };

  return (
    <button
      style={style}
      disabled={disabled}
      onClick={onClick}
      type={type}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
};
