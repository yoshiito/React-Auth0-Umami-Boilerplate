import { AnalyticsEventPayload } from '../analytics/events';

export class AnalyticsService {
  private static instance: AnalyticsService;

  private constructor() {}

  static getInstance(): AnalyticsService {
    if (!AnalyticsService.instance) {
      AnalyticsService.instance = new AnalyticsService();
    }
    return AnalyticsService.instance;
  }

  trackEvent(payload: AnalyticsEventPayload) {
    console.log('[Analytics]', payload);

    if (typeof window !== 'undefined' && window.umami) {
      const params = {
        component: payload.componentName,
        ...payload.properties,
      };

      window.umami.track(payload.eventType, params);
    }
  }
}

export const analytics = AnalyticsService.getInstance();
