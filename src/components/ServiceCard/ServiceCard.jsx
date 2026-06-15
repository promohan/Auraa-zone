import React from 'react';
import Button from '../Button/Button';
import './ServiceCard.css';

const ServiceCard = ({ service }) => {
  return (
    <div className="service-card glass-panel">
      <div className="card-img-wrapper">
        <img src={service.image} alt={service.title} className="card-img" />
      </div>
      <div className="card-content">
        <h3 className="card-title">{service.title}</h3>
        <p className="card-desc">{service.desc}</p>
        {service.benefits && (
          <ul className="card-benefits">
            {service.benefits.map((b, idx) => <li key={idx}>✓ {b}</li>)}
          </ul>
        )}
        <div className="card-meta">
          <span className="card-duration">{service.duration}</span>
          <span className="card-price">{service.price}</span>
        </div>
        <Button text="Book Now" to="/appointment" variant="outline" />
      </div>
    </div>
  );
};

export default ServiceCard;