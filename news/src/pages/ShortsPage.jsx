import React, { useEffect } from 'react';
import { useNews } from '../context/NewsContext';
import { Play } from 'lucide-react';
import './ArchivePage.css';

const ShortsPage = () => {
    const { videos } = useNews();
    const shorts = videos.filter(v => v.type === 'short');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="container archive-page">
            <div className="archive-header">
                <h1 className="archive-title">Shorts & Reels</h1>
            </div>

            <div className="shorts-archive-grid">
                {shorts.map(video => (
                    <div key={video.id} className="short-archive-card">
                        <a href={`https://www.youtube.com/shorts/${video.url}`} target="_blank" rel="noreferrer">
                            <img
                                src={video.thumbnail || `https://img.youtube.com/vi/${video.url}/maxresdefault.jpg`}
                                alt={video.title}
                            />
                            <div className="short-overlay">
                                <div style={{ marginBottom: 5 }}><Play size={24} fill="white" /></div>
                                <h3 className="archive-card-title" style={{ color: 'white', fontSize: 14 }}>{video.title}</h3>
                            </div>
                        </a>
                    </div>
                ))}
                {shorts.length === 0 && <p>No shorts available.</p>}
            </div>
        </div>
    );
};

export default ShortsPage;
