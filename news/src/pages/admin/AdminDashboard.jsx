import React from 'react';
import { Link } from 'react-router-dom';
import { useNews } from '../../context/NewsContext';
import { FileText, Users, Settings, BarChart3, Video, Image, Layout } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const { news, categories, videos } = useNews();
    const publishedNews = news.filter(item => item.published);
    const draftNews = news.filter(item => !item.published);

    const stats = [
        { title: 'Total News', value: news.length, icon: FileText, color: '#FFD700' },
        { title: 'Published', value: publishedNews.length, icon: BarChart3, color: '#4CAF50' },
        { title: 'Drafts', value: draftNews.length, icon: FileText, color: '#FF9800' },
        { title: 'Categories', value: categories.length, icon: Layout, color: '#D80000' },
        { title: 'Videos', value: videos.length, icon: Video, color: '#2196F3' },
    ];

    const quickActions = [
        { title: 'Add News', path: '/admin/news/new', icon: FileText, color: '#FFD700' },
        { title: 'Manage Categories', path: '/admin/categories', icon: Layout, color: '#D80000' },
        { title: 'Media Library', path: '/admin/media', icon: Image, color: '#2196F3' },
        { title: 'Video Manager', path: '/admin/videos', icon: Video, color: '#FF5722' },
        { title: 'Settings', path: '/admin/settings', icon: Settings, color: '#9C27B0' },
    ];

    return (
        <div className="admin-dashboard">
            <div className="admin-header">
                <h1>Dashboard</h1>
                <p>Welcome to Gaon Junction Admin Panel</p>
            </div>

            {/* Stats Grid */}
            <div className="stats-grid">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-card" style={{ borderLeftColor: stat.color }}>
                        <div className="stat-icon" style={{ backgroundColor: stat.color + '20', color: stat.color }}>
                            <stat.icon size={24} />
                        </div>
                        <div className="stat-info">
                            <h3>{stat.value}</h3>
                            <p>{stat.title}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Quick Actions */}
            <div className="quick-actions-section">
                <h2>Quick Actions</h2>
                <div className="quick-actions-grid">
                    {quickActions.map((action, index) => (
                        <Link key={index} to={action.path} className="quick-action-card">
                            <div className="action-icon" style={{ backgroundColor: action.color }}>
                                <action.icon size={28} color="white" />
                            </div>
                            <h3>{action.title}</h3>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Recent News */}
            <div className="recent-news-section">
                <h2>Recent News</h2>
                <div className="recent-news-table">
                    <table>
                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {news.slice(0, 5).map(item => (
                                <tr key={item.id}>
                                    <td className="news-title-cell">{item.title}</td>
                                    <td><span className="category-badge">{item.category}</span></td>
                                    <td>
                                        <span className={`status-badge ${item.published ? 'published' : 'draft'}`}>
                                            {item.published ? 'Published' : 'Draft'}
                                        </span>
                                    </td>
                                    <td>{item.time}</td>
                                    <td>
                                        <Link to={`/admin/news/edit/${item.id}`} className="action-btn edit">Edit</Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
