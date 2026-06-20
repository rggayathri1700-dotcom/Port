import { motion } from 'framer-motion';
import { HiOutlineAcademicCap, HiOutlineLocationMarker } from 'react-icons/hi';
import { PiGraduationCapDuotone } from 'react-icons/pi';
import { TbCertificate } from 'react-icons/tb';
import '../styles/About.css';

const stats = [
  { icon: <TbCertificate />, label: 'CGPA', value: '8.68', accent: 'cyan' },
  { icon: <PiGraduationCapDuotone />, label: 'College', value: 'Arunachala College of Engineering for Women', accent: 'purple' },
  { icon: <HiOutlineAcademicCap />, label: 'University', value: 'Anna University', accent: 'pink' },
  { icon: <HiOutlineLocationMarker />, label: 'Location', value: 'Marthandam, Tamil Nadu', accent: 'cyan' },
];

const About = () => {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <span className="section-tag">01 // Operator Profile</span>
          <h2 className="section-title">About <span>Me</span></h2>
        </div>

        <div className="about__grid">
          <motion.div
            className="about__summary glass-panel hud-frame"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="hb-tl" /><span className="hb-tr" /><span className="hb-bl" /><span className="hb-br" />
            <span className="mono-tag about__file-tag">// dossier.txt</span>
            <p className="about__text">
              Passionate Computer Science Engineering student with a growing interest in
              <strong className="text-gradient"> cybersecurity, ethical hacking, information security,</strong> and
              secure computing practices. Dedicated to continuous learning and developing technical
              expertise to contribute to the future of secure digital infrastructures.
            </p>
            <div className="about__role-line">
              <span className="about__role-badge">Cybersecurity Enthusiast</span>
              <span className="about__role-badge">CSE Student</span>
              <span className="about__role-badge">2024 – 2028</span>
            </div>
          </motion.div>

          <div className="about__stats">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className={`about__stat-card glass-panel about__stat-card--${stat.accent}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6 }}
              >
                <div className="about__stat-icon">{stat.icon}</div>
                <div>
                  <div className="about__stat-label mono-tag">{stat.label}</div>
                  <div className="about__stat-value">{stat.value}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
