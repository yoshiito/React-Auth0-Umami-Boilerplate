import { useCallback } from 'react';
import { useLocale } from '../context/LocaleContext';
import en from './locales/en.json';
import es from './locales/es.json';
import type { LocaleCode } from './types';

const locales = { en, es } as const;

export function useTranslation() {
  const { locale } = useLocale();

  const t = useCallback(
    (key: string, variables?: Record<string, string | number>): string => {
      const keys = key.split('.');
      let value: any = locales[locale as keyof typeof locales];

      for (const k of keys) {
        value = value?.[k];
      }

      if (!value) {
        console.warn(`Missing translation: ${key}`);
        return key;
      }

      if (variables && typeof value === 'string') {
        return Object.entries(variables).reduce(
          (acc, [k, v]) => acc.replace(`{${k}}`, String(v)),
          value
        );
      }

      return value;
    },
    [locale]
  );

  return { t, locale };
}
