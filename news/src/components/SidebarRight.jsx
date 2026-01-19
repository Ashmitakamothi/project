import React from 'react';
import { useNews } from '../context/NewsContext';
import { PlayCircle } from 'lucide-react';
import AdBanner from './AdBanner';
import './SidebarRight.css';

const DUMMY_NEWS = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=200&auto=format&fit=crop";
const DUMMY_AD = "https://placehold.co/300x250?text=Advertisement";

const SidebarRight = () => {
    const { news, videos, bulletins, settings } = useNews();
    const publishedNews = news.filter(item => item.published);
    const shortVideos = videos.filter(v => v.type === 'short').slice(0, 2);

    return (
        <aside className="sidebar-right">
            {/* Top Advertisement */}
            <AdBanner position="sidebar-top" className="sidebar-ad-box" />

            {/* Short Videos Widget */}
            {shortVideos.length > 0 && (
                <div className="sidebar-widget">
                    <h4 className="widget-title">Short Videos</h4>
                    <div className="sidebar-shorts-grid">
                        {shortVideos.map(video => (
                            <a
                                key={video.id}
                                href={`https://instagram.com/reel/${video.url}`}
                                target="_blank"
                                rel="noreferrer"
                                className="sidebar-short-thumb"
                                style={{ display: 'block', textDecoration: 'none' }}
                            >
                                <img
                                    src={video.thumbnail || `https://img.youtube.com/vi/${video.url}/mqdefault.jpg`}
                                    alt={video.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                                <div className="short-play-icon">
                                    <PlayCircle size={32} color="white" />
                                </div>
                                <div className="short-label">गाँव जंक्शन</div>
                            </a>
                        ))}
                    </div>
                </div>
            )}

            {/* Sidebar Video Widget */}
            {videos.filter(v => v.type === 'sidebar').length > 0 && (
                <div className="sidebar-widget">
                    <h4 className="widget-title">Featured Video</h4>
                    <div className="sidebar-video-embed">
                        <iframe
                            width="100%"
                            height="200"
                            src={`https://www.youtube.com/embed/${videos.filter(v => v.type === 'sidebar')[0].url}`}
                            title="Sidebar Video"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            style={{ borderRadius: '8px' }}
                        ></iframe>
                        <p className="sidebar-video-title" style={{ marginTop: '10px', fontWeight: '600', fontSize: '14px' }}>
                            {videos.filter(v => v.type === 'sidebar')[0].title}
                        </p>
                    </div>
                </div>
            )}

            {/* Weekly Bulletin Widget */}
            {bulletins.length > 0 && (
                <div className="sidebar-widget">
                    <div className="widget-header-red">
                        <h4>WEEKLY BULLETIN: <span className="sub-text-white">{bulletins[0].title.substring(0, 30)}...</span></h4>
                    </div>
                    <div className="bulletin-mini-grid">
                        {bulletins.slice(0, 4).map(item => (
                            <a
                                key={item.id}
                                href={item.link || '#'}
                                className="bulletin-mini-card"
                                target={item.link ? "_blank" : "_self"}
                                rel="noreferrer"
                                style={{ display: 'block', textDecoration: 'none' }}
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    onError={(e) => { e.target.src = "https://placehold.co/150"; }}
                                />
                                <div className="mini-play-btn">▶</div>
                            </a>
                        ))}
                    </div>
                </div>
            )}

            {/* Khabar Junction Widget */}
            <div className="sidebar-widget">
                <h4 className="widget-title">Khabar Junction</h4>
                <div className="sidebar-news-list">
                    {publishedNews.slice(0, 3).map(item => (
                        <div key={item.id} className="sidebar-news-item">
                            <div className="sidebar-news-text">
                                <span className="sidebar-cat">{item.category}</span>
                                <p className="sidebar-news-headline">{item.title}</p>
                            </div>
                            <div className="sidebar-news-thumb">
                                <img
                                    src={item.image || DUMMY_NEWS}
                                    alt=""
                                    onError={(e) => { e.target.src = DUMMY_NEWS; }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* QR Code App Promo */}
            {(settings.appDownloadLink || settings.appQrCode) && (
                <a href={settings.appDownloadLink || '#'} target="_blank" rel="noreferrer" className="app-promo-link">
                    <div className="sidebar-widget app-promo-widget">
                        <img
                            src={settings.appQrCode || "https://placehold.co/150x150?text=QR+Code"}
                            alt="QR Code"
                            className="qr-image"
                            onError={(e) => {
                                if (!e.target.src.includes('placehold.co')) {
                                    e.target.src = "https://placehold.co/150x150?text=Scan+QR";
                                }
                            }}
                        />
                        <div className="promo-content">
                            <h5>गाँव जंक्शन ऐप डाउनलोड करें</h5>
                            <p>खबरें अब आपकी जेब में</p>
                        </div>
                    </div>
                </a>
            )}

            {/* Bottom Ad */}
            <AdBanner position="sidebar-bottom" className="sidebar-ad-box" />
        </aside>
    );
};

export default SidebarRight;
