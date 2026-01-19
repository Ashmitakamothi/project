import React from 'react';
import { Link } from 'react-router-dom';
import { useNews } from '../context/NewsContext';
import './SidebarLeft.css';

const SidebarLeft = () => {
    const { news } = useNews();

    // Extract all unique tags from news articles
    const uniqueTags = new Set();
    news.forEach(item => {
        if (item.tags && Array.isArray(item.tags)) {
            item.tags.forEach(tag => uniqueTags.add(tag));
        }
    });

    const tags = Array.from(uniqueTags).slice(0, 15); // Show top 15 tags

    return (
        <aside className="sidebar-left">
            <div className="explore-box">
                <h3 className="explore-title">Explore</h3>
                <div className="explore-tags">
                    {tags.length > 0 ? tags.map((tag, i) => (
                        <Link key={i} to={`/tag/${tag}`} className="tag-link">#{tag}</Link>
                    )) : (
                        <p style={{ fontSize: 12, color: '#666' }}>No tags available</p>
                    )}
                </div>
            </div>
        </aside>
    );
};

export default SidebarLeft;
