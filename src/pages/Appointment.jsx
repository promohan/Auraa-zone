import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader/SectionHeader';
import Button from '../components/Button/Button';
import './Appointment.css';

const Appointment = () => {
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', service: 'Thai Massage', date: '', time: '', notes: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate API or WhatsApp deep link generation logic
    setSubmitted(true);
  };

  return (
    <div className="appointment-page page-padding">
      <div className="max-width-container card-container-sm">
        <SectionHeader subtitle="Reservations" title="Secure Your Healing Space" />

        {submitted ? (
          <div className="success-message glass-panel">
            <h3>Reservation Logged Successfully</h3>
            <p>Thank you, {formData.name}. Our concierge desk will call or WhatsApp you within 15 minutes to lock your treatment slot.</p>
          </div>
        ) : (
          <form className="booking-form glass-panel" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" required value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Mobile Number</label>
                <input type="tel" required value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" required value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Select Therapy</label>
                <select value={formData.service} onChange={e => setFormData({ ...formData, service: e.target.value })}>
                  <option style={{ color: 'black' }} disabled>Select</option>
                  <option style={{ color: 'black' }} >Thai Massage</option>
                  <option style={{ color: 'black' }} >Aroma Therapy</option>
                  <option style={{ color: 'black' }} >Balinese Massage</option>
                  <option style={{ color: 'black' }} >Swedish Massage</option>
                  <option style={{ color: 'black' }} >Deep Tissue Massage</option>
                  <option style={{ color: 'black' }} >Chocolate Massage</option>
                  <option style={{ color: 'black' }} >Full Body Scrub</option>
                  <option style={{ color: 'black' }} >Body Polishing</option>
                  <option style={{ color: 'black' }} >Foot Massage</option>
                  <option style={{ color: 'black' }} >Head Massage</option>
                  <option style={{ color: 'black' }} >Normal Therapy</option>
                </select>
              </div>
              <div className="form-group">
                <label>Preferred Date</label>
                <input type="date" required value={formData.date} onChange={e => setFormData({ ...formData, date: e.target.value })} />
              </div>
            </div>
            <div className="form-group">
              <label>Notes / Special Requests</label>
              <textarea rows="4" value={formData.notes} onChange={e => setFormData({ ...formData, notes: e.target.value })}></textarea>
            </div>
            <Button text="Confirm Instant Booking" type="submit" />
          </form>
        )}
      </div>
    </div>
  );
};

export default Appointment;