import { motion } from 'framer-motion';

const skills = [
  'Java', 'JSP/Servlets', 'MySQL', 'JavaScript',
  'Python', 'HTML/CSS', 'Tomcat', 'Spring Boot', 'REST API', 'JDBC',
];

const About = () => (
  <section id="about" style={{ background: '#000', padding: '120px 48px', borderTop: '1px solid #111' }}>
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>

      <motion.p
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.5 }}
        style={{ fontSize: 11, color: '#00e5ff', letterSpacing: 4, textTransform: 'uppercase', fontWeight: 600, marginBottom: 16 }}
      >
        // about me
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
        style={{ fontSize: 'clamp(36px,5vw,60px)', fontWeight: 900, letterSpacing: -2, marginBottom: 48, color: '#fff', lineHeight: 1 }}
      >
        WHO AM{' '}
        <span style={{
          color: 'transparent', WebkitTextStroke: '2px #00e5ff',
          textShadow: '0 0 30px rgba(0,229,255,0.3)',
        }}>
          I?
        </span>
      </motion.h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>

        {/* Left — Bio */}
        <motion.div
          initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
        >
          <p style={{
            color: '#666', fontSize: 15, lineHeight: 2,
            borderLeft: '2px solid #00e5ff', paddingLeft: 20,
            marginBottom: 32,
          }}>
            Computer Science student passionate about building robust web applications.
            Experienced in developing full-stack Java applications with JSP, servlets, and MySQL.
            I love creating solutions that solve real-world problems and continuously learning new technologies.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {[
              { label: 'Location',  value: 'India 🇮🇳' },
              { label: 'Focus',     value: 'Full-Stack Java Development' },
              { label: 'Status',    value: 'Open to opportunities ✅' },
            ].map(({ label, value }) => (
              <div key={label} style={{
                display: 'flex', justifyContent: 'space-between',
                padding: '14px 0', borderBottom: '1px solid #111',
              }}>
                <span style={{ color: '#444', fontSize: 13, letterSpacing: 1, textTransform: 'uppercase' }}>{label}</span>
                <span style={{ color: '#fff', fontSize: 13, fontWeight: 500 }}>{value}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right — Skills */}
        <motion.div
          initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p style={{ color: '#444', fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 24 }}>
            Tech Stack
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {skills.map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 + 0.3 }}
                whileHover={{
                  background: '#00e5ff',
                  color: '#000',
                  borderColor: '#00e5ff',
                  boxShadow: '0 0 20px rgba(0,229,255,0.5)',
                }}
                style={{
                  background: 'transparent',
                  border: '1px solid #222',
                  color: '#666',
                  padding: '8px 18px', borderRadius: 50,
                  fontSize: 12, fontWeight: 500,
                  cursor: 'default', transition: 'all 0.2s',
                  letterSpacing: 0.5,
                }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  </section>
);

export default About;