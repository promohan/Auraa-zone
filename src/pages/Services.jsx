import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader/SectionHeader';
import ServiceCard from '../components/ServiceCard/ServiceCard';
import { mockServices } from '../data/mockData';
import './Services.css';

const Services = () => {
  const [activeTab, setActiveTab] = useState('All');
  const categories = ['All', 'Massage', 'Therapy', 'Spa', 'Facilities'];

  const filteredServices = activeTab === 'All' 
    ? mockServices 
    : mockServices.filter(s => s.category === activeTab);

  return (
    <div className="services-page page-padding">
      <div className="max-width-container">
        <SectionHeader subtitle="Therapeutic Menu" title="Premium Spa Handcrafted Packages" />

        <div className="filter-tabs">
          {categories.map(cat => (
            <button 
              key={cat} 
              className={`tab-btn ${activeTab === cat ? 'active' : ''}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="services-grid">
          {filteredServices.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;