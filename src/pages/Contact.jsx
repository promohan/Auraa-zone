import React from 'react';
import SectionHeader from '../components/SectionHeader/SectionHeader';
import Button from '../components/Button/Button';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page page-padding">
      <div className="max-width-container">
        <SectionHeader subtitle="Find Us" title="Connect With Our Concierge Desk" />

        <div className="contact-grid">
          <div className="contact-info-panel glass-panel">
            <h3>Operating Hours</h3>
            <div className="hours-row"><span>Monday - Sunday</span> <span>10:00 AM - 9:00 PM</span></div>

            <h3 style={{ marginTop: '30px' }}>Direct Lines</h3>
            <p>Reservations: +91 7087060555</p>
            <p>Corporate: jkumarchd@gmail.com</p>

            <div className="map-placeholder">
              {/* <iframe
                title="Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2151328905623!2d-73.98784412341851!3d40.75797873483981!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c258a9a618e47d%3A0xf69c0d959f63567b!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1710000000000!5m2!1sen!2sus"
                >
              </iframe> */}

              <iframe src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d2960.8226123031377!2d76.7744144755801!3d30.72595707458755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzDCsDQzJzMzLjUiTiA3NsKwNDYnMzcuMiJF!5e1!3m2!1sen!2sin!4v1780669702864!5m2!1sen!2sin" 
              width="100%" height="200" style={{ border: 0, marginTop: '20px' }} allowFullScreen="" loading="lazy"></iframe>
            </div>
          </div>

          <form className="contact-form glass-panel" onSubmit={e => e.preventDefault()}>
            <div className="form-group">
              <label>Name</label>
              <input type="text" required />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" required />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea rows="5" required></textarea>
            </div>
            <Button text="Send Secure Message" type="submit" />
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;