import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import projects from '../data/projects';
import ProjectModal from './ProjectModal';

const ProjectCard = ({ project, index, onClick }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    whileHover={{ y: -6 }}
    onClick={() => onClick(project)}
    style={{
      background: '#080808',
      border: '1px solid #111',
      borderRadius: 4, overflow: 'hidden', cursor: 'pointer',
      transition: 'border-color 0.3s, box-shadow 0.3s',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = '#00e5ff';
      e.currentTarget.style.boxShadow = '0 0 30px rgba(0,229,255,0.1)';
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = '#111';
      e.currentTarget.style.boxShadow = 'none';
    }}
  >
    {/* Top cyan line */}
    <div style={{
      height: 1,
      background: index % 2 === 0 ? '#00e5ff' : '#333',
      boxShadow: index % 2 === 0 ? '0 0 10px rgba(0,229,255,0.8)' : 'none',
    }}/>

    {/* Icon */}
    <div style={{
      height: 120, display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: '#050505', borderBottom: '1px solid #111',
      fontSize: 40, position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at center, rgba(0,229,255,0.04), transparent)',
      }}/>
      <span style={{ position: 'relative', zIndex: 1, filter: 'drop-shadow(0 0 10px rgba(0,229,255,0.3))' }}>
        {project.icon}
      </span>
    </div>

    {/* Body */}
    <div style={{ padding: '20px 22px 22px' }}>
      <h3 style={{ fontSize: 14, fontWeight: 700, color: '#fff', marginBottom: 8, letterSpacing: 0.5 }}>
        {project.title}
      </h3>
      <p style={{ color: '#444', fontSize: 12, lineHeight: 1.7, marginBottom: 16 }}>
        {project.desc}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {project.tags.map(tag => (
          <span key={tag} style={{
            background: 'transparent', border: '1px solid #222',
            color: '#555', padding: '3px 10px',
            borderRadius: 50, fontSize: 10, fontWeight: 500,
            letterSpacing: 0.5,
          }}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

const Projects = () => {
  const [showAll,  setShowAll]  = useState(false);
  const [selected, setSelected] = useState(null);

  const featured = projects.filter(p => p.featured);
  const extra    = projects.filter(p => !p.featured);
  const visible  = showAll ? [...featured, ...extra] : featured;

  return (
    <section id="projects" style={{ background: '#000', padding: '120px 48px', borderTop: '1px solid #111' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <motion.p
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5 }}
          style={{ fontSize: 11, color: '#00e5ff', letterSpacing: 4, textTransform: 'uppercase', fontWeight: 600, marginBottom: 16 }}
        >
          // featured projects
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
          style={{ fontSize: 'clamp(36px,5vw,60px)', fontWeight: 900, letterSpacing: -2, marginBottom: 56, color: '#fff', lineHeight: 1 }}
        >
          THINGS I&apos;VE{' '}
          <span style={{
            color: 'transparent', WebkitTextStroke: '2px #00e5ff',
            textShadow: '0 0 30px rgba(0,229,255,0.3)',
          }}>
            BUILT
          </span>
        </motion.h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(310px, 1fr))',
          gap: 16, marginBottom: 48,
        }}>
          <AnimatePresence>
            {visible.map((p, i) => (
              <ProjectCard key={p.id} project={p} index={i} onClick={setSelected} />
            ))}
          </AnimatePresence>
        </div>

        <div style={{ textAlign: 'center' }}>
          <motion.button
            whileHover={{
              borderColor: '#00e5ff', color: '#00e5ff',
              boxShadow: '0 0 20px rgba(0,229,255,0.3)',
            }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowAll(v => !v)}
            style={{
              background: 'transparent', border: '1px solid #333',
              color: '#555', padding: '12px 36px', borderRadius: 50,
              fontSize: 12, fontWeight: 500, cursor: 'pointer',
              letterSpacing: 2, textTransform: 'uppercase', transition: 'all 0.2s',
            }}
          >
            {showAll ? 'Show fewer ↑' : 'Show more projects ↓'}
          </motion.button>
        </div>
      </div>

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
};

export default Projects;