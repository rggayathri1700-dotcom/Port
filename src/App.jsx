import { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import CyberBackground from './components/CyberBackground';
import CursorGlow from './components/CursorGlow';
import ScrollProgress from './components/ScrollProgress';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Focus from './components/Focus';
import Objectives from './components/Objectives';
import Contact from './components/Contact';
import Footer from './components/Footer';

import './styles/App.css';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
    });
  }, []);

  useEffect(() => {
    if (!loading) {
      // Refresh AOS once real content has mounted post-loader
      AOS.refreshHard();
    }
  }, [loading]);

  return (
    <>
      <Loader onFinish={() => setLoading(false)} />

      {!loading && (
        <div className="app">
          <a href="#main" className="skip-link">Skip to main content</a>
          <CyberBackground />
          <CursorGlow />
          <ScrollProgress />
          <Navbar />

          <main id="main">
            <Hero />
            <About />
            <Skills />
            <Certifications />
            <Focus />
            <Objectives />
            <Contact />
          </main>

          <Footer />
        </div>
      )}
    </>
  );
}

export default App;
