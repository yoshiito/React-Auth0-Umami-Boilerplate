import React, { CSSProperties, ReactNode } from 'react';

interface AuthLayoutProps {
  children: ReactNode;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  const containerStyle: CSSProperties = {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'var(--color-bg-secondary)',
    padding: 'var(--space-lg)',
  };

  const cardStyle: CSSProperties = {
    maxWidth: 'var(--layout-content-small)',
    width: '100%',
  };

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>{children}</div>
    </div>
  );
};
