import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader/SectionHeader';
import { mockServices } from '../data/mockData';
import './Gallery.css';

const Gallery = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className="gallery-page page-padding">
      <div className="max-width-container">
        <SectionHeader subtitle="Visual Sanctuary" title="Explore Our Space & Rituals" />
        
        <div className="gallery-masonry">
          {mockServices.map((item, idx) => (
            <div key={idx} className="gallery-item" onClick={() => setSelectedImg(item.image)}>
              <img src={item.image} alt="Sanctuary scene" loading="lazy" />
              <div className="gallery-overlay">
                <span>View Space</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedImg && (
        <div className="lightbox" onClick={() => setSelectedImg(null)}>
          <img src={selectedImg} alt="Enlarged visual" />
        </div>
      )}
    </div>
  );
};

export default Gallery;