import React, { useState } from 'react';
import { Plus, Trash2, Calendar } from 'lucide-react';
import { useNews } from '../../context/NewsContext';
import './BulletinManager.css';

const BulletinManager = () => {
    const { bulletins, addBulletin, deleteBulletin } = useNews();

    const [title, setTitle] = useState('');
    const [image, setImage] = useState('');
    const [link, setLink] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newBulletin = {
            title,
            image,
            link
        };
        await addBulletin(newBulletin);
        setTitle('');
        setImage('');
        setLink('');
    };

    return (
        <div className="bulletin-manager-container">
            <div className="bulletin-manager-header">
                <h2>Weekly Bulletin Manager</h2>
                <p>Manage the weekly highlights/bulletins displayed on the dashboard.</p>
            </div>

            <div className="bulletin-form-card">
                <h3>Add New Bulletin Item</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Title / Headline</label>
                        <input
                            type="text"
                            className="form-input"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Brief headline..."
                            required
                        />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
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
                        </div>
                        <div className="form-group">
                            <label>Link (Optional)</label>
                            <input
                                type="text"
                                className="form-input"
                                value={link}
                                onChange={(e) => setLink(e.target.value)}
                                placeholder="https://..."
                            />
                        </div>
                    </div>
                    <button type="submit" className="btn-add-video" style={{ marginTop: 15 }}>
                        <Plus size={18} /> Add Bulletin
                    </button>
                </form>
            </div>

            <div className="bulletin-grid">
                {bulletins.map(item => (
                    <div key={item.id} className="bulletin-card">
                        <div className="bulletin-card-image">
                            <img src={item.image} alt={item.title} onError={(e) => e.target.src = 'https://placehold.co/200?text=No+Image'} />
                        </div>
                        <div className="bulletin-card-body">
                            <div className="bulletin-card-title">{item.title}</div>
                            <div className="bulletin-card-meta">
                                <span><Calendar size={12} style={{ display: 'inline', marginRight: 4 }} />{new Date(item.date || item.createdAt).toLocaleDateString()}</span>
                                <button className="btn-delete-sm" onClick={() => deleteBulletin(item.id)}>
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                {bulletins.length === 0 && (
                    <p style={{ color: '#666', gridColumn: '1/-1', textAlign: 'center' }}>No bulletins added yet.</p>
                )}
            </div>
        </div>
    );
};

export default BulletinManager;
