import React from 'react';
import { useNews } from '../context/NewsContext';

const AdBanner = ({ position, className }) => {
    const { ads } = useNews();

    // Find active ads for this position
    const activeAds = ads.filter(ad => ad.position === position && ad.active);

    if (activeAds.length === 0) return null;

    // Pick random or first
    const ad = activeAds[0];

    return (
        <div className={`ad-banner-container ${className || ''}`} style={{ margin: '20px 0', textAlign: 'center' }}>
            <span style={{ fontSize: '10px', color: '#ccc', display: 'block', marginBottom: '2px', textAlign: 'right' }}>Advertisement</span>
            <a href={ad.link} target="_blank" rel="noreferrer" style={{ display: 'block' }}>
                <img
                    src={ad.image}
                    alt={ad.title}
                    style={{ maxWidth: '100%', height: 'auto', borderRadius: '4px' }}
                />
            </a>
        </div>
    );
};

export default AdBanner;
