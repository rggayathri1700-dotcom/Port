import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineMail, HiOutlinePhone } from 'react-icons/hi';
import { FiSend, FiGithub, FiLinkedin } from 'react-icons/fi';
import '../styles/Contact.css';

const contactInfo = [
  { icon: <HiOutlineMail />, label: 'Email', value: 'rggayathri1700@gmail.com', href: 'mailto:rggayathri1700@gmail.com' },
  { icon: <HiOutlinePhone />, label: 'Phone', value: '+91 8248913501', href: 'tel:+918248913501' },
  { icon: <FiGithub />, label: 'GitHub', value: 'rggayathri1700-dotcom', href: 'https://github.com/rggayathri1700-dotcom' },
  { icon: <FiLinkedin />, label: 'LinkedIn', value: 'gayathri-r-g-a39a8b384', href: 'https://linkedin.com/in/gayathri-r-g-a39a8b384' },
];

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => {
      setStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1200);
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="section-head" data-aos="fade-up">
          <span className="section-tag">06 // Establish Connection</span>
          <h2 className="section-title">Contact <span>Me</span></h2>
          <p className="section-sub">Have an opportunity, project, or just want to talk security? Send a transmission.</p>
        </div>

        <div className="contact__grid">
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="contact__info-title">Direct Channels</h3>
            <p className="contact__info-desc">
              All channels are monitored. Expect a response within a reasonable window — operator is currently focused on academics and security upskilling.
            </p>

            <div className="contact__info-list">
              {contactInfo.map((info) => (
                <a
                  key={info.label}
                  href={info.href}
                  target={info.href.startsWith('http') ? '_blank' : undefined}
                  rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="contact__info-item hud-frame cursor-interactive"
                >
                  <span className="hb-tl" /><span className="hb-tr" /><span className="hb-bl" /><span className="hb-br" />
                  <span className="contact__info-icon">{info.icon}</span>
                  <span>
                    <span className="mono-tag contact__info-label">{info.label}</span>
                    <span className="contact__info-value">{info.value}</span>
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.form
            className="contact__form glass-panel hud-frame"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
          >
            <span className="hb-tl" /><span className="hb-tr" /><span className="hb-bl" /><span className="hb-br" />
            <span className="mono-tag contact__form-tag">// new_transmission.form</span>

            <div className="contact__form-row">
              <div className="contact__field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" />
              </div>
              <div className="contact__field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" />
              </div>
            </div>

            <div className="contact__field">
              <label htmlFor="subject">Subject</label>
              <input id="subject" name="subject" type="text" required value={form.subject} onChange={handleChange} placeholder="What's this about?" />
            </div>

            <div className="contact__field">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" required rows={5} value={form.message} onChange={handleChange} placeholder="Type your message..." />
            </div>

            <button type="submit" className="btn btn--primary contact__submit cursor-interactive" disabled={status === 'sending'}>
              <span>{status === 'sending' ? 'Transmitting...' : status === 'sent' ? 'Message Sent!' : 'Send Message'}</span>
              <FiSend />
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
