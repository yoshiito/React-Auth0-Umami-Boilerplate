import React, { CSSProperties } from 'react';

interface HeadingProps {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
  color?: 'primary' | 'secondary' | 'tertiary';
}

export const Heading: React.FC<HeadingProps> = ({
  level,
  children,
  color = 'primary',
}) => {
  const Tag = `h${level}` as keyof JSX.IntrinsicElements;

  const getFontSize = (): string => {
    if (level === 1) return 'var(--font-size-3xl)';
    if (level === 2) return 'var(--font-size-2xl)';
    if (level === 3) return 'var(--font-size-xl)';
    if (level === 4) return 'var(--font-size-lg)';
    return 'var(--font-size-base)';
  };

  const getColor = (): string => {
    if (color === 'secondary') return 'var(--color-text-secondary)';
    if (color === 'tertiary') return 'var(--color-text-tertiary)';
    return 'var(--color-text-primary)';
  };

  const style: CSSProperties = {
    fontSize: getFontSize(),
    fontWeight: 'var(--font-weight-bold)',
    lineHeight: 'var(--line-height-tight)',
    color: getColor(),
    margin: 0,
  };

  return <Tag style={style}>{children}</Tag>;
};
