import { motion } from 'framer-motion';
import {
  MdOutlineWifiTethering,
} from 'react-icons/md';
import {
  TbBugOff, TbRadar2, TbShieldHalfFilled, TbAlertTriangle, TbFingerprint,
} from 'react-icons/tb';
import '../styles/Focus.css';

const focusAreas = [
  {
    icon: <MdOutlineWifiTethering />,
    title: 'Network Security',
    desc: 'Securing data in transit through firewalls, VPNs, and intrusion detection systems.',
  },
  {
    icon: <TbBugOff />,
    title: 'Ethical Hacking',
    desc: 'Probing systems with permission to surface vulnerabilities before attackers do.',
  },
  {
    icon: <TbRadar2 />,
    title: 'Cyber Threat Intelligence',
    desc: 'Collecting and analyzing data to anticipate and understand adversary behavior.',
  },
  {
    icon: <TbShieldHalfFilled />,
    title: 'Security Operations',
    desc: 'Monitoring systems around the clock to detect and respond to active threats.',
  },
  {
    icon: <TbAlertTriangle />,
    title: 'Incident Response',
    desc: 'Containing, eradicating, and recovering from security incidents with speed.',
  },
  {
    icon: <TbFingerprint />,
    title: 'Digital Forensics',
    desc: 'Investigating digital evidence to reconstruct events after a security breach.',
  },
];

const Focus = () => {
  return (
    <section id="focus" className="section focus">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <span className="section-tag">04 // Target Domains</span>
          <h2 className="section-title">Cybersecurity <span>Focus Areas</span></h2>
          <p className="section-sub">The domains I'm actively studying and building toward in my security journey.</p>
        </div>

        <div className="focus__grid">
          {focusAreas.map((area, i) => (
            <motion.div
              key={area.title}
              className="focus-card hud-frame cursor-interactive"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
            >
              <span className="hb-tl" /><span className="hb-tr" /><span className="hb-bl" /><span className="hb-br" />
              <div className="focus-card__scan" />
              <div className="focus-card__icon">{area.icon}</div>
              <h3 className="focus-card__title">{area.title}</h3>
              <p className="focus-card__desc">{area.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Focus;
