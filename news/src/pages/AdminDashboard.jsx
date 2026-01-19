import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { useNews } from '../context/NewsContext';
import {
    LayoutDashboard, FileText, FolderTree, Settings,
    LogOut, Users, TrendingUp, Clock, Plus,
    Search, Bell, UserCircle
} from 'lucide-react';
import Admin from './Admin'; // We'll refactor this to be the news management section
import './AdminDashboard.css';

const AdminDashboard = () => {
    const { user, logout, news, categories, settings } = useNews();
    const [activeTab, setActiveTab] = useState('dashboard');
    const navigate = useNavigate();

    if (!user) {
        return <Navigate to="/admin/login" />;
    }

    const todayNews = news.filter(item => {
        const today = new Date().toLocaleDateString('hi-IN');
        return item.time.includes(today) || item.time.includes('Jan 17, 2026'); // Mocking today's check
    });

    const renderContent = () => {
        switch (activeTab) {
            case 'news':
                return <Admin />;
            case 'categories':
                return <CategoriesManager />;
            case 'settings':
                return <SettingsManager />;
            default:
                return (
                    <div className="dashboard-overview">
                        <div className="stats-grid">
                            <div className="stat-card">
                                <div className="stat-icon news-icon"><FileText /></div>
                                <div className="stat-info">
                                    <p>Total Articles</p>
                                    <h3>{news.length}</h3>
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-icon today-icon"><TrendingUp /></div>
                                <div className="stat-info">
                                    <p>Added Today</p>
                                    <h3>{todayNews.length}</h3>
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-icon cats-icon"><FolderTree /></div>
                                <div className="stat-info">
                                    <p>Categories</p>
                                    <h3>{categories.length}</h3>
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-icon user-icon"><Users /></div>
                                <div className="stat-info">
                                    <p>Admin Active</p>
                                    <h3>{user.name}</h3>
                                </div>
                            </div>
                        </div>

                        <div className="recent-activity card">
                            <h2>Recent Activity</h2>
                            <div className="activity-list">
                                {news.slice(0, 5).map(item => (
                                    <div key={item.id} className="activity-item">
                                        <div className="activity-circle"></div>
                                        <div className="activity-text">
                                            <p><strong>{item.author}</strong> published <strong>"{item.title.substring(0, 40)}..."</strong></p>
                                            <span>{item.time}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="admin-dashboard-wrapper">
            {/* Sidebar */}
            <aside className="admin-sidebar">
                <div className="sidebar-logo">
                    <div className="logo-box-mini">Gj</div>
                    <span>{settings.siteName} CMS</span>
                </div>

                <nav className="sidebar-nav">
                    <button className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>
                        <LayoutDashboard size={20} /> Dashboard
                    </button>
                    <button className={activeTab === 'news' ? 'active' : ''} onClick={() => setActiveTab('news')}>
                        <FileText size={20} /> News Management
                    </button>
                    <button className={activeTab === 'categories' ? 'active' : ''} onClick={() => setActiveTab('categories')}>
                        <FolderTree size={20} /> Categories
                    </button>
                    <button className={activeTab === 'settings' ? 'active' : ''} onClick={() => setActiveTab('settings')}>
                        <Settings size={20} /> Settings
                    </button>
                </nav>

                <div className="sidebar-footer">
                    <button onClick={logout} className="logout-btn">
                        <LogOut size={20} /> Logout
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="dashboard-main">
                <header className="dashboard-top-bar">
                    <div className="search-bar">
                        <Search size={18} />
                        <input type="text" placeholder="Search news, categories..." />
                    </div>
                    <div className="top-bar-right">
                        <button className="icon-btn"><Bell size={20} /></button>
                        <div className="user-profile-mini">
                            <UserCircle size={28} />
                            <span>{user.name}</span>
                        </div>
                    </div>
                </header>

                <div className="dashboard-content-scroll">
                    {renderContent()}
                </div>
            </main>
        </div>
    );
};

// Sub-components (Simplified for now)
const CategoriesManager = () => {
    const { categories, setCategories } = useNews();
    const [newCat, setNewCat] = useState('');

    const addCat = () => {
        if (newCat && !categories.includes(newCat)) {
            setCategories([...categories, newCat]);
            setNewCat('');
        }
    };

    const deleteCat = (cat) => {
        setCategories(categories.filter(c => c !== cat));
    };

    return (
        <div className="categories-manager card">
            <h2>Manage Categories</h2>
            <div className="add-cat-row">
                <input
                    type="text"
                    value={newCat}
                    onChange={(e) => setNewCat(e.target.value)}
                    placeholder="New category name..."
                />
                <button onClick={addCat} className="highlight"><Plus size={18} /> Add</button>
            </div>
            <div className="cat-list">
                {categories.map(cat => (
                    <div key={cat} className="cat-item">
                        <span>{cat}</span>
                        <button onClick={() => deleteCat(cat)} className="del-btn">Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

const SettingsManager = () => {
    const { settings, setSettings } = useNews();
    const [formData, setFormData] = useState(settings);

    const handleSave = () => {
        setSettings(formData);
        alert('Settings Saved!');
    };

    return (
        <div className="settings-manager card">
            <h2>Website Settings</h2>
            <div className="admin-form">
                <div className="form-group">
                    <label>Website Name</label>
                    <input
                        type="text"
                        value={formData.siteName}
                        onChange={(e) => setFormData({ ...formData, siteName: e.target.value })}
                    />
                </div>
                <div className="form-group">
                    <label>Logo URL</label>
                    <input
                        type="text"
                        value={formData.logo}
                        onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
                    />
                </div>
                <button onClick={handleSave} className="submit-btn highlight">Save Settings</button>
            </div>
        </div>
    );
};

export default AdminDashboard;
