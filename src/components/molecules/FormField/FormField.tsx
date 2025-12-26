import React, { useState, CSSProperties } from 'react';
import { Input } from '../../atoms/Input';
import { useAnalytics } from '../../../hooks/useAnalytics';
import { AnalyticsEventType } from '../../../analytics/events';

interface FormFieldProps {
  name: string;
  label: string;
  type?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  validation?: (value: string) => string | null;
  onChange?: (value: string) => void;
  value?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  name,
  label,
  type = 'text',
  error,
  hint,
  required,
  validation,
  onChange,
  value: externalValue,
}) => {
  const [value, setValue] = useState(externalValue || '');
  const [localError, setLocalError] = useState<string | null>(error || null);
  const { trackEvent } = useAnalytics('FormField');

  const handleBlur = () => {
    if (validation) {
      const validationError = validation(value);
      setLocalError(validationError);

      if (validationError) {
        trackEvent(AnalyticsEventType.FORM_FIELD_ERROR, {
          fieldName: name,
          errorType: validationError,
        });
      } else {
        trackEvent(AnalyticsEventType.FORM_FIELD_VALIDATED, {
          fieldName: name,
        });
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setValue(newValue);
    setLocalError(null);
    onChange?.(newValue);
  };

  const labelStyle: CSSProperties = {
    display: 'block',
    color: 'var(--color-text-primary)',
    fontSize: 'var(--font-size-sm)',
    fontWeight: 'var(--font-weight-medium)',
    marginBottom: 'var(--space-sm)',
  };

  const hintStyle: CSSProperties = {
    color: 'var(--color-text-tertiary)',
    fontSize: 'var(--font-size-sm)',
    marginTop: 'var(--space-sm)',
  };

  const errorStyle: CSSProperties = {
    color: 'var(--color-text-error)',
    fontSize: 'var(--font-size-sm)',
    marginTop: 'var(--space-sm)',
  };

  const containerStyle: CSSProperties = {
    marginBottom: 'var(--space-md)',
  };

  return (
    <div style={containerStyle}>
      <label htmlFor={name} style={labelStyle}>
        {label}
        {required && <span style={{ color: 'var(--color-error-500)' }}> *</span>}
      </label>

      <Input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        error={!!localError}
        aria-invalid={!!localError}
        aria-describedby={localError ? `${name}-error` : hint ? `${name}-hint` : undefined}
      />

      {hint && !localError && (
        <div id={`${name}-hint`} style={hintStyle}>
          {hint}
        </div>
      )}

      {localError && (
        <div id={`${name}-error`} style={errorStyle} role="alert">
          {localError}
        </div>
      )}
    </div>
  );
};
