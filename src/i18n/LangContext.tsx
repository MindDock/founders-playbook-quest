import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type Lang = 'en' | 'zh';

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggle: () => void;
};

const LangCtx = createContext<Ctx | null>(null);

const STORAGE_KEY = 'fpq-lang';

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (v === 'en' || v === 'zh') return v;
    } catch {}
    // Default based on browser language
    if (typeof navigator !== 'undefined' && navigator.language?.startsWith('zh')) return 'zh';
    return 'en';
  });

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {}
  };

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
  }, [lang]);

  return (
    <LangCtx.Provider value={{ lang, setLang, toggle: () => setLang(lang === 'en' ? 'zh' : 'en') }}>
      {children}
    </LangCtx.Provider>
  );
}

export function useLang(): Ctx {
  const v = useContext(LangCtx);
  if (!v) throw new Error('useLang must be used within LangProvider');
  return v;
}

// Convenience: pick the right side of a {en, zh} pair
export type L = { en: string; zh: string };
export type LA = { en: string[]; zh: string[] };

export function pick(l: L, lang: Lang): string {
  return l[lang];
}
export function pickArr(l: LA, lang: Lang): string[] {
  return l[lang];
}
