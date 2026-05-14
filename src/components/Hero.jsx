import { motion } from 'framer-motion';
import Threads from '../bits/Threads';

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 32 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.8, delay, ease: 'easeOut' },
});

const Hero = () => (
  <section
    id="home"
    style={{
      position: 'relative', width: '100%', height: '100vh',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      overflow: 'hidden', background: '#000000',
    }}
  >
    {/* Threads animation */}
    <Threads
      color={[0, 0.9, 1]}
      amplitude={1.2}
      distance={0}
      enableMouseInteraction={true}
    />

    {/* Dark overlay */}
    <div style={{
      position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
      background: 'rgba(0,0,0,0.6)',
    }}/>

    {/* Bottom fade */}
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      height: 220, zIndex: 3, pointerEvents: 'none',
      background: 'linear-gradient(to top, #000 0%, transparent 100%)',
    }}/>

    {/* Content */}
    <div style={{
      position: 'relative', zIndex: 10,
      textAlign: 'center', maxWidth: 800,
      padding: '0 32px', marginTop: 60,
    }}>

      {/* Tag line above name */}
      <motion.p
        {...fadeUp(0.1)}
        style={{
          fontSize: 11, color: '#00e5ff',
          letterSpacing: 4, textTransform: 'uppercase',
          fontWeight: 600, marginBottom: 20,
        }}
      >
        Full-Stack Java Developer
      </motion.p>

      {/* Name */}
      <motion.div {...fadeUp(0.2)} style={{ marginBottom: 24 }}>
        <h1 style={{
          fontSize: 'clamp(60px, 12vw, 120px)',
          fontWeight: 900, lineHeight: 0.9,
          letterSpacing: -4, margin: 0, color: '#fff',
        }}>
          <span style={{ display: 'block' }}>JYOTI</span>
          <span style={{
            display: 'block',
            color: 'transparent',
            WebkitTextStroke: '2px #00e5ff',
            textShadow: '0 0 40px rgba(0,229,255,0.4)',
          }}>
            KARMAKAR
          </span>
        </h1>
      </motion.div>

      {/* Subtitle */}
      <motion.p
        {...fadeUp(0.4)}
        style={{
          color: '#666', fontSize: 15, lineHeight: 1.8,
          maxWidth: 500, margin: '0 auto 40px',
        }}
      >
        I build reliable web applications with Java &amp; logic.
        Turning ideas into real, scalable products.
      </motion.p>

      {/* Button */}
      <motion.div {...fadeUp(0.55)} style={{ display: 'flex', gap: 16, justifyContent: 'center' }}>
        <motion.a
          href="#projects"
          whileHover={{
            scale: 1.05,
            boxShadow: '0 0 40px rgba(0,229,255,0.6), 0 0 80px rgba(0,229,255,0.3)',
            background: '#00e5ff',
            color: '#000',
          }}
          whileTap={{ scale: 0.97 }}
          style={{
            background: 'transparent',
            color: '#00e5ff',
            border: '1px solid #00e5ff',
            padding: '16px 40px', borderRadius: 50,
            fontSize: 14, fontWeight: 600,
            cursor: 'pointer', textDecoration: 'none',
            letterSpacing: 1, textTransform: 'uppercase',
            boxShadow: '0 0 20px rgba(0,229,255,0.3)',
            transition: 'all 0.3s',
            display: 'inline-block',
          }}
        >
          View My Work
        </motion.a>

        <motion.a
          href="/resume"
          whileHover={{ scale: 1.05, color: '#fff', borderColor: '#fff' }}
          whileTap={{ scale: 0.97 }}
          style={{
            background: 'transparent',
            color: '#555', border: '1px solid #333',
            padding: '16px 40px', borderRadius: 50,
            fontSize: 14, fontWeight: 500,
            cursor: 'pointer', textDecoration: 'none',
            letterSpacing: 1, textTransform: 'uppercase',
            transition: 'all 0.3s',
            display: 'inline-block',
          }}
        >
          Resume
        </motion.a>
      </motion.div>

      {/* Avatar */}
      <motion.div
        {...fadeUp(0.7)}
        style={{ marginTop: 48, display: 'flex', justifyContent: 'center' }}
      >
        <div style={{
          width: 72, height: 72, borderRadius: '50%',
          border: '1px solid #00e5ff',
          padding: 3,
          boxShadow: '0 0 20px rgba(0,229,255,0.4), 0 0 60px rgba(0,229,255,0.15)',
        }}>
          <img
            src="https://ui-avatars.com/api/?name=Jyoti+Karmakar&background=00e5ff&color=000&size=200"
            alt="Jyoti Karmakar"
            style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
          />
        </div>
      </motion.div>
    </div>

    {/* Scroll indicator */}
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
      style={{
        position: 'absolute', bottom: 28, left: '50%',
        transform: 'translateX(-50%)', zIndex: 10,
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        color: '#333', fontSize: 10, letterSpacing: 3, textTransform: 'uppercase',
      }}
    >
      <div style={{
        width: 1, height: 40,
        background: 'linear-gradient(to bottom, #00e5ff, transparent)',
        animation: 'scrollLine 2.5s ease-in-out infinite',
      }}/>
      scroll
    </motion.div>

    <style>{`
      @keyframes scrollLine {
        0%   { opacity:0; transform:scaleY(0); transform-origin:top; }
        60%  { opacity:1; transform:scaleY(1); }
        100% { opacity:0; }
      }
    `}</style>
  </section>
);

export default Hero;