import React, { CSSProperties, ReactNode } from 'react';
import { Header } from '../../organisms/Header';

interface PageLayoutProps {
  children: ReactNode;
}

export const PageLayout: React.FC<PageLayoutProps> = ({ children }) => {
  const containerStyle: CSSProperties = {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
  };

  const mainStyle: CSSProperties = {
    flex: 1,
    maxWidth: 'var(--layout-content-max)',
    width: '100%',
    margin: '0 auto',
    padding: 'var(--space-xl)',
  };

  return (
    <div style={containerStyle}>
      <Header />
      <main style={mainStyle}>{children}</main>
    </div>
  );
};
