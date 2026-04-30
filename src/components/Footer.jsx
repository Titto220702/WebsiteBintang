import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h3>JAECOO Semarang</h3>
            <p>Dealer Resmi SUV Premium di Jawa Tengah</p>
          </div>
          <div className="footer-col">
            <h4>Menu</h4>
            <ul>
              <li><Link to="/">Beranda</Link></li>
              <li><Link to="/models">Model</Link></li>
              <li><Link to="/test-drive">Test Drive</Link></li>
              <li><Link to="/contact">Kontak</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Kontak</h4>
            <ul>
              <li>📱 08895170779</li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Jam Operasional</h4>
            <ul>
              <li>Senin-Jumat: 08.30 - 16.30</li>
              <li>Sabtu: 08.30 - 14.30</li>
              <li>Minggu: 10.00 - 15.00</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2024 JAECOO Semarang. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;