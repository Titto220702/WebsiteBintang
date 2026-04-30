import React from 'react';
import ContactInfo from '../components/ContactInfo';
import ContactForm from '../components/ContactForm';

const ContactPage = () => {
  return (
    <div className="contact-page">
      <div className="page-hero">
        <div className="container">
          <h1>CONTACT US</h1>
          <p>Hubungi tim ahli kami untuk konsultasi, test drive, atau informasi lebih lanjut</p>
        </div>
      </div>
      <div className="container">
        <ContactInfo />
        <div className="contact-form-wrapper">
          <h2 className="form-title">ASK US A QUESTION</h2>
          <p className="form-subtitle">Isi form di bawah ini dan tim kami akan segera menghubungi Anda</p>
          <ContactForm />
        </div>
      </div>
    </div>
  );
};

export default ContactPage;