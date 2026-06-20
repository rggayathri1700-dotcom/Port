import { motion } from 'framer-motion';
import {
  TbBriefcase2, TbCertificate, TbTool, TbCode,
} from 'react-icons/tb';
import '../styles/Certifications.css';

const timelineData = [
  {
    category: 'Industry Simulation',
    icon: <TbBriefcase2 />,
    items: [
      'Mastercard Cybersecurity Job Simulation',
      'Tata Cybersecurity Analyst Job Simulation',
    ],
  },
  {
    category: 'Certification',
    icon: <TbCertificate />,
    items: [
      'Cisco Introduction to Cybersecurity',
      'Learning from Major Cybersecurity Events — OpenLearn',
    ],
  },
  {
    category: 'Workshop',
    icon: <TbTool />,
    items: [
      'Becoming a Cybersecurity Analyst — WsCube Tech',
      'Ethical Hacking and Cybersecurity — Vault of Code',
      'Prompt Engineering — Alo Infotech',
      'Basics of UI/UX — Athena',
    ],
  },
  {
    category: 'Internship',
    icon: <TbCode />,
    items: [
      'Java Internship — Alo Infotech',
    ],
  },
];

const Certifications = () => {
  return (
    <section id="certifications" className="section certs">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <span className="section-tag">03 // Mission Log</span>
          <h2 className="section-title">Certifications & <span>Development</span></h2>
          <p className="section-sub">A timeline of simulations, certifications, workshops, and internship experience.</p>
        </div>

        <div className="certs__timeline">
          <div className="certs__spine" aria-hidden="true" />
          {timelineData.map((block, blockIdx) => (
            <motion.div
              key={block.category}
              className={`certs__node ${blockIdx % 2 === 0 ? 'certs__node--left' : 'certs__node--right'}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="certs__node-marker">
                {block.icon}
              </div>
              <div className="certs__card glass-panel hud-frame">
                <span className="hb-tl" /><span className="hb-tr" /><span className="hb-bl" /><span className="hb-br" />
                <span className="mono-tag certs__card-tag">{block.category}</span>
                <ul className="certs__list">
                  {block.items.map((item) => (
                    <li key={item} className="certs__list-item">
                      <span className="certs__bullet" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
