import { motion } from 'framer-motion';
import { RESOURCES, FOUNDER_STORIES } from '../data/playbook';
import { useLang } from '../i18n/LangContext';
import { UI } from '../i18n/ui';

export default function Resources() {
  const { lang } = useLang();
  return (
    <section className="chapter" id="resources" style={{ minHeight: 'auto', paddingBlock: '10vh' }}>
      <div className="chapter-inner">
        <div className="chapter-eyebrow">
          <span className="chip">∞</span>
          <span>{UI.res_eyebrow[lang]}</span>
        </div>

        <h2 className="chapter-title" style={{ fontSize: 'clamp(32px, 4.5vw, 56px)' }}>
          {UI.res_title[lang]}
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))',
            gap: 16,
            marginTop: 40,
            marginBottom: 56,
          }}
        >
          {RESOURCES.map((r, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="panel"
              style={{ padding: '22px 24px' }}
            >
              <div className="mono" style={{ fontSize: 10, color: 'var(--coral)', marginBottom: 8 }}>
                {UI.res_read[lang]}
              </div>
              <div className="serif" style={{ fontSize: 19, marginBottom: 6, color: 'var(--ink)' }}>
                {r.title[lang]}
              </div>
              <div style={{ fontSize: 13, color: 'var(--ink-mute)', lineHeight: 1.55 }}>{r.desc[lang]}</div>
            </motion.div>
          ))}
        </div>

        <div className="divider" style={{ margin: '32px 0' }} />

        <div className="mono" style={{ color: 'var(--ink-mute)', fontSize: 11, marginBottom: 20 }}>
          {UI.res_stories[lang]}
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 12,
          }}
        >
          {FOUNDER_STORIES.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              style={{
                padding: 18,
                background: 'var(--bg-1)',
                border: '1px solid var(--line)',
                borderRadius: 'var(--r-md)',
              }}
            >
              <div className="mono" style={{ fontSize: 10, color: 'var(--amber)', marginBottom: 6 }}>
                {s.tag[lang]}
              </div>
              <div className="serif" style={{ fontSize: 17, color: 'var(--ink)', marginBottom: 6 }}>
                {s.name[lang]}
              </div>
              <div style={{ fontSize: 13, color: 'var(--ink-mute)', lineHeight: 1.55 }}>{s.note[lang]}</div>
            </motion.div>
          ))}
        </div>

        <div
          style={{
            marginTop: 64,
            padding: '32px 28px',
            background: 'linear-gradient(135deg, rgba(217, 119, 87, 0.1), rgba(126, 196, 240, 0.06))',
            border: '1px solid var(--line-strong)',
            borderRadius: 'var(--r-lg)',
            display: 'flex',
            gap: 28,
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div className="mono" style={{ fontSize: 10, color: 'var(--coral)', marginBottom: 6 }}>
              {UI.res_program_label[lang]}
            </div>
            <div className="serif" style={{ fontSize: 22, color: 'var(--ink)', marginBottom: 6 }}>
              {UI.res_program_title[lang]}
            </div>
            <div style={{ fontSize: 14, color: 'var(--ink-dim)', maxWidth: 580 }}>{UI.res_program_body[lang]}</div>
          </div>
          <a href="https://anthropic.com" target="_blank" rel="noreferrer" className="btn-primary">
            {UI.res_visit[lang]} <span className="arrow">→</span>
          </a>
        </div>

        <footer
          style={{
            marginTop: 80,
            paddingTop: 28,
            borderTop: '1px solid var(--line)',
            display: 'flex',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
            color: 'var(--ink-mute)',
            fontFamily: 'var(--font-mono)',
            fontSize: 10,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          <span>{UI.res_footer_l[lang]}</span>
          <span>{UI.res_footer_r[lang]}</span>
        </footer>
      </div>
    </section>
  );
}
