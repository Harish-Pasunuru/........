import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { formatTemplate, uiStrings, type LangMode, type UIStrings } from './strings';

/**
 * English-only language context. The provider remains to avoid changing
 * existing component contracts while permanently disabling other modes.
 */
interface LanguageContextValue {
  mode: LangMode;
  t: (key: keyof UIStrings, vars?: Record<string, string | number>) => string;
  showEn: boolean;
  showTe: boolean;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({
  children,
}: {
  children: ReactNode;
  initialMode?: LangMode;
  onModeChange?: (m: LangMode) => void;
}) {
  const value = useMemo<LanguageContextValue>(() => {
    const t = (key: keyof UIStrings, vars?: Record<string, string | number>) => {
      const raw = uiStrings.en[key];
      return vars ? formatTemplate(raw, vars) : raw;
    };
    return {
      mode: 'en',
      t,
      showTe: false,
      showEn: true,
    };
  }, []);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used inside <LanguageProvider>');
  return ctx;
}
