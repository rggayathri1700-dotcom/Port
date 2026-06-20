import { motion } from 'framer-motion';
import {
  SiC, SiCplusplus, SiPython,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';
import {
  MdSecurity, MdOutlineWifiTethering,
} from 'react-icons/md';
import {
  TbBugOff, TbShieldSearch, TbAlertTriangle, TbRadar2, TbFingerprint,
} from 'react-icons/tb';
import '../styles/Skills.css';

const languages = [
  { icon: <SiC />, name: 'C', level: 'Core Language' },
  { icon: <SiCplusplus />, name: 'C++', level: 'Core Language' },
  { icon: <FaJava />, name: 'Java', level: 'OOP & Backend' },
  { icon: <SiPython />, name: 'Python', level: 'Scripting & Security' },
];

const cyberInterests = [
  { icon: <MdSecurity />, name: 'Cybersecurity' },
  { icon: <TbBugOff />, name: 'Ethical Hacking' },
  { icon: <TbShieldSearch />, name: 'Information Security' },
  { icon: <TbRadar2 />, name: 'Security Analysis' },
  { icon: <MdOutlineWifiTethering />, name: 'Network Security' },
  { icon: <TbFingerprint />, name: 'Digital Forensics' },
  { icon: <TbAlertTriangle />, name: 'Incident Response' },
  { icon: <TbShieldSearch />, name: 'Threat Intelligence' },
];

const cardVariants = {
  hidden: { opacity: 0, y: 26, scale: 0.96 },
  show: (i) => ({
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.5, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] },
  }),
};

const Skills = () => {
  return (
    <section id="skills" className="section skills">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <span className="section-tag">02 // Core Stack</span>
          <h2 className="section-title">Technical <span>Skills</span></h2>
          <p className="section-sub">Languages I build with, and the security domains I'm actively training in.</p>
        </div>

        <h3 className="skills__group-title mono-tag">PROGRAMMING LANGUAGES</h3>
        <div className="skills__lang-grid">
          {languages.map((lang, i) => (
            <motion.div
              key={lang.name}
              className="skill-card hud-frame cursor-interactive"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              whileHover={{ y: -8 }}
            >
              <span className="hb-tl" /><span className="hb-tr" /><span className="hb-bl" /><span className="hb-br" />
              <div className="skill-card__icon">{lang.icon}</div>
              <div className="skill-card__name">{lang.name}</div>
              <div className="skill-card__level mono-tag">{lang.level}</div>
            </motion.div>
          ))}
        </div>

        <h3 className="skills__group-title mono-tag" style={{ marginTop: '3.5rem' }}>CYBERSECURITY INTERESTS</h3>
        <div className="skills__cyber-grid">
          {cyberInterests.map((item, i) => (
            <motion.div
              key={item.name}
              className="cyber-tag-card cursor-interactive"
              custom={i}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              whileHover={{ y: -5, borderColor: 'var(--neon-pink)' }}
            >
              <span className="cyber-tag-card__icon">{item.icon}</span>
              <span className="cyber-tag-card__name">{item.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
