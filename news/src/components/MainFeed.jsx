import React from 'react';
import { Share2, PlayCircle } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { useNews } from '../context/NewsContext';
import AdBanner from './AdBanner';
import './MainFeed.css';

const DUMMY_IMAGE = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=800&auto=format&fit=crop";

const NewsCard = ({ id, category, title, image, time, published }) => {
    if (!published) return null;
    return (
        <article className="news-card-horizontal">
            <div className="news-content-left">
                <Link to={`/news/${id}`} className="headline-link">
                    <h3 className="news-title">
                        <span className="cat-prefix">{category}: </span>
                        {title}
                    </h3>
                </Link>
                <div className="news-meta-bottom">
                    <span className="news-source">{category}</span>
                    <button className="share-icon-btn"><Share2 size={16} /></button>
                </div>
            </div>
            <div className="news-image-right">
                <Link to={`/news/${id}`}>
                    <img
                        src={image || DUMMY_IMAGE}
                        alt={title}
                        onError={(e) => { e.target.src = DUMMY_IMAGE; }}
                    />
                </Link>
            </div>
        </article>
    );
};

const MainFeed = () => {
    const { category, tag } = useParams();
    const { news, videos, bulletins } = useNews();

    let publishedNews = news.filter(item => item.published);

    // Apply category filter
    if (category) {
        publishedNews = publishedNews.filter(item => item.category === category);
    }

    // Apply tag filter
    if (tag) {
        publishedNews = publishedNews.filter(item =>
            item.tags && item.tags.includes(tag)
        );
    }

    // Filter videos
    const longVideos = videos.filter(v => v.type === 'long');
    const shortVideos = videos.filter(v => v.type === 'short');

    // Default dummy videos if none exist
    const mainVideo = longVideos.length > 0 ? longVideos[0] : null;
    const sideVideos = longVideos.length > 1 ? longVideos.slice(1, 4) : [];

    return (
        <div className="main-feed-wrapper">
            {(category || tag) && (
                <div className="filter-header" style={{ marginBottom: 20, borderBottom: '2px solid var(--primary-yellow)', paddingBottom: 10 }}>
                    <h2 style={{ fontSize: 24, fontWeight: 800 }}>
                        Showing results for: <span style={{ color: 'var(--primary-deep-red)' }}>{category || `#${tag}`}</span>
                    </h2>
                </div>
            )}
            {/* Top Featured News */}
            {publishedNews.length > 0 && (
                <article className="featured-news-card">
                    <Link to={`/news/${publishedNews[0].id}`}>
                        <h2 className="featured-headline">
                            <span className="cat-prefix">{publishedNews[0].category}: </span>
                            {publishedNews[0].title}
                        </h2>
                        <div className="featured-image">
                            <img
                                src={publishedNews[0].image || DUMMY_IMAGE}
                                alt={publishedNews[0].title}
                                onError={(e) => { e.target.src = DUMMY_IMAGE; }}
                            />
                        </div>
                    </Link>
                    <div className="featured-meta">
                        <span>{publishedNews[0].time}</span>
                        <Share2 size={18} />
                    </div>
                </article>
            )}

            {/* First Batch of News */}
            <div className="news-list-section">
                {publishedNews.slice(1, 4).map((item) => (
                    <NewsCard key={item.id} {...item} />
                ))}
            </div>

            <AdBanner position="feed-middle" />

            {/* Latest Video Section - 2/3 + 1/3 Layout */}
            <section className="latest-video-section">
                <div className="section-header-main">
                    <h3>लेटेस्ट वीडियो</h3>
                    <Link to="/videos" className="more-link">More ›</Link>
                </div>

                <div className="video-grid-layout">
                    <div className="main-video-box">
                        <div className="video-embed">
                            <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube.com/embed/${mainVideo ? mainVideo.url : 'dQw4w9WgXcQ'}`}
                                title="Latest Video"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                        <h4 className="video-headline">
                            <span className="cat-prefix">Video: </span>
                            {mainVideo ? mainVideo.title : 'No videos available'}
                        </h4>
                    </div>

                    <div className="side-video-list">
                        {sideVideos.length > 0 ? sideVideos.map(video => (
                            <div key={video.id} className="side-video-item">
                                <div className="side-video-thumb">
                                    <img
                                        src={video.thumbnail || `https://img.youtube.com/vi/${video.url}/mqdefault.jpg`}
                                        alt={video.title}
                                    />
                                    <div className="play-overlay"><PlayCircle size={28} /></div>
                                </div>
                                <h5 className="side-video-title">
                                    {video.title}
                                </h5>
                            </div>
                        )) : (
                            // Fallback dummy side videos if no data
                            [1, 2].map(i => (
                                <div key={i} className="side-video-item">
                                    <div className="side-video-thumb">
                                        <div className="play-overlay"><PlayCircle size={28} /></div>
                                    </div>
                                    <h5 className="side-video-title">
                                        No other videos
                                    </h5>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Weekly Bulletin Section */}
            {/* Weekly Bulletin Section */}
            {bulletins.length > 0 && (
                <section className="weekly-bulletin-section">
                    <div className="section-header-main" style={{ marginBottom: 15, borderBottom: 'none' }}>
                        <h3 className="bulletin-header" style={{ margin: 0 }}>
                            WEEKLY BULLETIN: <span className="sub-text">{bulletins[0].title}</span>
                        </h3>
                        <Link to="/bulletins" className="more-link">All Bulletins ›</Link>
                    </div>
                    <div className="bulletin-grid">
                        {bulletins.slice(0, 4).map(item => (
                            <a
                                key={item.id}
                                href={item.link || '#'}
                                className="bulletin-card"
                                target={item.link ? "_blank" : "_self"}
                                rel="noreferrer"
                            >
                                <div className="bulletin-thumb">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        onError={(e) => { e.target.src = "https://placehold.co/250x150"; }}
                                    />
                                    <div className="play-btn-overlay">▶</div>
                                    <div className="bulletin-badge">गाँव जंक्शन</div>
                                </div>
                                <p className="bulletin-desc">{item.title}</p>
                            </a>
                        ))}
                    </div>
                </section>
            )}

            {/* More News */}
            <div className="news-list-section">
                {publishedNews.slice(4, 8).map((item) => (
                    <NewsCard key={item.id} {...item} />
                ))}
            </div>

            {/* Short Videos Grid */}
            <section className="short-videos-section">
                <div className="section-header-main">
                    <h3>शॉर्ट वीडियो</h3>
                    <Link to="/shorts" className="more-link">More ›</Link>
                </div>
                <div className="shorts-grid">
                    {shortVideos.length > 0 ? shortVideos.map(video => (
                        <div key={video.id} className="short-video-card">
                            <a href={`https://instagram.com/reel/${video.url}`} target="_blank" rel="noreferrer" style={{ display: 'block', width: '100%', height: '100%' }}>
                                <img
                                    src={video.thumbnail || DUMMY_IMAGE}
                                    alt={video.title}
                                    onError={(e) => { e.target.src = DUMMY_IMAGE; }}
                                />
                                <div className="short-badge">Reel</div>
                                <div className="short-title">{video.title}</div>
                            </a>
                        </div>
                    )) : (
                        <p style={{ padding: '20px', color: '#666' }}>No shorts available yet.</p>
                    )}
                </div>
            </section>

            {/* Remaining News */}
            <div className="news-list-section">
                {publishedNews.slice(8).map((item) => (
                    <NewsCard key={item.id} {...item} />
                ))}
            </div>

            <div className="load-more-section">
                <button className="load-more-btn">अधिकतम खबरें लोड करें</button>
            </div>
        </div>
    );
};

export default MainFeed;
