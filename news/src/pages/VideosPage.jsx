import React, { useEffect } from 'react';
import { useNews } from '../context/NewsContext';
import { PlayCircle, Calendar } from 'lucide-react';
import './ArchivePage.css';

const VideosPage = () => {
    const { videos } = useNews();
    const longVideos = videos.filter(v => v.type === 'long');

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="container archive-page">
            <div className="archive-header">
                <h1 className="archive-title">Video Gallery</h1>
            </div>

            <div className="video-archive-grid">
                {longVideos.map(video => (
                    <div key={video.id} className="video-archive-card">
                        <div className="archive-thumb">
                            <a href={`https://www.youtube.com/watch?v=${video.url}`} target="_blank" rel="noreferrer">
                                <img
                                    src={video.thumbnail || `https://img.youtube.com/vi/${video.url}/mqdefault.jpg`}
                                    alt={video.title}
                                />
                                <div className="play-overlay">
                                    <PlayCircle size={48} />
                                </div>
                            </a>
                        </div>
                        <div className="archive-card-body">
                            <h3 className="archive-card-title">{video.title}</h3>
                            <div className="archive-date">
                                <Calendar size={12} style={{ display: 'inline', marginRight: 4 }} />
                                Latest Video
                            </div>
                        </div>
                    </div>
                ))}
                {longVideos.length === 0 && <p>No videos available.</p>}
            </div>
        </div>
    );
};

export default VideosPage;
