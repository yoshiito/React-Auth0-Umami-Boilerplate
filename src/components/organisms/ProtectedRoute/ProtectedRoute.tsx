import React from 'react';
import { useAuth } from '../../../hooks/useAuth';
import { useTranslation } from '../../../i18n/translations';
import { Spinner } from '../../atoms/Spinner';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();
  const { t } = useTranslation();

  if (isLoading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        flexDirection: 'column',
        gap: 'var(--space-md)',
      }}>
        <Spinner size="lg" />
        <div style={{ color: 'var(--color-text-secondary)' }}>
          {t('common.status.loading')}
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        color: 'var(--color-text-primary)',
        padding: 'var(--space-lg)',
      }}>
        {t('auth.requiresAuth')}
      </div>
    );
  }

  return <>{children}</>;
};
