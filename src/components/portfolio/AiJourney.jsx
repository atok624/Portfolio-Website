import React from 'react';
import { FiArrowRight } from 'react-icons/fi';

const AiJourney = () => (
  <section className="ai-section" id="ai" aria-labelledby="ai-title">
    <div className="section ai-layout">
      <div>
        <p className="eyebrow">AI & machine learning</p>
        <h2 id="ai-title">A new layer to<br />how I build.</h2>
        <p className="study-note">MSc Artificial Intelligence & Machine Learning<br /><strong>University of Ghana · In progress</strong></p>
      </div>
      <div className="ai-copy">
        <p className="large-copy">I’m combining my software experience with postgraduate AI/ML study to build applications that turn models into useful product features.</p>
        <p>My undergraduate group project explored machine-learning approaches to skin-disease detection. I’m now developing a stronger foundation in data preparation, model selection and evaluation.</p>
        <div className="ai-focus"><span>Current focus</span><p>Prepare reliable data → build a baseline → measure results → explore practical integration.</p></div>
        <a className="text-link" href="#contact">Have an ML project to work on together? <FiArrowRight aria-hidden="true" /></a>
      </div>
    </div>
  </section>
);
export default AiJourney;
