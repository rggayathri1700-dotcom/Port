import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/Loader.css';

const bootLines = [
  'INITIALIZING SECURE SHELL...',
  'AUTHENTICATING OPERATOR: GAYATHRI_RG',
  'DECRYPTING PORTFOLIO MODULES...',
  'LOADING THREAT INTELLIGENCE FEED...',
  'ACCESS GRANTED.',
];

const Loader = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [lineIndex, setLineIndex] = useState(0);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    const progressTimer = setInterval(() => {
      setProgress((p) => {
        const next = p + Math.random() * 14 + 6;
        return next >= 100 ? 100 : next;
      });
    }, 180);

    return () => clearInterval(progressTimer);
  }, []);

  useEffect(() => {
    const lineTimer = setInterval(() => {
      setLineIndex((i) => (i < bootLines.length - 1 ? i + 1 : i));
    }, 420);
    return () => clearInterval(lineTimer);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const t = setTimeout(() => setExit(true), 450);
      const t2 = setTimeout(() => onFinish(), 1050);
      return () => { clearTimeout(t); clearTimeout(t2); };
    }
  }, [progress, onFinish]);

  return (
    <AnimatePresence>
      {!exit && (
        <motion.div
          className="loader"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="loader__bar-wrap"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="loader__logo">
              <span className="text-gradient">G</span>
              <span className="loader__logo-sub">RG</span>
            </div>

            <div className="loader__terminal mono-tag" aria-live="polite">
              {bootLines.slice(0, lineIndex + 1).map((line, i) => (
                <div key={i} className="loader__line">
                  <span className="loader__prompt">&gt;</span> {line}
                </div>
              ))}
            </div>

            <div className="loader__bar-track">
              <motion.div
                className="loader__bar-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="loader__percent mono-tag">{Math.floor(progress)}%</div>
          </motion.div>

          <div className="loader__corner loader__corner--tl" />
          <div className="loader__corner loader__corner--tr" />
          <div className="loader__corner loader__corner--bl" />
          <div className="loader__corner loader__corner--br" />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Loader;
