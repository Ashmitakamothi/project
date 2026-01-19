import React, { useState } from 'react';
import { Plus, Trash2, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { useNews } from '../../context/NewsContext';
import './AdManager.css';

const AdManager = () => {
    const { ads, addAd, updateAd, deleteAd } = useNews();

    const [title, setTitle] = useState('');
    const [image, setImage] = useState('');
    const [link, setLink] = useState('');
    const [position, setPosition] = useState('sidebar-top');
    const [active, setActive] = useState(true);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newAd = {
            title,
            image,
            link,
            position,
            active
        };
        await addAd(newAd);
        // Reset
        setTitle('');
        setImage('');
        setLink('');
        setPosition('sidebar-top');
    };

    const handleToggleActive = async (ad) => {
        await updateAd(ad.id, { active: !ad.active });
    };

    return (
        <div className="ad-manager-container">
            <div className="ad-manager-header">
                <h2>Ad Banners</h2>
                <p>Manage advertisement banners across the website.</p>
            </div>

            <div className="ad-form-card">
                <h3>Add New Banner</h3>
                <form onSubmit={handleSubmit}>
                    <div className="ad-form-grid">
                        <div className="form-group">
                            <label>Banner Title (Internal)</label>
                            <input
                                type="text"
                                className="form-input"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g. Summer Sale 2026"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Position</label>
                            <select
                                className="form-select"
                                value={position}
                                onChange={(e) => setPosition(e.target.value)}
                            >
                                <option value="header-top">Header Top (Logo Right)</option>
                                <option value="nav-bottom">Below Navigation</option>
                                <option value="sidebar-top">Sidebar Top</option>
                                <option value="sidebar-bottom">Sidebar Bottom</option>
                                <option value="feed-middle">Main Feed (Middle)</option>
                                <option value="feed-bottom">Main Feed (Bottom)</option>
                                <option value="news-view-top">News Page (Daily Top)</option>
                                <option value="news-view-bottom">News Page (After Content)</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Image URL</label>
                            <input
                                type="text"
                                className="form-input"
                                value={image}
                                onChange={(e) => setImage(e.target.value)}
                                placeholder="https://..."
                                required
                            />
                            {image && <img src={image} alt="Preview" className="ad-preview-image" onError={(e) => e.target.style.display = 'none'} />}
                        </div>
                        <div className="form-group">
                            <label>Target Link</label>
                            <input
                                type="text"
                                className="form-input"
                                value={link}
                                onChange={(e) => setLink(e.target.value)}
                                placeholder="https://..."
                            />
                        </div>
                    </div>
                    <button type="submit" className="btn-add-video" style={{ marginTop: 20 }}>
                        <Plus size={18} /> Create Banner
                    </button>
                </form>
            </div>

            <div className="ad-list-grid">
                {ads.map(ad => (
                    <div key={ad.id} className="ad-card">
                        <div className="ad-card-image">
                            <img src={ad.image} alt={ad.title} onError={(e) => e.target.src = 'https://placehold.co/300x150?text=No+Image'} />
                        </div>
                        <div className="ad-card-body">
                            <div className="ad-card-header">
                                <span className="ad-card-title">{ad.title}</span>
                                <span className="ad-badge">{ad.position.replace('-', ' ')}</span>
                            </div>
                            <a href={ad.link} target="_blank" rel="noreferrer" className="ad-link">
                                <ExternalLink size={12} style={{ display: 'inline', marginRight: 4 }} />
                                {ad.link || '#'}
                            </a>
                            <div className="ad-card-actions">
                                <div className="status-toggle" onClick={() => handleToggleActive(ad)}>
                                    <div className={`status-indicator ${ad.active ? 'active' : ''}`}></div>
                                    <span>{ad.active ? 'Active' : 'Inactive'}</span>
                                </div>
                                <button className="btn-icon-danger" onClick={() => deleteAd(ad.id)}>
                                    <Trash2 size={18} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AdManager;
