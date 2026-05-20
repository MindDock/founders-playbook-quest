import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { STAGES } from '../data/playbook';
import { useLang } from '../i18n/LangContext';
import { UI } from '../i18n/ui';

const TRACK_HEIGHT = 56;

const OLD_SPANS = [26, 32, 32, 96];
const NEW_SPANS = [3, 6, 6, 24];

const OLD_TOTAL = OLD_SPANS.reduce((a, b) => a + b, 0);
const NEW_TOTAL = NEW_SPANS.reduce((a, b) => a + b, 0);

function spansToOffsets(spans: number[], total: number) {
  let acc = 0;
  return spans.map((s) => {
    const start = acc / total;
    acc += s;
    return { start, end: acc / total, width: s / total };
  });
}

const OLD_LAYOUT = spansToOffsets(OLD_SPANS, OLD_TOTAL);
const NEW_LAYOUT = spansToOffsets(NEW_SPANS, NEW_TOTAL);
const SCALE_RATIO = NEW_TOTAL / OLD_TOTAL;

export default function TimeCompression() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4, once: false });
  const [phase, setPhase] = useState<'idle' | 'old' | 'compressed'>('idle');
  const { lang } = useLang();

  useEffect(() => {
    if (inView && phase === 'idle') {
      setPhase('old');
      const t = setTimeout(() => setPhase('compressed'), 1500);
      return () => clearTimeout(t);
    }
  }, [inView, phase]);

  const replay = () => {
    setPhase('old');
    setTimeout(() => setPhase('compressed'), 1500);
  };

  return (
    <section className="chapter" ref={ref} id="ch1">
      <div className="grid-bg" />
      <div className="chapter-inner">
        <div className="chapter-eyebrow">
          <span className="chip">Chapter 01</span>
          <span>{UI.ch1_eyebrow[lang]}</span>
        </div>

        <h2 className="chapter-title">
          {UI.ch1_titleA[lang]}{lang === 'en' ? ' ' : ''}<em>{UI.ch1_titleB[lang]}</em>
        </h2>

        <p className="chapter-lede">{UI.ch1_lede[lang]}</p>

        <div style={{ marginTop: 40, marginBottom: 40 }}>
          <TrackHeader label={UI.ch1_track_old[lang]} total={UI.ch1_total_old[lang]} accent="ink-mute" />
          <Track layout={OLD_LAYOUT} spans={OLD_SPANS} widthFraction={1} dim={phase === 'compressed'} />

          <div style={{ position: 'relative', height: 88, marginTop: 8, marginBottom: 8 }}>
            <CompressionBeam active={phase === 'compressed'} ratio={SCALE_RATIO} />
          </div>

          <Track
            layout={NEW_LAYOUT}
            spans={NEW_SPANS}
            widthFraction={phase === 'compressed' ? SCALE_RATIO : 1}
            highlight={phase === 'compressed'}
          />
          <TrackHeader label={UI.ch1_track_new[lang]} total={UI.ch1_total_new[lang]} accent="coral" />
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 24,
            marginTop: 24,
            flexWrap: 'wrap',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
            <div className="stat">
              <div className="stat-value">
                {(OLD_TOTAL / NEW_TOTAL).toFixed(1)}<span style={{ fontSize: 22, color: 'var(--coral)' }}>×</span>
              </div>
              <div className="stat-label">{UI.ch1_stat_ratio[lang]}</div>
            </div>
            <div className="stat">
              <div className="stat-value" style={{ color: 'var(--coral)' }}>
                {OLD_TOTAL - NEW_TOTAL}<span style={{ fontSize: 22, color: 'var(--ink-mute)' }}>{lang === 'en' ? 'w' : '周'}</span>
              </div>
              <div className="stat-label">{UI.ch1_stat_reclaimed[lang]}</div>
            </div>
            <div className="stat">
              <div className="stat-value">
                10<span style={{ fontSize: 22, color: 'var(--ink-mute)' }}>{lang === 'en' ? ' ppl' : ' 人'}</span>
              </div>
              <div className="stat-label">{UI.ch1_stat_unicorn[lang]}</div>
            </div>
          </div>
          <button className="btn-ghost" onClick={replay}>
            {UI.ch1_replay[lang]}
          </button>
        </div>

        <div className="divider" />

        <div className="insight-card" style={{ maxWidth: 760 }}>
          <div className="label">{UI.ch1_insight_label[lang]}</div>
          <div className="serif" style={{ fontSize: 22, lineHeight: 1.45, fontStyle: 'italic' }}>
            {UI.ch1_insight_quote[lang]}
          </div>
        </div>
      </div>
    </section>
  );
}

function TrackHeader({ label, total, accent }: { label: string; total: string; accent: 'coral' | 'ink-mute' }) {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 12,
        marginTop: 8,
      }}
    >
      <div className="mono" style={{ color: accent === 'coral' ? 'var(--coral)' : 'var(--ink-mute)', fontSize: 11 }}>
        {label}
      </div>
      <div className="mono" style={{ color: 'var(--ink-faint)', fontSize: 10 }}>
        {total}
      </div>
    </div>
  );
}

function Track({
  layout,
  spans,
  widthFraction,
  dim = false,
  highlight = false,
}: {
  layout: { start: number; end: number; width: number }[];
  spans: number[];
  widthFraction: number;
  dim?: boolean;
  highlight?: boolean;
}) {
  const { lang } = useLang();
  return (
    <motion.div
      style={{
        position: 'relative',
        width: '100%',
        height: TRACK_HEIGHT,
        background: 'var(--bg-1)',
        border: '1px solid var(--line)',
        borderRadius: 8,
        overflow: 'hidden',
      }}
      animate={{ opacity: dim ? 0.35 : 1 }}
      transition={{ duration: 0.6 }}
    >
      <motion.div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          display: 'flex',
        }}
        animate={{ width: `${widthFraction * 100}%` }}
        initial={{ width: '100%' }}
        transition={{ duration: 1.2, ease: [0.2, 0.7, 0.2, 1] }}
      >
        {layout.map((seg, i) => {
          const stage = STAGES[i];
          const showLabel = seg.width > 0.06;
          return (
            <motion.div
              key={stage.id}
              style={{
                width: `${seg.width * 100}%`,
                height: '100%',
                background: `linear-gradient(135deg, ${stage.color}28, ${stage.color}10)`,
                borderRight: i < layout.length - 1 ? '1px solid var(--line-strong)' : 'none',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                paddingLeft: 12,
                overflow: 'hidden',
              }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 + i * 0.12, duration: 0.6 }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: 3,
                  background: stage.color,
                  boxShadow: highlight ? `0 0 16px ${stage.color}` : 'none',
                }}
              />
              {showLabel && (
                <>
                  <div className="serif" style={{ fontSize: 14, fontWeight: 500, color: 'var(--ink)' }}>
                    {stage.label[lang]}
                  </div>
                  <div className="mono" style={{ fontSize: 9, color: 'var(--ink-mute)' }}>
                    {spans[i]}{lang === 'en' ? 'w' : '周'}
                  </div>
                </>
              )}
            </motion.div>
          );
        })}
      </motion.div>
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${(i + 1) * 10}%`,
              top: 0,
              bottom: 0,
              width: 1,
              background: 'var(--line)',
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}

function CompressionBeam({ active, ratio }: { active: boolean; ratio: number }) {
  const { lang } = useLang();
  return (
    <div style={{ position: 'absolute', inset: 0 }}>
      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }}>
        <defs>
          <linearGradient id="beam-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--ink-mute)" stopOpacity="0.4" />
            <stop offset="100%" stopColor="var(--coral)" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        {STAGES.map((stage, i) => {
          const oldStart = OLD_LAYOUT[i].start;
          const newStart = NEW_LAYOUT[i].start * ratio;
          return (
            <motion.line
              key={stage.id}
              x1={`${oldStart * 100}%`}
              y1="0"
              x2={`${(active ? newStart : oldStart) * 100}%`}
              y2="100%"
              stroke="url(#beam-grad)"
              strokeWidth={i === 0 ? 0 : 1}
              strokeDasharray="3 3"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: active ? 0.6 : 0.2 }}
              transition={{ duration: 0.8, delay: 0.2 + i * 0.1 }}
            />
          );
        })}
        <motion.line
          x1="100%"
          y1="0"
          x2={`${(active ? ratio : 1) * 100}%`}
          y2="100%"
          stroke="var(--coral)"
          strokeWidth={2}
          initial={{ opacity: 0 }}
          animate={{ opacity: active ? 0.9 : 0.3 }}
          transition={{ duration: 0.8 }}
        />
      </svg>
      <motion.div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          padding: '6px 14px',
          borderRadius: 999,
          background: 'var(--bg-2)',
          border: '1px solid var(--coral-soft)',
          color: 'var(--coral)',
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          letterSpacing: '0.14em',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
          boxShadow: active ? '0 0 24px var(--coral-glow)' : 'none',
        }}
        animate={{ scale: active ? 1 : 0.92, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {active ? UI.ch1_beam_active[lang] : UI.ch1_beam_standby[lang]}
      </motion.div>
    </div>
  );
}
