import React, { CSSProperties } from 'react';

interface ParagraphProps {
  children: React.ReactNode;
  size?: 'sm' | 'base' | 'lg';
  color?: 'primary' | 'secondary' | 'tertiary';
}

export const Paragraph: React.FC<ParagraphProps> = ({
  children,
  size = 'base',
  color = 'primary',
}) => {
  const getFontSize = (): string => {
    if (size === 'sm') return 'var(--font-size-sm)';
    if (size === 'lg') return 'var(--font-size-lg)';
    return 'var(--font-size-base)';
  };

  const getColor = (): string => {
    if (color === 'secondary') return 'var(--color-text-secondary)';
    if (color === 'tertiary') return 'var(--color-text-tertiary)';
    return 'var(--color-text-primary)';
  };

  const style: CSSProperties = {
    fontSize: getFontSize(),
    fontWeight: 'var(--font-weight-regular)',
    lineHeight: 'var(--line-height-normal)',
    color: getColor(),
    margin: 0,
  };

  return <p style={style}>{children}</p>;
};
