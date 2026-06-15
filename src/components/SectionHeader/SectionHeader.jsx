import React from 'react';
import './SectionHeader.css';

const SectionHeader = ({ subtitle, title, centered = true }) => {
  return (
    <div className={`section-header ${centered ? 'text-center' : ''}`}>
      <span className="subtitle">{subtitle}</span>
      <h2 className="title">{title}</h2>
      <div className="gold-divider"></div>
    </div>
  );
};

export default SectionHeader;