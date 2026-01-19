import React, { useEffect } from 'react';
import { useNews } from '../context/NewsContext';
import { ExternalLink, Calendar } from 'lucide-react';
import './ArchivePage.css';

const BulletinsPage = () => {
    const { bulletins } = useNews();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="container archive-page">
            <div className="archive-header">
                <h1 className="archive-title">Weekly Bulletins</h1>
            </div>

            <div className="bulletin-archive-list">
                {bulletins.map(item => (
                    <div key={item.id} className="bulletin-archive-card">
                        <div className="bulletin-archive-thumb">
                            <img
                                src={item.image}
                                alt={item.title}
                                onError={(e) => e.target.src = 'https://placehold.co/300x200'}
                            />
                        </div>
                        <div className="bulletin-archive-info">
                            <h3>{item.title}</h3>
                            <p style={{ color: '#666', fontSize: 14, marginBottom: 15 }}>
                                <Calendar size={14} style={{ display: 'inline', marginRight: 5 }} />
                                {new Date(item.date || item.createdAt || Date.now()).toLocaleDateString()}
                            </p>
                            {item.link && (
                                <a href={item.link} target="_blank" rel="noreferrer" className="btn-read-more" style={{ color: 'var(--primary-deep-red)', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 5 }}>
                                    Read Full Story <ExternalLink size={14} />
                                </a>
                            )}
                        </div>
                    </div>
                ))}
                {bulletins.length === 0 && <p>No bulletins archived.</p>}
            </div>
        </div>
    );
};

export default BulletinsPage;
