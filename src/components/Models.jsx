import React, { useState } from 'react';
import ModelCard from './ModelCard';
import './Models.css';
import j5ev from '../assets/images/j5ev.jpg';
import j7awdardis from '../assets/images/j7awdardis.jpg';
import j7shsardis from '../assets/images/j7shsardis.jpg';
import j8awdardis from '../assets/images/j8awdardis.jpg';
import j8shsardis from '../assets/images/j8shsardis.jpg';

const Models = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const models = [
    {
      id: 1,
      name: 'Jaecoo J8 SHS ARDIS',
      description: 'Super Hybrid System dengan Performa Maksimal',
      shortDesc: 'Plug-in Hybrid',
      image: j8shsardis,  
      type: 'hybrid',
      price: 'Rp 818 Juta',
      specs: {
        power: '530 HP',
        torque: '650 Nm',
        efficiency: '1.8 L/100km'
      }
    },
    {
      id: 2,
      name: 'Jaecoo J8 AWD ARDIS',
      description: 'Luxury SUV dengan Desain Mewah dan Tangguh',
      shortDesc: 'Premium SUV',
      image: j8awdardis,  
      type: 'suv',
      price: 'Rp 689 Juta',
      specs: {
        power: '530 HP',
        torque: '650 Nm',
        engine: '2.0L Turbo'
      }
    },
    {
      id: 3,
      name: 'Jaecoo J7 SHS ARDIS',
      description: 'Urban Luxury Reimagined dengan Teknologi Hybrid',
      shortDesc: 'Hybrid SUV',
      image: j7shsardis,  
      type: 'hybrid',
      price: 'Rp 818 Juta',
      specs: {
        power: '341 HP',
        torque: '525 Nm',
        efficiency: '1.6 L/100km'
      }
    },
    {
      id: 4,
      name: 'Jaecoo J5 EV Premium',
      description: 'SUV Listrik Premium dengan Teknologi Terkini dan Harga Kompetitif',
      shortDesc: 'Pure Electric Vehicle',
      image: j5ev,  
      type: 'electric',
      price: 'Rp 309,9 Juta',
      specs: {
        power: '207 HP',
        torque: '288 Nm',
        range: '461 km'
      }
    },
    {
      id: 5,
      name: 'Jaecoo J7 AWD ARDIS',
      description: 'SUV Premium dengan Sistem Penggerak AWD Cerdas untuk Semua Medan',
      shortDesc: 'AWD Premium SUV',
      image: j7awdardis,  
      type: 'suv',
      price: 'Rp 549,9 Juta',
      specs: {
        power: '183 HP',
        torque: '275 Nm',
        engine: '1.6L Turbo'
      }
    }
  ];

  const filters = [
    { id: 'all', label: 'Semua Model' },
    { id: 'electric', label: 'Electric' },
    { id: 'hybrid', label: 'Hybrid' },
    { id: 'suv', label: 'SUV' }
  ];

  const filteredModels = activeFilter === 'all' 
    ? models 
    : models.filter(model => model.type === activeFilter);

  return (
    <section className="models">
      <div className="container">
        <h2 className="section-title">Model Kendaraan</h2>
        <p className="section-subtitle">Temukan JAECOO yang sempurna untuk gaya hidup Anda</p>
        
        <div className="model-filters">
          {filters.map(filter => (
            <button
              key={filter.id}
              className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="models-grid">
          {filteredModels.map((model) => (
            <ModelCard key={model.id} model={model} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Models;