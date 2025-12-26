export const AnalyticsEventType = {
  // Auth Events
  LOGIN_INITIATED: 'login_initiated',
  LOGIN_COMPLETED: 'login_completed',
  LOGOUT_COMPLETED: 'logout_completed',

  // Form Events (Molecule Level)
  FORM_FIELD_VALIDATED: 'form_field_validated',
  FORM_FIELD_ERROR: 'form_field_error',
  FORM_SUBMITTED: 'form_submitted',

  // User Interaction Events (Molecule Level)
  BUTTON_CLICKED: 'button_clicked',
  MODAL_OPENED: 'modal_opened',
  MODAL_CLOSED: 'modal_closed',
  ALERT_DISMISSED: 'alert_dismissed',
  TAB_SELECTED: 'tab_selected',

  // Workflow Events (Organism + Page Level)
  WORKFLOW_COMPLETED: 'workflow_completed',
  WORKFLOW_ABANDONED: 'workflow_abandoned',
  FEATURE_USED: 'feature_used',
  PAGE_VIEW: 'page_view',
} as const;

export type AnalyticsEventType = typeof AnalyticsEventType[keyof typeof AnalyticsEventType];

export interface AnalyticsEventPayload {
  eventType: AnalyticsEventType;
  componentName: string;
  properties: Record<string, string | number | boolean>;
  timestamp?: number;
}
