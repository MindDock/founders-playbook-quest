import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { SURFACE_META, type Stage, type ClaudeSurface } from '../data/playbook';
import { useLang } from '../i18n/LangContext';
import { UI } from '../i18n/ui';

type Props = {
  stage: Stage;
  index: number;
  total: number;
};

export default function StageChapter({ stage, index, total }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.2, once: true });
  const { lang } = useLang();

  const [openChallenge, setOpenChallenge] = useState<number | null>(0);
  const [surfaceFilter, setSurfaceFilter] = useState<ClaudeSurface | 'all'>('all');

  const filteredExercises =
    surfaceFilter === 'all'
      ? stage.exercises
      : stage.exercises.filter((e) => e.surface === surfaceFilter);

  const stageColor = stage.color;

  const unitMap = {
    months: UI.unit_months[lang],
    weeks: UI.unit_weeks[lang],
    days: UI.unit_days[lang],
    afternoons: UI.unit_afternoons[lang],
    years: lang === 'en' ? 'years' : '年',
  } as const;

  return (
    <section
      className="chapter"
      ref={ref}
      id={stage.id}
      style={{
        background: `radial-gradient(800px 500px at 0% 0%, ${stageColor}10, transparent 60%)`,
      }}
    >
      <div className="chapter-inner">
        <StageHeader stage={stage} index={index} total={total} inView={inView} unitMap={unitMap} />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: 24,
            marginTop: 56,
          }}
        >
          <motion.div
            className="panel"
            initial={{ y: 24, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="mono" style={{ color: stageColor, fontSize: 10, marginBottom: 12 }}>
              {UI.stage_goal[lang]}
            </div>
            <div className="serif" style={{ fontSize: 19, lineHeight: 1.5, color: 'var(--ink)' }}>
              {stage.goal[lang]}
            </div>
          </motion.div>

          <motion.div
            className="panel"
            initial={{ y: 24, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.35 }}
          >
            <div className="mono" style={{ color: stageColor, fontSize: 10, marginBottom: 16 }}>
              {UI.stage_exit[lang]}
            </div>
            {stage.exitCriteria.map((c, i) => (
              <motion.div
                key={i}
                initial={{ x: -12, opacity: 0 }}
                animate={inView ? { x: 0, opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.12 }}
                style={{
                  display: 'flex',
                  gap: 14,
                  alignItems: 'flex-start',
                  padding: '14px 0',
                  borderBottom: i < stage.exitCriteria.length - 1 ? '1px solid var(--line)' : 'none',
                }}
              >
                <div
                  style={{
                    flexShrink: 0,
                    width: 22,
                    height: 22,
                    borderRadius: '50%',
                    border: `1.5px solid ${stageColor}`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: stageColor,
                    fontSize: 12,
                    background: `${stageColor}10`,
                    marginTop: 2,
                  }}
                >
                  ✓
                </div>
                <div style={{ fontSize: 14, lineHeight: 1.55, color: 'var(--ink-dim)' }}>{c[lang]}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div style={{ marginTop: 56 }}>
          <SectionHeader label={UI.stage_traps[lang]} color={stageColor} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 20 }}>
            {stage.challenges.map((ch, i) => {
              const open = openChallenge === i;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.08 }}
                  style={{
                    background: 'var(--bg-1)',
                    border: `1px solid ${open ? stageColor + '60' : 'var(--line)'}`,
                    borderRadius: 'var(--r-md)',
                    overflow: 'hidden',
                    transition: 'border-color 0.3s',
                  }}
                >
                  <button
                    onClick={() => setOpenChallenge(open ? null : i)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 20,
                      padding: '20px 24px',
                      textAlign: 'left',
                    }}
                  >
                    <div
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: 11,
                        color: stageColor,
                        opacity: 0.7,
                        minWidth: 44,
                      }}
                    >
                      {UI.stage_trap[lang]}·{String(i + 1).padStart(2, '0')}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div
                        className="serif"
                        style={{ fontSize: 18, color: 'var(--ink)', marginBottom: 4 }}
                      >
                        {ch.title[lang]}
                      </div>
                      <div style={{ fontSize: 13, color: 'var(--ink-mute)' }}>{ch.hook[lang]}</div>
                    </div>
                    <div
                      style={{
                        color: stageColor,
                        fontSize: 14,
                        transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.3s',
                      }}
                    >
                      ▼
                    </div>
                  </button>
                  <AnimatePresence>
                    {open && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        style={{ overflow: 'hidden' }}
                      >
                        <div
                          style={{
                            padding: '18px 24px 24px 80px',
                            color: 'var(--ink-dim)',
                            fontSize: 15,
                            lineHeight: 1.65,
                            borderTop: '1px solid var(--line)',
                          }}
                        >
                          {ch.body[lang]}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>

        <div style={{ marginTop: 56 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 16 }}>
            <SectionHeader label={UI.stage_exercises[lang]} color={stageColor} />
            <SurfaceFilter active={surfaceFilter} onChange={setSurfaceFilter} stage={stage} />
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))',
              gap: 16,
              marginTop: 20,
            }}
          >
            <AnimatePresence mode="popLayout">
              {filteredExercises.map((ex, i) => {
                const meta = SURFACE_META[ex.surface];
                return (
                  <motion.div
                    key={`${ex.surface}-${i}-${ex.prompt[lang].slice(0, 16)}`}
                    layout
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.35 }}
                    style={{
                      background: 'var(--bg-1)',
                      border: '1px solid var(--line)',
                      borderRadius: 'var(--r-md)',
                      padding: 22,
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
                        background: meta.color,
                      }}
                    />
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        marginBottom: 12,
                      }}
                    >
                      <span
                        className="mono"
                        style={{
                          fontSize: 10,
                          padding: '3px 8px',
                          background: `${meta.color}15`,
                          border: `1px solid ${meta.color}40`,
                          borderRadius: 4,
                          color: meta.color,
                        }}
                      >
                        {meta.tag}
                      </span>
                      <span className="mono" style={{ fontSize: 10, color: 'var(--ink-faint)' }}>
                        {UI.stage_exercise[lang]} · {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: 14.5,
                        lineHeight: 1.65,
                        color: 'var(--ink-dim)',
                      }}
                    >
                      {ex.prompt[lang]}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        <motion.div
          className="insight-card"
          style={{
            marginTop: 64,
            background: `linear-gradient(180deg, ${stageColor}15 0%, var(--bg-1) 70%)`,
            borderColor: `${stageColor}40`,
          }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, amount: 0.5 }}
        >
          <div className="label" style={{ color: stageColor }}>
            <span>◆</span> {UI.stage_wisdom_label[lang]} {String(index + 1).padStart(2, '0')}
          </div>
          <div className="serif" style={{ fontSize: 24, lineHeight: 1.45, fontStyle: 'italic' }}>
            "{stage.signatureQuote[lang]}"
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StageHeader({
  stage,
  index,
  total,
  inView,
  unitMap,
}: {
  stage: Stage;
  index: number;
  total: number;
  inView: boolean;
  unitMap: Record<string, string>;
}) {
  const { lang } = useLang();
  const stageColor = stage.color;
  return (
    <div>
      <div className="chapter-eyebrow">
        <span className="chip">Chapter {String(stage.chapter).padStart(2, '0')}</span>
        <span>
          {UI.stage_label_prefix[lang]} {String(index + 1).padStart(2, '0')} {UI.stage_label_of[lang]}{' '}
          {String(total).padStart(2, '0')}
        </span>
        <span style={{ marginLeft: 8, display: 'flex', gap: 6, alignItems: 'center' }}>
          {Array.from({ length: total }).map((_, i) => (
            <span
              key={i}
              style={{
                display: 'inline-block',
                width: i === index ? 24 : 8,
                height: 4,
                borderRadius: 2,
                background: i <= index ? stageColor : 'var(--line-strong)',
                transition: 'width 0.4s',
              }}
            />
          ))}
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        style={{ display: 'flex', alignItems: 'baseline', gap: 32, flexWrap: 'wrap' }}
      >
        <div
          className="serif"
          style={{
            fontSize: 'clamp(72px, 11vw, 168px)',
            fontWeight: 600,
            lineHeight: 0.9,
            color: stageColor,
            letterSpacing: '-0.04em',
          }}
        >
          {stage.label[lang]}
        </div>
        <div style={{ paddingBottom: 12 }}>
          <div className="serif" style={{ fontSize: 22, color: 'var(--ink)', marginBottom: 4 }}>
            {stage.tagline[lang]}
          </div>
          <div className="mono" style={{ fontSize: 11, color: 'var(--ink-mute)' }}>
            {UI.stage_guiding[lang]}
          </div>
          <div className="serif" style={{ fontSize: 18, color: 'var(--ink-dim)', fontStyle: 'italic', marginTop: 2 }}>
            "{stage.guidingQuestion[lang]}"
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.3 }}
        style={{ marginTop: 28, display: 'flex', gap: 32, flexWrap: 'wrap', alignItems: 'center' }}
      >
        <div className="mono" style={{ color: 'var(--ink-mute)', fontSize: 11 }}>
          {UI.stage_duration[lang]}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ color: 'var(--ink-faint)', fontSize: 14, textDecoration: 'line-through' }}>
            {stage.durationOld} {unitMap[stage.oldUnit]}
          </span>
          <span style={{ color: 'var(--ink-mute)' }}>→</span>
          <span style={{ color: stageColor, fontSize: 18, fontWeight: 600 }}>
            {stage.durationNew} {unitMap[stage.newUnit]}
          </span>
        </div>
      </motion.div>
    </div>
  );
}

function SectionHeader({ label, color }: { label: string; color: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <span
        style={{
          width: 28,
          height: 1.5,
          background: color,
        }}
      />
      <div className="mono" style={{ color: 'var(--ink-mute)', fontSize: 11 }}>
        {label}
      </div>
    </div>
  );
}

function SurfaceFilter({
  active,
  onChange,
  stage,
}: {
  active: ClaudeSurface | 'all';
  onChange: (s: ClaudeSurface | 'all') => void;
  stage: Stage;
}) {
  const { lang } = useLang();
  const options: { key: ClaudeSurface | 'all'; label: string }[] = [
    { key: 'all', label: UI.surface_filter_all[lang] },
    { key: 'chat', label: UI.surface_filter_chat[lang] },
    { key: 'cowork', label: UI.surface_filter_cowork[lang] },
    { key: 'code', label: UI.surface_filter_code[lang] },
  ];
  return (
    <div style={{ display: 'flex', gap: 6, padding: 4, background: 'var(--bg-2)', borderRadius: 999, border: '1px solid var(--line)' }}>
      {options.map((opt) => {
        const isActive = active === opt.key;
        const accent = opt.key === 'all' ? stage.color : SURFACE_META[opt.key].color;
        return (
          <button
            key={opt.key}
            onClick={() => onChange(opt.key)}
            style={{
              padding: '6px 14px',
              borderRadius: 999,
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              background: isActive ? `${accent}25` : 'transparent',
              color: isActive ? accent : 'var(--ink-mute)',
              transition: 'all 0.2s',
            }}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
