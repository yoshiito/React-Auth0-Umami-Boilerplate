import { useCallback } from 'react';
import { analytics } from '../services/analytics';
import { AnalyticsEventType } from '../analytics/events';

export function useAnalytics(componentName: string) {
  const trackEvent = useCallback(
    (
      eventType: AnalyticsEventType,
      properties: Record<string, string | number | boolean> = {}
    ) => {
      analytics.trackEvent({
        eventType,
        componentName,
        properties,
        timestamp: Date.now(),
      });
    },
    [componentName]
  );

  return { trackEvent };
}
