import React from 'react';
import { Facebook, Twitter, Instagram, Youtube, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="main-footer">
            <div className="container footer-content">
                <div className="footer-brand">
                    <img
                        src="/gaon_junction_v2.png"
                        alt="Gaon Junction"
                        className="footer-logo"
                        onError={(e) => { e.target.src = "https://placehold.co/150x50?text=Gaon+Junction"; }}
                    />
                    <p>गाँव से शहर तक, हर खबर पर हमारी नज़र। Gaon Junction brings you the latest news from rural India.</p>
                    <div className="social-links">
                        <a href="#"><Facebook /></a>
                        <a href="#"><Twitter /></a>
                        <a href="#"><Instagram /></a>
                        <a href="#"><Youtube /></a>
                    </div>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#">About Us</a></li>
                        <li><a href="#">Contact Us</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Terms of Use</a></li>
                        <li><a href="#">RTI</a></li>
                    </ul>
                </div>

                <div className="footer-newsletter">
                    <h3>Newsletter</h3>
                    <p>Get the latest updates delivered to your inbox.</p>
                    <div className="subscribe-box">
                        <input type="email" placeholder="Enter your email" />
                        <button><Mail size={18} /></button>
                    </div>
                </div>
            </div>
            <div className="footer-bottom">
                <div className="container">
                    <p>&copy; 2026 Gaon Junction. All rights reserved. Part of Amar Ujala Network.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
