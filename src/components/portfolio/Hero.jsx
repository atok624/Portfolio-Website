import React from 'react';
import { FiArrowRight, FiDownload } from 'react-icons/fi';

const Hero = () => (
  <section className="hero section" id="top" aria-labelledby="hero-title">
    <div className="hero-copy">
      <p className="eyebrow">Nicholas Amissah · Full-stack developer</p>
      <h1 id="hero-title">Useful software.<br /><em>Thoughtfully built.</em></h1>
      <p className="hero-intro">I turn complex workflows into practical React and Rails applications, with a growing focus on applying AI and machine learning to useful products.</p>
      <div className="hero-actions">
        <a className="button button-primary" href="#work">Explore my work <FiArrowRight aria-hidden="true" /></a>
        <a className="button button-secondary" href="/assets/Nicholas_Amissah_CV.pdf" target="_blank" rel="noreferrer">Download résumé <FiDownload aria-hidden="true" /><span className="sr-only"> (PDF, opens in a new tab)</span></a>
      </div>
      <p className="availability"><span className="status-dot" aria-hidden="true" />Open to full-time roles, freelance projects and startup collaborations.</p>
    </div>
    <figure className="hero-visual">
      <div className="portrait-frame"><img src="/assets/nicholas-transparent.png" alt="Nicholas Amissah" width="1254" height="1254" fetchpriority="high" /></div>
      <figcaption>Based in Accra, Ghana <span>GMT / UTC+0</span></figcaption>
    </figure>
  </section>
);
export default Hero;
