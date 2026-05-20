import { motion } from 'framer-motion';
import { HERO_QUOTE } from '../data/playbook';
import { useLang } from '../i18n/LangContext';
import { UI } from '../i18n/ui';

type Props = { onBegin: () => void };

export default function BootScreen({ onBegin }: Props) {
  const { lang } = useLang();
  const openingLines = [UI.opener_1[lang], UI.opener_2[lang], UI.opener_3[lang]];

  return (
    <section className="chapter" style={{ paddingTop: '14vh' }}>
      <div className="grid-bg" />
      <BackgroundDecor />
      <div className="chapter-inner" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="chapter-eyebrow">
            <span className="dot" />
            <span>{UI.boot_eyebrow[lang]}</span>
            <span style={{ color: 'var(--ink-faint)' }}>·</span>
            <span style={{ color: 'var(--ink-mute)' }}>{UI.boot_eyebrow_tag[lang]}</span>
          </div>
        </motion.div>

        <motion.h1
          className="chapter-title serif"
          style={{ fontSize: 'clamp(56px, 9vw, 132px)', marginBottom: 8 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          {UI.boot_titleA[lang]}
          {lang === 'en' ? ' ' : ''}
          <em>{UI.boot_titleB[lang]}</em>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 56, flexWrap: 'wrap' }}
        >
          <span className="mono" style={{ color: 'var(--ink-mute)' }}>{UI.boot_subtitle_prefix[lang]}</span>
          <span className="serif" style={{ fontSize: 22, fontStyle: 'italic', color: 'var(--ink-dim)' }}>
            {UI.boot_subtitle_book[lang]}
          </span>
          {UI.boot_subtitle_suffix[lang] && (
            <span className="mono" style={{ color: 'var(--ink-mute)' }}>{UI.boot_subtitle_suffix[lang]}</span>
          )}
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, marginBottom: 56, maxWidth: 1000 }}>
          {openingLines.map((line, i) => (
            <motion.div
              key={i}
              className="serif"
              style={{
                fontSize: 18,
                lineHeight: 1.45,
                color: 'var(--ink-dim)',
                padding: '20px 0',
                borderTop: '1px solid var(--line-strong)',
              }}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 + i * 0.18 }}
            >
              <span className="mono" style={{ color: 'var(--ink-faint)', display: 'block', marginBottom: 8 }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              {line}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}
        >
          <button className="btn-primary" onClick={onBegin}>
            {UI.boot_begin[lang]}
            <span className="arrow">→</span>
          </button>
          <div className="mono" style={{ color: 'var(--ink-mute)', fontSize: 11 }}>
            {UI.boot_meta[lang]}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.8 }}
          style={{
            position: 'absolute',
            right: 0,
            top: '52%',
            transform: 'translateY(-50%)',
            maxWidth: 320,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
          className="boot-side"
        >
          <div className="mono" style={{ color: 'var(--coral)', fontSize: 10 }}>{UI.boot_thesis_tag[lang]}</div>
          <div className="serif" style={{ fontSize: 20, lineHeight: 1.4, fontStyle: 'italic', color: 'var(--ink)' }}>
            "{HERO_QUOTE[lang]}"
          </div>
        </motion.div>
      </div>

      <div className="scroll-hint">
        <span>{UI.scroll[lang]}</span>
        <div className="line" />
      </div>

      <style>{`
        @media (max-width: 980px) {
          .boot-side { display: none; }
        }
      `}</style>
    </section>
  );
}

function BackgroundDecor() {
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 1 }}>
      <motion.div
        style={{
          position: 'absolute',
          right: '-12vw',
          top: '50%',
          width: '60vw',
          height: '60vw',
          borderRadius: '50%',
          border: '1px dashed rgba(217, 119, 87, 0.18)',
          transform: 'translateY(-50%)',
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
      />
      <motion.div
        style={{
          position: 'absolute',
          right: '-8vw',
          top: '50%',
          width: '40vw',
          height: '40vw',
          borderRadius: '50%',
          border: '1px solid rgba(126, 196, 240, 0.08)',
          transform: 'translateY(-50%)',
        }}
        animate={{ rotate: -360 }}
        transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
      />
    </div>
  );
}
