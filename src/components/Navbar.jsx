import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = ['About', 'Projects', 'Contact'];

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '18px 48px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: scrolled ? 'rgba(0,0,0,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,229,255,0.1)' : '1px solid transparent',
        transition: 'all 0.3s ease',
      }}
    >
      {/* Logo */}
      <motion.a href="#home" whileHover={{ scale: 1.05 }} style={{ textDecoration: 'none' }}>
        <span style={{
          fontSize: 20, fontWeight: 900, color: '#fff',
          letterSpacing: 1,
        }}>
          JK<span style={{ color: '#00e5ff' }}>.</span>
        </span>
      </motion.a>

      {/* Links */}
      <ul style={{ display: 'flex', gap: 36, listStyle: 'none' }}>
        {links.map((link, i) => (
          <motion.li
            key={link}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * i + 0.3 }}
          >
            <a
              href={`#${link.toLowerCase()}`}
              style={{
                color: '#555', fontSize: 12, fontWeight: 500,
                textDecoration: 'none', letterSpacing: 2,
                textTransform: 'uppercase',
                transition: 'color 0.2s',
              }}
              onMouseEnter={e => e.target.style.color = '#00e5ff'}
              onMouseLeave={e => e.target.style.color = '#555'}
            >
              {link}
            </a>
          </motion.li>
        ))}
      </ul>

      {/* CTA */}
      <motion.a
        href="mailto:jyoti@example.com"
        whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(0,229,255,0.5)' }}
        whileTap={{ scale: 0.97 }}
        style={{
          background: 'transparent',
          color: '#00e5ff',
          border: '1px solid #00e5ff',
          padding: '9px 24px', borderRadius: 50,
          fontSize: 12, fontWeight: 600,
          cursor: 'pointer', textDecoration: 'none',
          letterSpacing: 1, textTransform: 'uppercase',
          transition: 'all 0.2s',
          boxShadow: '0 0 12px rgba(0,229,255,0.2)',
        }}
      >
        Hire Me
      </motion.a>
    </motion.nav>
  );
};

export default Navbar;