import React from 'react';
import ContactForm from '../components/ContactForm';

const TestDrivePage = () => {
  return (
    <div className="testdrive-page">
      <div className="page-hero">
        <div className="container">
          <h1>Schedule Test Drive</h1>
          <p>Rasakan pengalaman berkendara dengan JAECOO secara langsung</p>
        </div>
      </div>
      <div className="container">
        <div className="testdrive-wrapper">
          <div className="testdrive-info">
            <h3>Test Drive Experience</h3>
            <p>Nikmati sensasi mengendarai JAECOO dengan fitur-fitur canggih:</p>
            <ul>
              <li>✓ Perjalanan 30 menit dengan pendamping profesional</li>
              <li>✓ Pilih rute sesuai preferensi Anda</li>
              <li>✓ Konsultasi langsung dengan sales specialist</li>
              <li>✓ Dapatkan penawaran khusus untuk test drive</li>
            </ul>
          </div>
          <div className="testdrive-form-wrapper">
            <h3>Isi Form Test Drive</h3>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestDrivePage;