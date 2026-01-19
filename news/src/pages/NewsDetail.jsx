import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useNews } from '../context/NewsContext';
import SidebarRight from '../components/SidebarRight';
import AdBanner from '../components/AdBanner';
import { Share2, Clock, User, ArrowLeft, Facebook, Twitter, MessageCircle, Link as LinkIcon } from 'lucide-react';
import './NewsDetail.css';

const DUMMY_IMAGE = "https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=1200&auto=format&fit=crop";

const NewsDetail = () => {
    const { id } = useParams();
    const { news } = useNews();
    const article = news.find(item => item.id === parseInt(id));

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    if (!article) {
        return (
            <div className="container error-container">
                <h2>आलेख नहीं मिला (Article Not Found)</h2>
                <Link to="/" className="back-btn"><ArrowLeft size={18} /> मुख्य पृष्ठ पर जाएं</Link>
            </div>
        );
    }

    return (
        <main className="news-detail-wrapper">
            <div className="container">
                <div className="detail-layout">
                    {/* Main Article Section */}
                    <div className="detail-main">
                        <nav className="breadcrumb">
                            <Link to="/">Home</Link> › <Link to="/">{article.category}</Link> › <span>{article.title.substring(0, 30)}...</span>
                        </nav>

                        <h1 className="article-title">{article.title}</h1>

                        <div className="article-meta">
                            <div className="meta-left">
                                <span className="meta-author">Published by: <strong>{article.author}</strong></span>
                                <span className="meta-date">Updated: {article.time}</span>
                            </div>
                        </div>

                        <div className="article-hero-image">
                            <img
                                src={article.image || DUMMY_IMAGE}
                                alt={article.title}
                                onError={(e) => { e.target.src = DUMMY_IMAGE; }}
                            />
                            <p className="image-caption">{article.title} - फोटो : सोशल मीडिया</p>
                        </div>

                        <div className="social-share-bar">
                            <button className="share-round fb"><Facebook size={18} /></button>
                            <button className="share-round tw"><Twitter size={18} /></button>
                            <button className="share-round wa"><MessageCircle size={18} /></button>
                            <button className="share-round copy"><LinkIcon size={18} /></button>
                        </div>

                        <AdBanner position="news-view-top" style={{ margin: '20px 0' }} />

                        <div className="article-content" dangerouslySetInnerHTML={{ __html: article.content }}>
                        </div>

                        <div className="whatsapp-cta">
                            <button className="wa-btn">
                                <MessageCircle size={20} fill="white" /> वॉट्सेएप चैनल फॉलो करें
                            </button>
                        </div>

                        <div className="article-tags">
                            <span>Tags:</span>
                            <a href="#">#खेती-किसानी</a>
                            <a href="#">#MSP</a>
                            <a href="#">#गन्ना</a>
                        </div>

                        <AdBanner position="news-view-bottom" style={{ margin: '20px 0' }} />

                        <section className="related-news-section">
                            <h3 className="section-title">ये भी पढ़ें...</h3>
                            <div className="related-grid">
                                {news.filter(item => item.id !== article.id).slice(0, 3).map(item => (
                                    <Link to={`/news/${item.id}`} key={item.id} className="related-card">
                                        <div className="related-img">
                                            <img
                                                src={item.image || DUMMY_IMAGE}
                                                alt={item.title}
                                                onError={(e) => { e.target.src = DUMMY_IMAGE; }}
                                            />
                                        </div>
                                        <div className="related-info">
                                            <span className="rel-cat">{item.category}</span>
                                            <h4>{item.title}</h4>
                                            <span className="rel-date">{item.time}</span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </section>

                    </div>

                    {/* Sidebar Section */}
                    <aside className="detail-sidebar">
                        <SidebarRight />
                    </aside>
                </div>
            </div>
        </main>
    );
};

export default NewsDetail;
