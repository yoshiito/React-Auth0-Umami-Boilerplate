import React from 'react';
import { Button } from '../../atoms/Button';
import { useAuth } from '../../../hooks/useAuth';
import { useTranslation } from '../../../i18n/translations';
import { useAnalytics } from '../../../hooks/useAnalytics';
import { AnalyticsEventType } from '../../../analytics/events';

export const LoginButton: React.FC = () => {
  const { isAuthenticated, loginWithRedirect, logout, user } = useAuth();
  const { t } = useTranslation();
  const { trackEvent } = useAnalytics('LoginButton');

  const handleLogin = () => {
    trackEvent(AnalyticsEventType.LOGIN_INITIATED, {});
    loginWithRedirect();
  };

  const handleLogout = () => {
    trackEvent(AnalyticsEventType.LOGOUT_COMPLETED, {
      userId: user?.sub || 'unknown',
    });
    logout({ logoutParams: { returnTo: window.location.origin } });
  };

  if (isAuthenticated) {
    return (
      <Button variant="secondary" onClick={handleLogout}>
        {t('auth.logout')}
      </Button>
    );
  }

  return (
    <Button variant="primary" onClick={handleLogin}>
      {t('auth.login')}
    </Button>
  );
};
