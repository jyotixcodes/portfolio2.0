import { motion } from 'framer-motion';

const links = [
  { label: 'GitHub',   icon: '↗', href: 'https://github.com/',      primary: true  },
  { label: 'LinkedIn', icon: '↗', href: 'https://linkedin.com/',    primary: false },
  { label: 'Email',    icon: '↗', href: 'mailto:jyoti@example.com', primary: false },
];

const Contact = () => (
  <section id="contact" style={{ background: '#000', padding: '120px 48px 80px', borderTop: '1px solid #111' }}>
    <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>

      <motion.p
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.5 }}
        style={{ fontSize: 11, color: '#00e5ff', letterSpacing: 4, textTransform: 'uppercase', fontWeight: 600, marginBottom: 16 }}
      >
        // get in touch
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
        style={{ fontSize: 'clamp(36px,5vw,60px)', fontWeight: 900, letterSpacing: -2, marginBottom: 20, color: '#fff', lineHeight: 1 }}
      >
        LET&apos;S{' '}
        <span style={{
          color: 'transparent', WebkitTextStroke: '2px #00e5ff',
          textShadow: '0 0 30px rgba(0,229,255,0.3)',
        }}>
          CONNECT
        </span>
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.2 }}
        style={{ color: '#444', fontSize: 15, lineHeight: 1.8, marginBottom: 56, maxWidth: 460, margin: '0 auto 56px' }}
      >
        Open to collaborations, internships and exciting opportunities.
        Let&apos;s build something great together.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }}
        style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}
      >
        {links.map(({ label, icon, href, primary }) => (
          <motion.a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            whileHover={{
              scale: 1.05,
              background: primary ? '#00e5ff' : 'transparent',
              color: primary ? '#000' : '#fff',
              borderColor: primary ? '#00e5ff' : '#555',
              boxShadow: primary ? '0 0 30px rgba(0,229,255,0.5)' : 'none',
            }}
            whileTap={{ scale: 0.97 }}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              background: 'transparent',
              border: primary ? '1px solid #00e5ff' : '1px solid #222',
              color: primary ? '#00e5ff' : '#555',
              padding: '13px 32px', borderRadius: 50,
              fontSize: 12, fontWeight: 600,
              cursor: 'pointer', textDecoration: 'none',
              letterSpacing: 1, textTransform: 'uppercase',
              transition: 'all 0.25s',
              boxShadow: primary ? '0 0 15px rgba(0,229,255,0.2)' : 'none',
            }}
          >
            {label} <span style={{ fontSize: 10 }}>{icon}</span>
          </motion.a>
        ))}
      </motion.div>

      {/* Footer */}
      <motion.div
        initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
        viewport={{ once: true }} transition={{ delay: 0.5 }}
        style={{
          marginTop: 100, paddingTop: 32,
          borderTop: '1px solid #111',
          display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 16,
          color: '#333', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase',
        }}
      >
        <span>© 2026 Jyoti Karmakar</span>
        <span style={{
          width: 4, height: 4, borderRadius: '50%',
          background: '#00e5ff', boxShadow: '0 0 8px rgba(0,229,255,0.8)',
        }}/>
        <span>Built with React + Vite</span>
      </motion.div>
    </div>

    <style>{`
      @keyframes pulse {
        0%,100% { opacity:0.4; transform:scale(1);   }
        50%      { opacity:1;   transform:scale(1.5); }
      }
    `}</style>
  </section>
);

export default Contact;