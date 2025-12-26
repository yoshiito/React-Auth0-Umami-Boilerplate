import React, { useState, useRef, CSSProperties } from 'react';
import { useAnalytics } from '../../../hooks/useAnalytics';
import { AnalyticsEventType } from '../../../analytics/events';
import { FormField } from '../../molecules/FormField';
import { Button } from '../../atoms/Button';
import { useTranslation } from '../../../i18n/translations';

interface FormFieldConfig {
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  validation?: (value: string) => string | null;
}

interface FormProps {
  name: string;
  fields: FormFieldConfig[];
  onSuccess?: (data: Record<string, string>) => void;
  onError?: (error: string) => void;
}

export const Form: React.FC<FormProps> = ({ name, fields, onSuccess, onError }) => {
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { trackEvent } = useAnalytics('Form');
  const { t } = useTranslation();
  const startTime = useRef(Date.now());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const completionTime = Date.now() - startTime.current;

      trackEvent(AnalyticsEventType.FORM_SUBMITTED, {
        formName: name,
        fieldsCount: fields.length,
        completionTime,
      });

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));

      onSuccess?.(formData);

      trackEvent(AnalyticsEventType.WORKFLOW_COMPLETED, {
        workflowName: `${name}_submission`,
        stepsCompleted: fields.length,
      });
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Unknown error';
      onError?.(errorMsg);

      trackEvent(AnalyticsEventType.WORKFLOW_ABANDONED, {
        workflowName: `${name}_submission`,
        errorMessage: errorMsg,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formStyle: CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    gap: 'var(--space-md)',
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      {fields.map((field) => (
        <FormField
          key={field.name}
          name={field.name}
          label={field.label}
          type={field.type}
          required={field.required}
          validation={field.validation}
          onChange={(value) => setFormData(prev => ({ ...prev, [field.name]: value }))}
        />
      ))}

      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? t('common.status.loading') : t('common.buttons.submit')}
      </Button>
    </form>
  );
};
