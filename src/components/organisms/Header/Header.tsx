import React, { CSSProperties } from 'react';
import { Heading } from '../../atoms/Typography';
import { LoginButton } from '../../molecules/LoginButton';
import { useAuth } from '../../../hooks/useAuth';
import { useTranslation } from '../../../i18n/translations';

export const Header: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const { t } = useTranslation();

  const headerStyle: CSSProperties = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 'var(--space-lg)',
    background: 'var(--color-bg-primary)',
    borderBottom: '1px solid var(--color-border-light)',
    height: 'var(--layout-header-height)',
    boxSizing: 'border-box',
  };

  const navStyle: CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    gap: 'var(--space-lg)',
  };

  const userInfoStyle: CSSProperties = {
    color: 'var(--color-text-secondary)',
    fontSize: 'var(--font-size-sm)',
    marginRight: 'var(--space-md)',
  };

  return (
    <header style={headerStyle}>
      <Heading level={4}>{t('pages.home.title')}</Heading>
      <nav style={navStyle}>
        {isAuthenticated && user && (
          <div style={userInfoStyle}>
            {t('auth.welcome', { name: user.name || user.email || 'User' })}
          </div>
        )}
        <LoginButton />
      </nav>
    </header>
  );
};
