import React, { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from '../components/SectionHeader/SectionHeader';
import ServiceCard from '../components/ServiceCard/ServiceCard';
import Button from '../components/Button/Button';
import { mockServices } from '../data/mockData';
import { FaAward, FaCrown, FaShieldAlt } from 'react-icons/fa';

// Import Swiper Core and required layout styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import 'swiper/css/effect-fade'; // Critical for the premium fade mechanics
import './Home.css';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const statsRef = useRef(null);
  const swiperRef = useRef(null);

  // GSAP animation blueprint for sliding content frames
  const animateSlideContent = (activeSlide) => {
    if (!activeSlide) return;

    const title = activeSlide.querySelector('.hero-title');
    const sub = activeSlide.querySelector('.hero-sub');
    const btns = activeSlide.querySelector('.hero-btns');

    const tl = gsap.timeline();

    // Clear styles instantly before triggering keyframes
    tl.set([title, sub, btns], { clearProps: "all" });

    tl.fromTo(title, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
      .fromTo(sub, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }, '-=0.4')
      .fromTo(btns, { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out' }, '-=0.3');
  };

  useEffect(() => {
    // Scroll-triggered metrics counter sequence
    gsap.fromTo('.stat-num',
      { textContent: '0' },
      {
        textContent: (i, target) => target.getAttribute('data-target'),
        duration: 2.5,
        ease: 'power3.out',
        snap: { textContent: 1 },
        scrollTrigger: {
          trigger: statsRef.current,
          start: 'top 85%',
        }
      }
    );
  }, []);

  const slides = [
      {
      title: 'The Ultimate',
      highlight: 'Oasis Routine',
      sub: 'Indulge in certified Swedish circulatory routines, authentic Thai massage configurations, and premium skin scrub treatments.',
      img: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1920&q=90'
    },
        {
      title: 'Reclaim Your',
      highlight: 'Inner Glow',
      sub: 'Experience pristine, private therapy sessions designed around anatomical correction and authentic herbal infusions.',
      img: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1920&q=90'
    },
    {
      title: 'Auraazone Family Spa',
      highlight: 'Premium Care',
      sub: 'Step inside our luxurious gold-luminescent sanctuaries tailored for elite mind and deep muscle restoration.',
      img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1920&q=90'
    },

  
  ];

  return (
    <div className="home-page">
      {/* Hero Crossfade Section */}
      <section className="hero-section">
        <Swiper
          modules={[Autoplay, Pagination, Navigation, EffectFade]}
          effect={'fade'} // Swapper crossfade configuration
          fadeEffect={{ crossFade: true }} // Disposes background image bleeding
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          loop={true}
          speed={1000} // Speed of the crossfade transition
          pagination={{ clickable: true, dynamicBullets: true }}
          navigation={true}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            // Fire layout animation on the initial frame load
            setTimeout(() => {
              const initialActive = swiper.el.querySelector('.swiper-slide-active');
              animateSlideContent(initialActive);
            }, 100);
          }}
          onSlideChange={(swiper) => {
            // Re-trigger text reveal smoothly whenever the slide changes
            const activeSlide = swiper.el.querySelector(`.swiper-slide[data-swiper-slide-index="${swiper.realIndex}"]`);
            animateSlideContent(activeSlide);
          }}
          className="hero-swiper"
        >
          {slides.map((slide, idx) => (
            <SwiperSlide
              key={idx}
              style={{ backgroundImage: `linear-gradient(rgba(10, 10, 10, 0.65), rgba(10, 10, 10, 0.65)), url(${slide.img})` }}
            >
              <div className="hero-content">
                <h1 className="hero-title">
                  {slide.title} <span className="text-gold">{slide.highlight}</span>
                </h1>
                <p className="hero-sub">{slide.sub}</p>
                <div className="hero-btns">
                  <Button text="Book Appointment" to="/appointment" />
                  <Button text="Explore Services" to="/services" variant="outline" />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </section>

      {/* Featured Services */}
      <section className="home-section max-width-container">
        <SectionHeader subtitle="Pure Indulgence" title="Our Featured Therapies" />
        <div className="services-grid">
          {mockServices.slice(0, 3).map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
        <div className="services-actions-wrapper">
          <Button text="More Services" to="/services" />
        </div>
        {/* <Button className="more-services-btn" text="More Services" to="/services"  /> */}
        {/* <Button text="More Services" to="/services" variant="outline" /> */}
      </section>

      {/* Stats Section */}
      <section ref={statsRef} className="stats-section glass-panel">
        <div className="stats-container max-width-container">
          <div className="stat-item">
            <h3 className="stat-num" data-target="10">10</h3>
            <p>Years Experience</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-num" data-target="5000">5000</h3>
            <p>Happy Clients</p>
          </div>
          <div className="stat-item">
            <h3 className="stat-num" data-target="20">20</h3>
            <p>Expert Therapists</p>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="home-section max-width-container">
        <SectionHeader subtitle="The Auraa Standard" title="Why Choose Our Oasis" />
        <div className="features-grid">
          <div className="feature-card glass-panel">
            <FaCrown className="feat-icon" />
            <h3>Luxury Environment</h3>
            <p>Meticulously styled marble corridors featuring calming golden luminescence and sensory isolation architecture.</p>
          </div>
          <div className="feature-card glass-panel">
            <FaAward className="feat-icon" />
            <h3>Expert Therapists</h3>
            <p>Licensed practitioners matching modern functional anatomy treatments with ancient care.</p>
          </div>
          <div className="feature-card glass-panel">
            <FaShieldAlt className="feat-icon" />
            <h3>Hygienic Facilities</h3>
            <p>Absolute clinical sterilization and pristine single-use accessories per guest.</p>
          </div>
        </div>
      </section>

      {/* Dynamic CTA */}
      <section className="cta-section">
        <div className="cta-content glass-panel">
          <h2>Ready to Relax?</h2>
          <p>Book your premium spa experience today and unlock transcendent tranquility.</p>
          <Button text="Book Appointment Now" to="/appointment" />
        </div>
      </section>
    </div>
  );
};

export default Home;