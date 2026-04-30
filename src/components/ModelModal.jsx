import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import './ModelModal.css';

const ModelModal = ({ model, onClose }) => {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEsc);
    };
  }, [onClose]);

  const getDetailedSpecs = () => {
    const specs = {
      'Jaecoo J5 EV Premium': {
        engine: 'Electric Motor (Permanent Magnet Synchronous)',
        battery: '60,9 kWh Lithium-ion',
        charging: 'DC Fast Charging: 20-28 min (30-80%)',
        acceleration: '0-100 km/h: 7.3 seconds',
        features: ['Regenerative Braking', 'V2L Technology', 'Heat Pump System', 'Battery Pre-conditioning', 'Panoramic Glass Sunroof', '560° Camera']
      },
      'Jaecoo J8 SHS ARDIS': {
        engine: '1.5L Turbo + Electric Motor',
        battery: '34.46 kWh Lithium-ion',
        charging: 'AC Charging: 3 hours',
        acceleration: '0-100 km/h: 5.2 seconds',
        features: ['Smart Hybrid Drive', '3 Driving Modes', 'Regenerative Braking', 'E-CVT Transmission', 'Premium Sound System', 'Ventilated Seats']
      },
      'Jaecoo J8 AWD ARDIS': {
        engine: '1.5L Turbocharged',
        transmission: '8-Speed AT',
        acceleration: '0-100 km/h: 5.45 seconds',
        features: ['AWD System', 'Panoramic Sunroof', 'Premium Sound System', 'Memory Seats', 'Wireless Charging', 'Ambient Lighting']
      },
      'Jaecoo J7 SHS ARDIS': {
        engine: '1.5L Turbo + Electric Motor',
        battery: '18.3 kWh Lithium-ion',
        acceleration: '0-100 km/h: 8.5 seconds',
        features: ['Smart Hybrid System', 'Digital Cockpit', 'Wireless Charging', '540° Camera', 'Adaptive Cruise Control', 'Lane Keep Assist']
      },
      'Jaecoo J7 AWD ARDIS': {
        engine: '1.6L Turbocharged Gasoline Direct Injection',
        battery: '18.3 kWh Lithium-ion',
        acceleration: '0-100 km/h: 7.3 seconds',
        features: ['Smart Hybrid System', 'Digital Cockpit', 'Wireless Charging', '540° Camera', 'Adaptive Cruise Control', 'Lane Keep Assist']
      }
    };
    return specs[model.name] || specs['Jaecoo J7 SHS-P'];
  };

  const details = getDetailedSpecs();

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        
        <div className="modal-content">
          <div className="modal-image">
            <img src={model.image} alt={model.name} />
            <span className={`modal-badge ${model.type}`}>
              {model.type === 'electric' ? 'ELECTRIC' : model.type === 'hybrid' ? 'HYBRID' : 'SUV'}
            </span>
          </div>
          
          <div className="modal-info">
            <h2>{model.name}</h2>
            <p className="modal-desc">{model.description}</p>
            
            <div className="modal-price">
              <span>Estimasi Harga</span>
              <strong>{model.price}</strong>
            </div>
            
            <div className="specs-section">
              <h3>Spesifikasi Teknis</h3>
              <div className="specs-list">
                <div className="spec-row">
                  <span className="spec-label">Mesin</span>
                  <span className="spec-detail">{details.engine}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">Tenaga</span>
                  <span className="spec-detail">{model.specs.power}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">Torsi</span>
                  <span className="spec-detail">{model.specs.torque}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-label">Akselerasi</span>
                  <span className="spec-detail">{details.acceleration}</span>
                </div>
                {details.battery && (
                  <div className="spec-row">
                    <span className="spec-label">Baterai</span>
                    <span className="spec-detail">{details.battery}</span>
                  </div>
                )}
                {details.charging && (
                  <div className="spec-row">
                    <span className="spec-label">Pengisian Daya</span>
                    <span className="spec-detail">{details.charging}</span>
                  </div>
                )}
              </div>
            </div>
            
            <div className="features-section">
              <h3>Fitur Unggulan</h3>
              <ul className="features-list">
                {details.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
            
            <div className="modal-buttons">
              <Link to="/test-drive" className="btn-testdrive-modal" onClick={onClose}>
                Jadwalkan Test Drive
              </Link>
              <Link to="/contact" className="btn-contact-modal" onClick={onClose}>
                Hubungi Kami
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelModal;