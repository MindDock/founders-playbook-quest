import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { SURFACE_META, type ClaudeSurface } from '../data/playbook';
import { useLang } from '../i18n/LangContext';
import { UI } from '../i18n/ui';

const SURFACES: { key: ClaudeSurface }[] = [{ key: 'chat' }, { key: 'cowork' }, { key: 'code' }];

export default function Orchestrator() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3, once: true });
  const { lang } = useLang();

  const roleMap = {
    chat: UI.surface_chat_role[lang],
    cowork: UI.surface_cowork_role[lang],
    code: UI.surface_code_role[lang],
  };
  const whenMap = {
    chat: UI.surface_chat_when[lang],
    cowork: UI.surface_cowork_when[lang],
    code: UI.surface_code_when[lang],
  };
  const whyMap = {
    chat: UI.surface_chat_why[lang],
    cowork: UI.surface_cowork_why[lang],
    code: UI.surface_code_why[lang],
  };

  return (
    <section className="chapter" ref={ref} id="ch2" style={{ background: 'linear-gradient(180deg, transparent, rgba(126, 196, 240, 0.02))' }}>
      <div className="chapter-inner">
        <div className="chapter-eyebrow">
          <span className="chip">Chapter 02</span>
          <span>{UI.ch2_eyebrow[lang]}</span>
        </div>

        <h2 className="chapter-title">
          {UI.ch2_titleA[lang]}{lang === 'en' ? ' ' : ''}<em>{UI.ch2_titleB[lang]}</em>
        </h2>

        <p className="chapter-lede">{UI.ch2_lede[lang]}</p>

        <div
          style={{
            position: 'relative',
            margin: '64px auto',
            maxWidth: 980,
            minHeight: 440,
          }}
        >
          <SpokeDiagram inView={inView} roleMap={roleMap} />
        </div>

        <div style={{ marginTop: 40 }}>
          <div className="mono" style={{ color: 'var(--ink-mute)', fontSize: 11, marginBottom: 16 }}>
            {UI.ch2_table_intro[lang]}
          </div>
          <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(180px, 0.9fr) 1.4fr minmax(140px, 0.9fr)',
                background: 'var(--bg-2)',
                fontFamily: 'var(--font-mono)',
                fontSize: 10,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--ink-mute)',
                padding: '14px 22px',
                borderBottom: '1px solid var(--line-strong)',
              }}
            >
              <div>{UI.ch2_col_reach[lang]}</div>
              <div>{UI.ch2_col_task[lang]}</div>
              <div>{UI.ch2_col_why[lang]}</div>
            </div>
            {SURFACES.map((row, i) => {
              const meta = SURFACE_META[row.key];
              return (
                <motion.div
                  key={row.key}
                  initial={{ opacity: 0, x: -12 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.12 }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'minmax(180px, 0.9fr) 1.4fr minmax(140px, 0.9fr)',
                    padding: '22px',
                    borderBottom: i < SURFACES.length - 1 ? '1px solid var(--line)' : 'none',
                    gap: 16,
                    alignItems: 'center',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: meta.color,
                        boxShadow: `0 0 12px ${meta.color}`,
                      }}
                    />
                    <div>
                      <div className="serif" style={{ fontSize: 17, color: 'var(--ink)' }}>
                        {meta.name}
                      </div>
                      <div className="mono" style={{ fontSize: 9, color: 'var(--ink-mute)' }}>
                        {meta.tag}
                      </div>
                    </div>
                  </div>
                  <div style={{ fontSize: 15, color: 'var(--ink-dim)', lineHeight: 1.45 }}>{whenMap[row.key]}</div>
                  <div style={{ fontSize: 13, color: 'var(--ink-mute)', lineHeight: 1.45 }}>{whyMap[row.key]}</div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div className="insight-card" style={{ marginTop: 48, maxWidth: 760 }}>
          <div className="label">{UI.ch2_quote_label[lang]}</div>
          <div className="serif" style={{ fontSize: 22, lineHeight: 1.45, fontStyle: 'italic' }}>
            {UI.ch2_quote[lang]}
          </div>
        </div>
      </div>
    </section>
  );
}

function SpokeDiagram({ inView, roleMap }: { inView: boolean; roleMap: Record<ClaudeSurface, string> }) {
  const { lang } = useLang();
  const surfaces: ClaudeSurface[] = ['chat', 'cowork', 'code'];

  return (
    <div style={{ position: 'relative', width: '100%', height: 440 }}>
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 980 440"
        preserveAspectRatio="xMidYMid meet"
        style={{ position: 'absolute', inset: 0 }}
      >
        <defs>
          <radialGradient id="founder-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(217, 119, 87, 0.5)" />
            <stop offset="100%" stopColor="rgba(217, 119, 87, 0)" />
          </radialGradient>
          {surfaces.map((s) => {
            const m = SURFACE_META[s];
            return (
              <linearGradient key={s} id={`spoke-${s}`} x1="50%" y1="0%" x2="50%" y2="100%">
                <stop offset="0%" stopColor={m.color} stopOpacity="0.6" />
                <stop offset="100%" stopColor={m.color} stopOpacity="0.05" />
              </linearGradient>
            );
          })}
        </defs>

        <circle cx="490" cy="100" r="120" fill="url(#founder-glow)" />

        {surfaces.map((s, i) => {
          const x = 180 + i * 310 + 60;
          return (
            <motion.line
              key={s}
              x1="490"
              y1="100"
              x2={x}
              y2="320"
              stroke={`url(#spoke-${s})`}
              strokeWidth="1.5"
              strokeDasharray="4 4"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 1 } : {}}
              transition={{ duration: 1, delay: 0.4 + i * 0.18 }}
            />
          );
        })}

        {surfaces.map((s, i) => {
          const x = 180 + i * 310 + 60;
          const m = SURFACE_META[s];
          return (
            <motion.circle
              key={`pulse-${s}`}
              r="3"
              fill={m.color}
              initial={{ cx: 490, cy: 100, opacity: 0 }}
              animate={
                inView
                  ? { cx: [490, x], cy: [100, 320], opacity: [0, 1, 0] }
                  : {}
              }
              transition={{
                duration: 2,
                delay: 1.4 + i * 0.4,
                repeat: Infinity,
                repeatDelay: 3,
                ease: 'easeInOut',
              }}
            />
          );
        })}
      </svg>

      <motion.div
        initial={{ scale: 0.6, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        style={{
          position: 'absolute',
          left: '50%',
          top: 30,
          transform: 'translateX(-50%)',
          width: 240,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: '20px 28px',
            borderRadius: 'var(--r-lg)',
            background: 'linear-gradient(180deg, rgba(217, 119, 87, 0.16), var(--bg-2))',
            border: '1px solid var(--coral-soft)',
            boxShadow: '0 8px 32px rgba(217, 119, 87, 0.2)',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: '0.2em',
              color: 'var(--coral)',
              marginBottom: 6,
            }}
          >
            {UI.ch2_founder[lang]}
          </div>
          <div className="serif" style={{ fontSize: 20, lineHeight: 1.3, color: 'var(--ink)' }}>
            {UI.ch2_founder_role[lang]}
          </div>
          <div style={{ fontSize: 12, color: 'var(--ink-mute)', marginTop: 4 }}>
            {UI.ch2_founder_sub[lang]}
          </div>
        </div>
      </motion.div>

      {surfaces.map((s, i) => {
        const m = SURFACE_META[s];
        const xPercent = 18 + i * 32;
        return (
          <motion.div
            key={s}
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.7 + i * 0.15 }}
            style={{
              position: 'absolute',
              left: `${xPercent}%`,
              top: 280,
              width: 240,
              transform: 'translateX(-50%)',
              padding: '20px',
              borderRadius: 'var(--r-md)',
              background: 'var(--bg-1)',
              border: `1px solid ${m.color}33`,
            }}
          >
            <div
              className="mono"
              style={{ fontSize: 10, color: m.color, marginBottom: 6, letterSpacing: '0.18em' }}
            >
              {m.tag}
            </div>
            <div className="serif" style={{ fontSize: 19, marginBottom: 8, color: 'var(--ink)' }}>
              {m.name}
            </div>
            <div style={{ fontSize: 13, color: 'var(--ink-dim)', lineHeight: 1.45 }}>{roleMap[s]}</div>
          </motion.div>
        );
      })}
    </div>
  );
}
