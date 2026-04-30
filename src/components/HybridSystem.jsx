import React from 'react';
import { Link } from 'react-router-dom';
// IMPORT GAMBAR DARI FOLDER ASSETS
import hybridBg from '../assets/images/background2.jpg';  // Sesuaikan dengan nama file Anda
import './HybridSystem.css';

const HybridSystem = () => {
  // Style inline untuk background - INI YANG AKAN MENGGANTIKAN CSS
  const hybridStyle = {
    backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${hybridBg})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
    padding: '5rem 0',
    color: '#fff',
    textAlign: 'center'
  };

  return (
    <section className="hybrid-system" style={hybridStyle}>
      <div className="container">
        <div className="hybrid-content">
          <h2>SUPER HYBRID SYSTEM</h2>
          <p>Teknologi Hybrid Canggih untuk Performa Optimal dan Efisiensi Maksimal</p>
          <div className="hybrid-features">
            <div className="feature">
              <span className="feature-icon">⚡</span>
              <h4>Efisiensi BBM</h4>
              <p>Konsumsi bahan bakar super hemat hingga 1.6 L/100km</p>
            </div>
            <div className="feature">
              <span className="feature-icon">🔋</span>
              <h4>Jarak Tempuh</h4>
              <p>Mode listrik murni hingga 80 km</p>
            </div>
            <div className="feature">
              <span className="feature-icon">🚀</span>
              <h4>Performa</h4>
              <p>Akselerasi 0-100 km/h dalam 7.2 detik</p>
            </div>
          </div>
          <Link to="/contact" className="btn-hybrid">Pelajari Lebih Lanjut</Link>
        </div>
      </div>
    </section>
  );
};

export default HybridSystem;