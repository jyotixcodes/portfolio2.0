import { motion, AnimatePresence } from 'framer-motion';
import { useEffect } from 'react';

const ProjectModal = ({ project, onClose }) => {
  useEffect(() => {
    const onKey = e => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        onClick={e => e.target === e.currentTarget && onClose()}
        style={{
          position: 'fixed', inset: 0, zIndex: 999,
          background: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24,
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.93, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.93, y: 20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          style={{
            background: '#080808',
            border: '1px solid #00e5ff',
            borderRadius: 4, width: '100%', maxWidth: 680,
            maxHeight: '85vh', overflowY: 'auto',
            boxShadow: '0 0 60px rgba(0,229,255,0.15)',
            position: 'relative',
          }}
        >
          {/* Top glow line */}
          <div style={{ height: 1, background: '#00e5ff', boxShadow: '0 0 15px rgba(0,229,255,0.8)' }}/>

          {/* Header */}
          <div style={{ padding: '28px 32px', borderBottom: '1px solid #111' }}>
            <p style={{ fontSize: 10, color: '#00e5ff', letterSpacing: 3, textTransform: 'uppercase', marginBottom: 12 }}>
              // project_details
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <span style={{ fontSize: 32 }}>{project.icon}</span>
              <h2 style={{ fontSize: 22, fontWeight: 900, color: '#fff', letterSpacing: -0.5 }}>
                {project.title}
              </h2>
            </div>
          </div>

          {/* Close */}
          <motion.button
            whileHover={{ borderColor: '#00e5ff', color: '#00e5ff' }}
            onClick={onClose}
            style={{
              position: 'absolute', top: 20, right: 20,
              background: 'transparent', border: '1px solid #222',
              color: '#555', width: 36, height: 36, borderRadius: 4,
              fontSize: 16, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}
          >
            ✕
          </motion.button>

          {/* Body */}
          <div style={{ padding: '28px 32px' }}>
            <Section title="project_overview">
              <p style={{ color: '#555', fontSize: 14, lineHeight: 1.9 }}>{project.overview}</p>
            </Section>

            <Section title="key_features">
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {project.features.map((f, i) => (
                  <li key={i} style={{
                    color: '#555', fontSize: 13, padding: '7px 0',
                    paddingLeft: 20, position: 'relative',
                    borderBottom: '1px solid #0a0a0a',
                  }}>
                    <span style={{ position: 'absolute', left: 0, color: '#00e5ff', fontWeight: 700 }}>›</span>
                    {f}
                  </li>
                ))}
              </ul>
            </Section>

            <Section title="tech_stack">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {project.tech.map(t => (
                  <span key={t} style={{
                    background: 'transparent', border: '1px solid #222',
                    color: '#555', padding: '5px 14px',
                    borderRadius: 50, fontSize: 11, fontWeight: 500,
                    letterSpacing: 0.5,
                  }}>
                    {t}
                  </span>
                ))}
              </div>
            </Section>

            <Section title="technical_highlights">
              <p style={{ color: '#555', fontSize: 14, lineHeight: 1.9 }}>{project.highlights}</p>
            </Section>

            <div style={{ display: 'flex', gap: 12, marginTop: 28, flexWrap: 'wrap' }}>
              <motion.a
                href={project.liveUrl}
                whileHover={{ background: '#00e5ff', color: '#000', boxShadow: '0 0 25px rgba(0,229,255,0.5)' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: 'transparent', color: '#00e5ff',
                  border: '1px solid #00e5ff',
                  padding: '11px 28px', borderRadius: 50,
                  fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  textDecoration: 'none', letterSpacing: 1,
                  textTransform: 'uppercase', transition: 'all 0.2s',
                }}
              >
                Live Demo ↗
              </motion.a>
              <motion.a
                href={project.githubUrl}
                whileHover={{ borderColor: '#555', color: '#fff' }}
                whileTap={{ scale: 0.97 }}
                style={{
                  background: 'transparent', color: '#444',
                  border: '1px solid #222',
                  padding: '11px 28px', borderRadius: 50,
                  fontSize: 12, fontWeight: 500, cursor: 'pointer',
                  textDecoration: 'none', letterSpacing: 1,
                  textTransform: 'uppercase', transition: 'all 0.2s',
                }}
              >
                GitHub ↗
              </motion.a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

const Section = ({ title, children }) => (
  <div style={{ marginBottom: 28 }}>
    <p style={{ fontSize: 10, color: '#00e5ff', letterSpacing: 3, textTransform: 'uppercase', fontWeight: 600, marginBottom: 12 }}>
      // {title}
    </p>
    {children}
  </div>
);

export default ProjectModal;