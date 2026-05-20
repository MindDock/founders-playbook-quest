import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { STAGES } from '../data/playbook';
import { useLang } from '../i18n/LangContext';
import { UI } from '../i18n/ui';

export default function Closing() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3, once: true });
  const { lang } = useLang();

  return (
    <section
      className="chapter"
      ref={ref}
      id="ch7"
      style={{
        background:
          'radial-gradient(900px 600px at 50% 20%, rgba(217, 119, 87, 0.08), transparent 70%)',
      }}
    >
      <div className="grid-bg" />
      <div className="chapter-inner" style={{ textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="chapter-eyebrow" style={{ justifyContent: 'center' }}>
            <span className="chip">Chapter 07</span>
            <span>{UI.ch7_eyebrow[lang]}</span>
          </div>
        </motion.div>

        <motion.h2
          className="chapter-title serif"
          style={{ maxWidth: 1000, margin: '0 auto 24px' }}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          {UI.ch7_titleA[lang]}
          <br />
          <em>{UI.ch7_titleB[lang]}</em>
        </motion.h2>

        <motion.p
          className="chapter-lede"
          style={{ margin: '0 auto 56px', maxWidth: 760 }}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.4 }}
        >
          {UI.ch7_body[lang]}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.55 }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 12,
            maxWidth: 880,
            margin: '0 auto 64px',
          }}
        >
          {STAGES.map((s, i) => (
            <div
              key={s.id}
              style={{
                padding: '20px 16px',
                background: 'var(--bg-1)',
                border: `1px solid ${s.color}30`,
                borderRadius: 'var(--r-md)',
                textAlign: 'left',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: 3,
                  background: s.color,
                }}
              />
              <div className="mono" style={{ fontSize: 10, color: s.color, marginBottom: 6 }}>
                {UI.recap_stage[lang]} 0{i + 1}
              </div>
              <div className="serif" style={{ fontSize: 18, color: 'var(--ink)', marginBottom: 4 }}>
                {s.label[lang]}
              </div>
              <div style={{ fontSize: 12, color: 'var(--ink-mute)', lineHeight: 1.5 }}>{s.tagline[lang]}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.85 }}
          style={{
            maxWidth: 880,
            margin: '0 auto',
            padding: '48px 36px',
            background: 'linear-gradient(180deg, rgba(217, 119, 87, 0.12) 0%, var(--bg-1) 100%)',
            border: '1px solid var(--coral-soft)',
            borderRadius: 'var(--r-xl)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'radial-gradient(400px 200px at 100% 0%, rgba(217, 119, 87, 0.3), transparent 60%)',
              pointerEvents: 'none',
            }}
          />
          <div
            className="mono"
            style={{ fontSize: 11, letterSpacing: '0.2em', color: 'var(--coral)', marginBottom: 24, position: 'relative' }}
          >
            {UI.ch7_final_label[lang]}
          </div>
          <div
            className="serif"
            style={{
              fontSize: 'clamp(28px, 4vw, 44px)',
              lineHeight: 1.3,
              fontStyle: 'italic',
              fontWeight: 400,
              color: 'var(--ink)',
              position: 'relative',
            }}
          >
            "{UI.ch7_final_quote[lang]}"
          </div>
        </motion.div>
      </div>
    </section>
  );
}
