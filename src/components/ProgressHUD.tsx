import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useLang } from '../i18n/LangContext';
import { UI } from '../i18n/ui';

type Section = { id: string; labelKey: keyof typeof UI; chapter: string };

const SECTIONS: Section[] = [
  { id: 'boot', labelKey: 'hud_boot', chapter: '00' },
  { id: 'ch1', labelKey: 'hud_reboot', chapter: '01' },
  { id: 'ch2', labelKey: 'hud_orch', chapter: '02' },
  { id: 'idea', labelKey: 'hud_idea', chapter: '03' },
  { id: 'mvp', labelKey: 'hud_mvp', chapter: '04' },
  { id: 'launch', labelKey: 'hud_launch', chapter: '05' },
  { id: 'scale', labelKey: 'hud_scale', chapter: '06' },
  { id: 'ch7', labelKey: 'hud_rules', chapter: '07' },
  { id: 'resources', labelKey: 'hud_resources', chapter: '∞' },
];

export default function ProgressHUD() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 28 });
  const insights = useTransform(scrollYProgress, [0, 1], [0, 11]);
  const [insightCount, setInsightCount] = useState(0);
  const [active, setActive] = useState<string>('boot');
  const { lang, setLang } = useLang();

  useEffect(() => {
    const unsub = insights.on('change', (v) => {
      setInsightCount(Math.floor(v));
    });
    return () => unsub();
  }, [insights]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: '-40% 0px -50% 0px', threshold: [0, 0.25, 0.5] }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const activeIdx = SECTIONS.findIndex((s) => s.id === active);

  return (
    <>
      <motion.div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 2,
          background: 'var(--coral)',
          transformOrigin: '0%',
          scaleX,
          zIndex: 100,
          boxShadow: '0 0 8px var(--coral-glow)',
        }}
      />

      <div
        style={{
          position: 'fixed',
          top: 16,
          left: 0,
          right: 0,
          zIndex: 99,
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            padding: '10px 14px',
            background: 'rgba(13, 12, 10, 0.78)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            border: '1px solid var(--line-strong)',
            borderRadius: 999,
            pointerEvents: 'auto',
          }}
          className="hud-bar"
        >
          {/* Logo */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: '0.2em',
              color: 'var(--ink-dim)',
              paddingRight: 12,
              borderRight: '1px solid var(--line-strong)',
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: 'var(--coral)',
                boxShadow: '0 0 8px var(--coral-glow)',
              }}
            />
            <span>{UI.brand[lang]}</span>
          </div>

          {/* Chapter dots */}
          <div style={{ display: 'flex', gap: 4 }} className="hud-dots">
            {SECTIONS.map((s, i) => {
              const visited = i <= activeIdx;
              const isActive = i === activeIdx;
              const label = UI[s.labelKey][lang];
              return (
                <button
                  key={s.id}
                  onClick={() => document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' })}
                  style={{
                    height: 22,
                    paddingInline: isActive ? 12 : 0,
                    width: isActive ? 'auto' : 22,
                    borderRadius: 999,
                    background: isActive ? 'var(--coral-soft)' : visited ? 'var(--bg-2)' : 'transparent',
                    border: `1px solid ${isActive ? 'var(--coral)' : 'var(--line-strong)'}`,
                    color: isActive ? 'var(--coral)' : visited ? 'var(--ink-dim)' : 'var(--ink-faint)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: 9,
                    letterSpacing: lang === 'en' ? '0.14em' : '0.06em',
                    textTransform: 'uppercase',
                    transition: 'all 0.3s',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    whiteSpace: 'nowrap',
                  }}
                  title={label}
                >
                  {isActive ? label.toUpperCase() : s.chapter}
                </button>
              );
            })}
          </div>

          {/* Insight counter */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              paddingLeft: 12,
              borderLeft: '1px solid var(--line-strong)',
            }}
            className="hud-insight"
          >
            <motion.span
              style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--amber)' }}
              key={insightCount}
              initial={{ scale: 1.4 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              ◆ {insightCount}
            </motion.span>
            <span
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 9,
                color: 'var(--ink-mute)',
                letterSpacing: '0.16em',
              }}
            >
              {UI.insights[lang]}
            </span>
          </div>

          {/* Language toggle */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 2,
              paddingLeft: 12,
              borderLeft: '1px solid var(--line-strong)',
            }}
          >
            <LangButton active={lang === 'en'} onClick={() => setLang('en')} label="EN" />
            <span style={{ color: 'var(--ink-faint)', fontSize: 9 }}>·</span>
            <LangButton active={lang === 'zh'} onClick={() => setLang('zh')} label="中" />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .hud-dots { display: none; }
        }
        @media (max-width: 560px) {
          .hud-insight { display: none; }
        }
      `}</style>
    </>
  );
}

function LangButton({ active, onClick, label }: { active: boolean; onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      style={{
        height: 22,
        minWidth: 28,
        padding: '0 8px',
        borderRadius: 999,
        background: active ? 'var(--coral-soft)' : 'transparent',
        color: active ? 'var(--coral)' : 'var(--ink-mute)',
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        letterSpacing: '0.06em',
        fontWeight: active ? 600 : 400,
        transition: 'all 0.25s',
      }}
    >
      {label}
    </button>
  );
}
