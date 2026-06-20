import { FiGithub, FiLinkedin, FiArrowUp } from 'react-icons/fi';
import '../styles/Footer.css';

const Footer = () => {
  const year = new Date().getFullYear();

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <h3 className="footer__name text-gradient">Gayathri R.G</h3>
          <p className="footer__role mono-tag">Cybersecurity Enthusiast</p>
        </div>

        <div className="footer__socials">
          <a
            href="https://github.com/rggayathri1700-dotcom"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-link cursor-interactive"
            aria-label="GitHub profile"
          >
            <FiGithub />
          </a>
          <a
            href="https://linkedin.com/in/gayathri-r-g-a39a8b384"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-link cursor-interactive"
            aria-label="LinkedIn profile"
          >
            <FiLinkedin />
          </a>
        </div>

        <button className="footer__top-btn cursor-interactive" onClick={scrollTop} aria-label="Back to top">
          <FiArrowUp />
        </button>
      </div>

      <div className="footer__divider" />

      <div className="container footer__bottom">
        <p className="mono-tag">© {year} Gayathri R.G. All rights reserved.</p>
        <p className="mono-tag footer__built">Built with React, Framer Motion & a little paranoia.</p>
      </div>
    </footer>
  );
};

export default Footer;
