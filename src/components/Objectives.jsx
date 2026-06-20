import { motion } from 'framer-motion';
import { TbTargetArrow } from 'react-icons/tb';
import '../styles/Objectives.css';

const Objectives = () => {
  return (
    <section id="objectives" className="section objectives">
      <div className="objectives__bg" aria-hidden="true">
        <div className="objectives__radar">
          <div className="objectives__radar-sweep" />
        </div>
        <div className="objectives__rings">
          <span /><span /><span />
        </div>
      </div>

      <div className="container objectives__container">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="objectives__icon-wrap"
        >
          <TbTargetArrow />
        </motion.div>

        <span className="section-tag objectives__tag">05 // Mission Trajectory</span>
        <h2 className="objectives__heading">
          Future <span className="text-gradient glow-text">Objectives</span>
        </h2>

        <motion.p
          className="objectives__statement"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          "To pursue advanced knowledge and practical experience in cybersecurity while
          contributing to research, innovation, and the development of secure digital infrastructures."
        </motion.p>

        <div className="objectives__tags">
          {['Research', 'Innovation', 'Secure Infrastructure', 'Continuous Learning'].map((tag, i) => (
            <motion.span
              key={tag}
              className="objectives__pill mono-tag"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.4 }}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Objectives;
