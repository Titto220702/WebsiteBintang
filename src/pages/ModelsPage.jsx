import React from 'react';
import Models from '../components/Models';

const ModelsPage = () => {
  return (
    <div className="models-page">
      <div className="page-hero">
        <div className="container">
          <h1>Model Kendaraan JAECOO</h1>
          <p>Temukan SUV premium yang sesuai dengan gaya hidup Anda</p>
        </div>
      </div>
      <Models />
    </div>
  );
};

export default ModelsPage;