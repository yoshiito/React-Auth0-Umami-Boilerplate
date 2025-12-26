import React, { CSSProperties } from 'react';
import { useAnalytics } from '../../../hooks/useAnalytics';
import { AnalyticsEventType } from '../../../analytics/events';

interface AlertProps {
  type?: 'success' | 'warning' | 'error' | 'info';
  children: React.ReactNode;
  dismissible?: boolean;
  onDismiss?: () => void;
}

export const Alert: React.FC<AlertProps> = ({
  type = 'info',
  children,
  dismissible = false,
  onDismiss,
}) => {
  const { trackEvent } = useAnalytics('Alert');

  const getBackgroundColor = (): string => {
    if (type === 'success') return 'var(--color-bg-success)';
    if (type === 'warning') return 'var(--color-bg-warning)';
    if (type === 'error') return 'var(--color-bg-error)';
    return 'var(--color-bg-secondary)';
  };

  const getTextColor = (): string => {
    if (type === 'success') return 'var(--color-text-success)';
    if (type === 'warning') return 'var(--color-text-warning)';
    if (type === 'error') return 'var(--color-text-error)';
    return 'var(--color-text-primary)';
  };

  const handleDismiss = () => {
    trackEvent(AnalyticsEventType.ALERT_DISMISSED, {
      alertType: type,
    });
    onDismiss?.();
  };

  const alertStyle: CSSProperties = {
    background: getBackgroundColor(),
    color: getTextColor(),
    padding: 'var(--space-md)',
    borderRadius: 'var(--radius-base)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontSize: 'var(--font-size-sm)',
  };

  const buttonStyle: CSSProperties = {
    background: 'transparent',
    border: 'none',
    color: getTextColor(),
    cursor: 'pointer',
    fontSize: 'var(--font-size-lg)',
    padding: '0',
    marginLeft: 'var(--space-md)',
  };

  return (
    <div style={alertStyle} role="alert">
      <div>{children}</div>
      {dismissible && (
        <button
          onClick={handleDismiss}
          style={buttonStyle}
          aria-label="Dismiss alert"
        >
          ×
        </button>
      )}
    </div>
  );
};
