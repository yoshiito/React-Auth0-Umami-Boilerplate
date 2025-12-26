import React, { CSSProperties } from 'react';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
}

export const Spinner: React.FC<SpinnerProps> = ({ size = 'md' }) => {
  const getSize = (): string => {
    if (size === 'sm') return 'var(--size-sm)';
    if (size === 'lg') return 'var(--size-lg)';
    return 'var(--size-base)';
  };

  const containerStyle: CSSProperties = {
    width: getSize(),
    height: getSize(),
    border: `var(--border-width-thick) solid var(--color-border-light)`,
    borderTop: `var(--border-width-thick) solid var(--color-interactive-primary)`,
    borderRadius: 'var(--radius-full)',
    animation: 'spin 1s linear infinite',
  };

  return (
    <>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
      <div style={containerStyle} role="status" aria-label="Loading" />
    </>
  );
};
