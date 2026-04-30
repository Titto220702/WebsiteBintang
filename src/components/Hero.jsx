import React from 'react';
import { Link } from 'react-router-dom';
import background1 from '../assets/images/background1.jpg';
import './Hero.css';

const Hero = () => {
  const heroStyle = {
    backgroundImage: `url(${background1})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    height: '90vh',
    minHeight: '600px',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    color: '#fff'
  };

  return (
    <section className="hero" style={heroStyle}>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">JAECOO Semarang</h1>
        <p className="hero-subtitle">Dealer Resmi SUV Premium dengan Teknologi Canggih</p>
        <p className="hero-description">
          Rasakan pengalaman berkendara premium dengan JAECOO. 
          Teknologi hybrid canggih, desain elegan, dan performa luar biasa.
        </p>
        <div className="hero-buttons">
          <Link to="/test-drive" className="btn-primary">Test Drive</Link>
          <Link to="/models" className="btn-secondary">Lihat Model</Link>
        </div>
      </div>
      <div className="hero-stats">
        <div className="stat">
          <span className="stat-number">4+</span>
          <span className="stat-label">Model Kendaraan</span>
        </div>
        <div className="stat">
          <span className="stat-number">1000+</span>
          <span className="stat-label">Pelanggan Puas</span>
        </div>
        <div className="stat">
          <span className="stat-number">24/7</span>
          <span className="stat-label">Layanan Darurat</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;