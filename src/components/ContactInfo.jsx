import React from 'react';
import './ContactInfo.css';

const ContactInfo = () => {
  const contactData = {
    address: {
      street: "Jl. Madukoro Raya No.4-5, Krobokan",
      district: "Kec. Semarang Bar.",
      city: "Kota Semarang",
      province: "Jawa Tengah 50146"
    },
    customerService: "024-7608383",
    salesHotline: "0800-1-797979",
    email: "jaecoosmg@gmail.com",
    emergencyHotline: "0800-1-797979",
    businessHours: {
      weekdays: "08.30 - 16.30 WIB",
      saturday: "08.30 - 14.30 WIB",
      sunday: "10.00 - 15.00 WIB (Sales)"
    }
  };

  const fullAddress = `${contactData.address.street}, ${contactData.address.district}, ${contactData.address.city}, ${contactData.address.province}`;

  return (
    <div className="contact-info">
      <div className="info-card">
        <div className="info-icon">📍</div>
        <h3>Alamat</h3>
        <p>{fullAddress}</p>
        <a 
          href={`https://maps.google.com/?q=${encodeURIComponent(fullAddress)}`} 
          target="_blank" 
          rel="noopener noreferrer"
          className="info-link"
        >
          Lihat di Google Maps →
        </a>
      </div>

      <div className="info-card">
        <div className="info-icon">📞</div>
        <h3>Customer Service</h3>
        <p className="phone-number">{contactData.customerService}</p>
        <a href={`tel:${contactData.customerService}`} className="info-link">
          Hubungi Sekarang
        </a>
      </div>

      <div className="info-card">
        <div className="info-icon">🚗</div>
        <h3>Sales Hotline</h3>
        <p className="phone-number">{contactData.salesHotline}</p>
        <a href={`tel:${contactData.salesHotline}`} className="info-link">
          Konsultasi Sales
        </a>
      </div>

      <div className="info-card">
        <div className="info-icon">✉️</div>
        <h3>Email</h3>
        <p>{contactData.email}</p>
        <a href={`mailto:${contactData.email}`} className="info-link">
          Kirim Email
        </a>
      </div>

      <div className="info-card business-hours">
        <div className="info-icon">🕒</div>
        <h3>Jam Operasional</h3>
        <div className="hours-list">
          <div className="hour-item">
            <span className="day">Senin - Jumat</span>
            <span className="time">{contactData.businessHours.weekdays}</span>
          </div>
          <div className="hour-item">
            <span className="day">Sabtu</span>
            <span className="time">{contactData.businessHours.saturday}</span>
          </div>
          <div className="hour-item">
            <span className="day">Minggu</span>
            <span className="time">{contactData.businessHours.sunday}</span>
          </div>
        </div>
        <div className="emergency-note">
          <strong>Catatan:</strong> Layanan darurat 24/7 di {contactData.emergencyHotline}
        </div>
      </div>
    </div>
  );
};

export default ContactInfo;