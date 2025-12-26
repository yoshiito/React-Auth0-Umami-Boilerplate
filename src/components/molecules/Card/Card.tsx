import React, { CSSProperties, ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  header?: ReactNode;
  footer?: ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, header, footer }) => {
  const cardStyle: CSSProperties = {
    background: 'var(--color-bg-primary)',
    border: '1px solid var(--color-border-light)',
    borderRadius: 'var(--radius-lg)',
    boxShadow: 'var(--shadow-sm)',
    overflow: 'hidden',
  };

  const headerStyle: CSSProperties = {
    padding: 'var(--space-lg)',
    borderBottom: '1px solid var(--color-border-light)',
  };

  const bodyStyle: CSSProperties = {
    padding: 'var(--space-lg)',
  };

  const footerStyle: CSSProperties = {
    padding: 'var(--space-lg)',
    borderTop: '1px solid var(--color-border-light)',
    background: 'var(--color-bg-secondary)',
  };

  return (
    <div style={cardStyle}>
      {header && <div style={headerStyle}>{header}</div>}
      <div style={bodyStyle}>{children}</div>
      {footer && <div style={footerStyle}>{footer}</div>}
    </div>
  );
};
