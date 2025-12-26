export type LocaleCode = 'en' | 'es' | 'fr' | 'de';

export interface TranslationFunction {
  (key: string, variables?: Record<string, string | number>): string;
}
