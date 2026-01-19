import React, { useState } from 'react';
import { Trash2, Video, Film, Plus, ExternalLink } from 'lucide-react';
import { useNews } from '../../context/NewsContext';
import './VideoManager.css';

const VideoManager = () => {
    const { videos, addVideo, deleteVideo } = useNews();

    // Form State
    const [title, setTitle] = useState('');
    const [url, setUrl] = useState('');
    const [type, setType] = useState('long');

    const getYouTubeId = (url) => {
        if (!url) return null;
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|shorts\/)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        let videoId = getYouTubeId(url);
        if (!videoId) {
            alert('Invalid YouTube URL');
            return;
        }

        const newVideo = {
            title,
            url: videoId, // Storing ID
            thumbnail: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
            type
        };

        await addVideo(newVideo);

        // Reset form
        setTitle('');
        setUrl('');
        setType('long');
    };

    const longVideos = videos.filter(v => v.type === 'long');
    const shortVideos = videos.filter(v => v.type === 'short');

    return (
        <div className="video-manager-container">
            <div className="video-manager-header">
                <h2>Video Library</h2>
                <p>Manage main videos and YouTube Shorts (Reels) for the homepage.</p>
            </div>

            {/* Add New Video Form */}
            <div className="add-video-card">
                <h3><Video size={20} /> Add New Video</h3>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Video Title</label>
                        <input
                            type="text"
                            className="form-input"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter a catchy title..."
                            required
                        />
                    </div>

                    <div className="form-row">
                        <div className="form-group form-group-flex">
                            <label>YouTube URL</label>
                            <input
                                type="text"
                                className="form-input"
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                placeholder="https://www.youtube.com/watch?v=..."
                                required
                            />
                        </div>
                        <div className="form-group" style={{ width: '200px' }}>
                            <label>Display Location</label>
                            <select
                                className="form-select"
                                value={type}
                                onChange={(e) => setType(e.target.value)}
                            >
                                <option value="long">Main Feed (Large)</option>
                                <option value="short">Shorts / Reel</option>
                                <option value="sidebar">Sidebar Widget</option>
                            </select>
                        </div>
                    </div>

                    <button type="submit" className="btn-add-video">
                        <Plus size={18} /> Add Video
                    </button>
                </form>
            </div>

            {/* Video Lists Grid */}
            <div className="video-content-grid">

                {/* Main Videos Column */}
                <div className="video-section-card">
                    <div className="video-section-header">
                        <span>Main Videos</span>
                        <span className="badge-count">{longVideos.length}</span>
                    </div>
                    <div className="video-list-scroll">
                        {longVideos.map(video => (
                            <div key={video.id} className="video-item-card">
                                <div className="video-thumb">
                                    <img
                                        src={video.thumbnail || `https://img.youtube.com/vi/${video.url}/mqdefault.jpg`}
                                        alt={video.title}
                                    />
                                </div>
                                <div className="video-details">
                                    <h4 className="video-title">{video.title}</h4>
                                    <div className="video-meta">
                                        <a href={`https://youtu.be/${video.url}`} target="_blank" rel="noreferrer" className="youtube-link">
                                            Watch <ExternalLink size={10} style={{ display: 'inline' }} />
                                        </a>
                                        <button onClick={() => deleteVideo(video.id)} className="btn-delete" title="Delete">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {longVideos.length === 0 && (
                            <div className="empty-state">
                                <Film size={32} style={{ opacity: 0.2, marginBottom: 10 }} />
                                <p>No main videos added yet.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Shorts Column */}
                <div className="video-section-card">
                    <div className="video-section-header">
                        <span>Shorts & Reels</span>
                        <span className="badge-count">{shortVideos.length}</span>
                    </div>
                    <div className="video-list-scroll">
                        {shortVideos.map(video => (
                            <div key={video.id} className="video-item-card">
                                <div className="video-thumb vertical">
                                    <img
                                        src={video.thumbnail || `https://img.youtube.com/vi/${video.url}/mqdefault.jpg`}
                                        alt={video.title}
                                    />
                                </div>
                                <div className="video-details">
                                    <h4 className="video-title">{video.title}</h4>
                                    <div className="video-meta">
                                        <a href={`https://youtu.be/${video.url}`} target="_blank" rel="noreferrer" className="youtube-link">
                                            Watch <ExternalLink size={10} style={{ display: 'inline' }} />
                                        </a>
                                        <button onClick={() => deleteVideo(video.id)} className="btn-delete" title="Delete">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {shortVideos.length === 0 && (
                            <div className="empty-state">
                                <Film size={32} style={{ opacity: 0.2, marginBottom: 10 }} />
                                <p>No shorts added yet.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Sidebar Videos Column */}
                <div className="video-section-card">
                    <div className="video-section-header">
                        <span>Sidebar</span>
                        <span className="badge-count">{videos.filter(v => v.type === 'sidebar').length}</span>
                    </div>
                    <div className="video-list-scroll">
                        {videos.filter(v => v.type === 'sidebar').map(video => (
                            <div key={video.id} className="video-item-card">
                                <div className="video-thumb">
                                    <img
                                        src={video.thumbnail || `https://img.youtube.com/vi/${video.url}/mqdefault.jpg`}
                                        alt={video.title}
                                    />
                                </div>
                                <div className="video-details">
                                    <h4 className="video-title">{video.title}</h4>
                                    <div className="video-meta">
                                        <a href={`https://youtu.be/${video.url}`} target="_blank" rel="noreferrer" className="youtube-link">
                                            Watch <ExternalLink size={10} style={{ display: 'inline' }} />
                                        </a>
                                        <button onClick={() => deleteVideo(video.id)} className="btn-delete" title="Delete">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                        {videos.filter(v => v.type === 'sidebar').length === 0 && (
                            <div className="empty-state">
                                <Film size={32} style={{ opacity: 0.2, marginBottom: 10 }} />
                                <p>No sidebar videos.</p>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default VideoManager;
