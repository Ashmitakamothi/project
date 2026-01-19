import React from 'react';
import { useNews } from '../context/NewsContext';
import AdBanner from './AdBanner';
import './Header.css';

const Header = () => {
  const { settings } = useNews();

  return (
    <header className="site-header">
      <div className="header-container">
        <div className="logo-box">
          <img
            src={settings.logo || "/gaon_junction_v2.png"}
            alt={settings.siteName}
            onError={(e) => { e.target.src = "https://placehold.co/150x80?text=Gaon+Junction"; }}
          />
        </div>
        <div className="top-ad-banner">
          <AdBanner position="header-top" />
        </div>
      </div>
    </header>
  );
};

export default Header;
