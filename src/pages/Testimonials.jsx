// import React from 'react';
// import SectionHeader from '../components/SectionHeader/SectionHeader';
// import { mockTestimonials } from '../data/mockData';
// import { FaQuoteLeft, FaStar } from 'react-icons/fa';
// import './Testimonials.css';

// const Testimonials = () => {
//   return (
//     <div className="testimonials-page page-padding">
//       <div className="max-width-container">
//         <SectionHeader subtitle="Verified Journals" title="Words From Our Honored Patrons" />
        
//         <div className="testimonials-grid">
//           {mockTestimonials.map(t => (
//             <div key={t.id} className="t-card glass-panel">
//               <FaQuoteLeft className="quote-icon" />
//               <p className="t-text">"{t.text}"</p>
//               <div className="t-stars">
//                 {[...Array(t.rating)].map((_, i) => <FaStar key={i} />)}
//               </div>
//               <div className="t-profile">
//                 <img src={t.img} alt={t.name} />
//                 <div>
//                   <h4>{t.name}</h4>
//                   <span>{t.role}</span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Testimonials;