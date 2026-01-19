import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard,
    FileText,
    Layout,
    Image,
    Video,
    Settings,
    LogOut,
    Menu,
    X,
    PanelTop,
    Calendar
} from 'lucide-react';
import { useNews } from '../../context/NewsContext';
import './AdminLayout.css';

const AdminLayout = () => {
    const { logout, user, settings } = useNews();
    const location = useLocation();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = React.useState(true);

    const menuItems = [
        { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
        { path: '/admin/news', icon: FileText, label: 'All News', exact: true },
        { path: '/admin/news/new', icon: FileText, label: 'Add News' },
        { path: '/admin/categories', icon: Layout, label: 'Categories' },
        { path: '/admin/media', icon: Image, label: 'Media Library' },
        { path: '/admin/videos', icon: Video, label: 'Videos' },
        { path: '/admin/ads', icon: PanelTop, label: 'Ads Manager' },
        { path: '/admin/bulletins', icon: Calendar, label: 'Bulletins' },
        { path: '/admin/settings', icon: Settings, label: 'Settings' },
    ];

    const isActive = (path, exact = false) => {
        if (exact) {
            return location.pathname === path;
        }
        return location.pathname.startsWith(path);
    };

    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };

    return (
        <div className="admin-layout">
            {/* Sidebar */}
            <aside className={`admin-sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
                <div className="sidebar-header">
                    <div className="admin-logo">
                        <div className="logo-icon">{settings.siteName?.substring(0, 2) || 'GJ'}</div>
                        {sidebarOpen && <span>{settings.siteName} CMS</span>}
                    </div>
                </div>

                <nav className="sidebar-nav">
                    {menuItems.map((item, index) => (
                        <Link
                            key={index}
                            to={item.path}
                            className={`nav-item ${isActive(item.path, item.exact) ? 'active' : ''}`}
                        >
                            <item.icon size={20} />
                            {sidebarOpen && <span>{item.label}</span>}
                        </Link>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <button onClick={handleLogout} className="logout-btn">
                        <LogOut size={20} />
                        {sidebarOpen && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="admin-main">
                {/* Top Bar */}
                <header className="admin-topbar">
                    <button
                        className="sidebar-toggle"
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                    >
                        {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    <div className="topbar-right">
                        <div className="admin-user">
                            <div className="user-avatar">{user?.name?.charAt(0) || 'A'}</div>
                            <span>{user?.name || 'Admin'}</span>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="admin-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
