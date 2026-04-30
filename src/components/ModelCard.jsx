import React, { useState } from 'react';
import ModelModal from './ModelModal';
import './ModelCard.css';

const ModelCard = ({ model }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="model-card">
        <div className="model-image">
          <img src={model.image} alt={model.name} />
          <span className={`model-badge ${model.type}`}>
            {model.type === 'electric' ? 'ELECTRIC' : model.type === 'hybrid' ? 'HYBRID' : 'SUV'}
          </span>
          <button className="quick-view" onClick={() => setIsModalOpen(true)}>
            Quick View
          </button>
        </div>
        <div className="model-info">
          <h3>{model.name}</h3>
          <p className="model-short-desc">{model.shortDesc}</p>
          <p className="model-description">{model.description}</p>
          
          <div className="model-specs">
            <div className="spec">
              <span className="spec-label">Tenaga</span>
              <span className="spec-value">{model.specs.power}</span>
            </div>
            <div className="spec">
              <span className="spec-label">Torsi</span>
              <span className="spec-value">{model.specs.torque}</span>
            </div>
          </div>
          
          <div className="model-price">{model.price}</div>
          
          <div className="model-buttons">
            <button className="btn-testdrive" onClick={() => setIsModalOpen(true)}>
              Test Drive
            </button>
            <button className="btn-learnmore" onClick={() => setIsModalOpen(true)}>
              Pelajari Lebih Lanjut
            </button>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <ModelModal model={model} onClose={() => setIsModalOpen(false)} />
      )}
    </>
  );
};

export default ModelCard;