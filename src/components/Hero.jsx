import { motion } from 'framer-motion';
import { FiArrowDown } from 'react-icons/fi';
import { HiOutlineMail } from 'react-icons/hi';
import useTypewriter from '../hooks/useTypewriter';
import '../styles/Hero.css';

const roles = [
  'Cybersecurity',
  'Ethical Hacking',
  'Information Security',
  'Security Analysis',
  'Emerging Technologies',
];

const Hero = () => {
  const typed = useTypewriter(roles);

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="hero">
      <div className="hero__hex-field" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} className={`hero__hex hero__hex--${i}`} />
        ))}
      </div>

      <div className="container hero__container">
        <motion.div
          className="hero__status mono-tag"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <span className="hero__status-dot" /> SYSTEM ONLINE — OPERATOR AUTHENTICATED
        </motion.div>

        <motion.h1
          className="hero__name"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="hero__name-line">GAYATHRI</span>
          <span className="hero__name-line text-gradient glow-text">R.G</span>
        </motion.h1>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
        >
          Cybersecurity Enthusiast <span className="hero__dot">•</span> Secure Future Builder
        </motion.p>

        <motion.div
          className="hero__typewriter"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.6 }}
        >
          <span className="hero__prompt">root@gayathri:~$</span>
          <span className="hero__typed">{typed}</span>
          <span className="hero__cursor">_</span>
        </motion.div>

        <motion.div
          className="hero__cta-row"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.6 }}
        >
          <button className="btn btn--primary cursor-interactive" onClick={() => scrollTo('about')}>
            <span>Explore Portfolio</span>
            <FiArrowDown />
          </button>
          <button className="btn btn--ghost cursor-interactive" onClick={() => scrollTo('contact')}>
            <HiOutlineMail />
            <span>Contact Me</span>
          </button>
        </motion.div>
      </div>

      <motion.button
        className="hero__scroll-indicator cursor-interactive"
        onClick={() => scrollTo('about')}
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
      >
        <span className="hero__scroll-line" />
        <span className="mono-tag">SCROLL</span>
      </motion.button>
    </section>
  );
};

export default Hero;
