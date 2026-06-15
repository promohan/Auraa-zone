import React from 'react';
import SectionHeader from '../components/SectionHeader/SectionHeader';
import './About.css';

const About = () => {
  return (
    <div className="about-page page-padding">
      <div className="max-width-container">
        <SectionHeader subtitle="Our Legacy" title="Sanctuary of Complete Renewal" />
        
        <div className="about-grid">
          <div className="about-img-frame">
            <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80" alt="Spa environment" />
          </div>
          <div className="about-text-content">
            <h3>Our Story</h3>
            <p>Founded on principles of holistic body alignment and supreme luxury, Auraa Zone Family Spa provides a dedicated environment for families and individuals looking to completely disconnect from modern operational stress vectors.</p>
            
            <div className="vision-mission-grid">
              <div className="vm-box glass-panel">
                <h4>Vision</h4>
                <p>To establish globally comparable benchmarks in restorative personal therapeutics and luxury day spa hospitality management.</p>
              </div>
              <div className="vm-box glass-panel">
                <h4>Mission</h4>
                <p>Delivering consistent customized therapy execution within uncompromising sterile luxury properties.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;